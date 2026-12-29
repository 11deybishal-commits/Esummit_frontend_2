import { useSyncExternalStore } from "react";

let enteredHome = false;
const listeners = new Set<() => void>();

export function hasEnteredHomeSession() {
  return enteredHome;
}

export function markHomeEntered() {
  if (enteredHome) return;
  enteredHome = true;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function getServerSnapshot() {
  // The server and first hydration render always show the entrance shutter.
  return false;
}

export function useHasEnteredHomeSession() {
  return useSyncExternalStore(subscribe, hasEnteredHomeSession, getServerSnapshot);
}
