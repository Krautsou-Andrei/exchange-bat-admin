import { useSyncExternalStore } from "react";

let pendingRequests = 0;
const listeners = new Set<() => void>();

const emit = () => {
  listeners.forEach((listener) => listener());
};

export const startRequestLoading = () => {
  pendingRequests += 1;
  emit();
};

export const stopRequestLoading = () => {
  pendingRequests = Math.max(0, pendingRequests - 1);
  emit();
};

export const useRequestLoading = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => pendingRequests > 0,
  );
