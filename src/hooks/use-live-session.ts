'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  LIVE_EDIT_DEBOUNCE_MS,
  LIVE_SERVER_URL,
  SESSION_ENDED_CLOSE_CODE,
  applyAgentSnapshot,
  buildLiveSocketUrl,
  nextReconnectDelay,
  parseServerMessage,
  readLiveSessionId,
  shouldSendEdit,
  type LiveSnapshot,
} from '@/lib/live-session';
import { useDiagramStore } from '@/stores/diagram';
import { useHistoryStore } from '@/stores/history';

export type LiveStatus = 'idle' | 'connecting' | 'connected' | 'reconnecting' | 'ended';
export type LiveEndReason = 'expired' | 'not_found' | 'unreachable';

function currentSnapshot(): LiveSnapshot {
  const { code, config } = useDiagramStore.getState();
  return { code, config };
}

function loadSnapshot(snapshot: LiveSnapshot) {
  const { setCode, setConfig } = useDiagramStore.getState();
  setCode(snapshot.code);
  setConfig(snapshot.config);
}

function saveToHistory(snapshot: LiveSnapshot) {
  useHistoryStore.getState().addEntry('auto', snapshot);
}

/** Drops `?live=` from the address bar, keeping the path and the `#pako:` hash. */
function removeLiveParamFromUrl() {
  const url = new URL(window.location.href);
  url.searchParams.delete('live');
  window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
}

/**
 * Connects the editor to the agent's live session named by `?live=<id>`:
 * agent snapshots replace the diagram (the previous state goes to History)
 * and the person's edits are sent back, debounced.
 */
export function useLiveSession() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [status, setStatus] = useState<LiveStatus>('idle');
  const [endReason, setEndReason] = useState<LiveEndReason | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    setSessionId(readLiveSessionId(window.location.search));
  }, []);

  useEffect(() => {
    if (!sessionId) return;

    let socket: WebSocket | null = null;
    let lastSynced: LiveSnapshot | null = null;
    let hasRejectedEdit = false;
    let attempt = 0;
    let isDisposed = false;
    let hasEnded = false;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let editTimer: ReturnType<typeof setTimeout> | undefined;

    const end = (reason: LiveEndReason) => {
      hasEnded = true;
      setEndReason(reason);
      setStatus('ended');
    };

    const sendEdit = () => {
      if (!socket || socket.readyState !== WebSocket.OPEN || !lastSynced) return;
      const current = currentSnapshot();
      if (!hasRejectedEdit && !shouldSendEdit(current, lastSynced)) return;
      socket.send(JSON.stringify({ type: 'edit', ...current }));
      lastSynced = current;
      hasRejectedEdit = false;
      setSyncError(null);
    };

    const connect = () => {
      const ws = new WebSocket(buildLiveSocketUrl(LIVE_SERVER_URL, sessionId));
      socket = ws;

      ws.addEventListener('message', (event) => {
        const message = parseServerMessage(event.data);
        if (!message) return;

        switch (message.type) {
          case 'snapshot': {
            const snapshot = { code: message.code, config: message.config };
            applyAgentSnapshot(snapshot, { current: currentSnapshot, saveToHistory, load: loadSnapshot });
            lastSynced = snapshot;
            hasRejectedEdit = false;
            setSyncError(null);
            attempt = 0;
            setStatus('connected');
            break;
          }
          case 'error':
            console.warn(`[live session] ${message.message}`);
            // The server rejected our last edit: force the next store change to be resent.
            hasRejectedEdit = true;
            setSyncError(message.message);
            break;
          case 'ended':
            end(message.reason);
            break;
        }
      });

      ws.addEventListener('close', (event) => {
        if (isDisposed || hasEnded) return;
        if (event.code === SESSION_ENDED_CLOSE_CODE) {
          end('not_found');
          return;
        }

        const delay = nextReconnectDelay(attempt);
        if (delay === null) {
          end('unreachable');
          return;
        }
        attempt += 1;
        lastSynced = null;
        setStatus('reconnecting');
        reconnectTimer = setTimeout(connect, delay);
      });
    };

    setStatus('connecting');
    setEndReason(null);
    connect();

    const unsubscribe = useDiagramStore.subscribe((state, previous) => {
      if (state.code === previous.code && state.config === previous.config) return;
      clearTimeout(editTimer);
      editTimer = setTimeout(sendEdit, LIVE_EDIT_DEBOUNCE_MS);
    });

    return () => {
      isDisposed = true;
      clearTimeout(reconnectTimer);
      clearTimeout(editTimer);
      unsubscribe();
      socket?.close();
    };
  }, [sessionId]);

  const disconnect = useCallback(() => {
    removeLiveParamFromUrl();
    setSessionId(null);
    setStatus('idle');
    setEndReason(null);
    setSyncError(null);
  }, []);

  return { status, endReason, isOutOfSync: syncError !== null, syncError, disconnect };
}
