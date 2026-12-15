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
  LIVE_SESSION_STORAGE_KEY,
  removeLiveParam,
  resolveLiveSessionId,
  shouldForgetSession,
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

/** sessionStorage can be blocked by the browser; then the session just lives in the URL. */
function readStoredSessionId(): string | null {
  try {
    return window.sessionStorage.getItem(LIVE_SESSION_STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeSessionId(id: string) {
  try {
    window.sessionStorage.setItem(LIVE_SESSION_STORAGE_KEY, id);
  } catch {
    // Storage blocked: keep going with the URL only.
  }
}

function clearStoredSessionId() {
  try {
    window.sessionStorage.removeItem(LIVE_SESSION_STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}

/** Drops `?live=` from the address bar, keeping the path and the `#pako:` hash. */
function removeLiveParamFromUrl() {
  if (!new URLSearchParams(window.location.search).has('live')) return;
  window.history.replaceState(null, '', removeLiveParam(window.location));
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
  // Bumped whenever an agent snapshot replaces the editor content, so the preview can refit.
  const [agentUpdateCount, setAgentUpdateCount] = useState(0);

  useEffect(() => {
    const id = resolveLiveSessionId(window.location.search, readStoredSessionId());
    if (id) {
      // Keep the id out of the address bar so copying the link does not share write access.
      storeSessionId(id);
      removeLiveParamFromUrl();
    }
    setSessionId(id);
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
      if (shouldForgetSession(reason)) clearStoredSessionId();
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
            if (applyAgentSnapshot(snapshot, { current: currentSnapshot, saveToHistory, load: loadSnapshot })) {
              setAgentUpdateCount((count) => count + 1);
            }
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
    clearStoredSessionId();
    removeLiveParamFromUrl();
    setSessionId(null);
    setStatus('idle');
    setEndReason(null);
    setSyncError(null);
  }, []);

  return { status, endReason, isOutOfSync: syncError !== null, syncError, agentUpdateCount, disconnect };
}
