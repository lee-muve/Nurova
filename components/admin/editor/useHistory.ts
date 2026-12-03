'use client';

import { useCallback, useRef, useState } from 'react';

/** Changes this close together count as one step, so Undo takes back a burst of typing rather than one letter. */
const GROUP_MS = 800;
const LIMIT = 100;

/**
 * A value with Undo and Redo, for the dashboard editors. `set` records a step;
 * `reset` replaces the value and clears the history (e.g. after loading).
 * The history lives in refs, updated in event handlers rather than in state
 * updaters, so nothing runs twice when React re-runs updaters in development.
 */
export function useHistory<T>(initial: T) {
  const current = useRef(initial);
  const past = useRef<T[]>([]);
  const future = useRef<T[]>([]);
  const lastAt = useRef(0);
  // Mirrors of the refs for rendering; set directly (not with updater functions), so nothing runs twice.
  const [value, setValue] = useState(initial);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const update = () => {
    setValue(current.current);
    setCanUndo(past.current.length > 0);
    setCanRedo(future.current.length > 0);
  };

  const set = useCallback((next: T) => {
    const now = Date.now();
    if (now - lastAt.current > GROUP_MS || past.current.length === 0) past.current = [...past.current.slice(-(LIMIT - 1)), current.current];
    lastAt.current = now;
    future.current = [];
    current.current = next;
    update();
  }, []);

  const undo = useCallback(() => {
    const previous = past.current.at(-1);
    if (previous === undefined) return;
    past.current = past.current.slice(0, -1);
    future.current = [current.current, ...future.current];
    current.current = previous;
    lastAt.current = 0;
    update();
  }, []);

  const redo = useCallback(() => {
    const [next, ...rest] = future.current;
    if (next === undefined) return;
    future.current = rest;
    past.current = [...past.current, current.current];
    current.current = next;
    lastAt.current = 0;
    update();
  }, []);

  const reset = useCallback((next: T) => {
    past.current = [];
    future.current = [];
    lastAt.current = 0;
    current.current = next;
    update();
  }, []);

  return { value, set, undo, redo, reset, canUndo, canRedo };
}
