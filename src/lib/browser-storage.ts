import { createJSONStorage } from 'zustand/middleware';

/**
 * localStorage-backed storage for zustand `persist`. Referencing `window` makes it
 * resolve to nothing during server pre-rendering (instead of touching Node's global
 * `localStorage`, which logs a warning on recent Node versions).
 */
export const browserStorage = createJSONStorage(() => window.localStorage);
