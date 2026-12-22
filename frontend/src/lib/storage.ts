import { useSyncExternalStore } from "react";

const EVENT = "yurukake:storage";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function writeStorage(key: string, value: string | null) {
  if (value === null) {
    localStorage.removeItem(key);
  } else {
    localStorage.setItem(key, value);
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useStorage(key: string) {
  return useSyncExternalStore(subscribe, () => localStorage.getItem(key), () => null);
}
