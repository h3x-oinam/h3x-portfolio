'use client';

import { useSyncExternalStore } from 'react';

function subscribeVisibility(onStoreChange: () => void): () => void {
  if (typeof document === 'undefined') {
    return () => {};
  }
  document.addEventListener('visibilitychange', onStoreChange);
  return () => document.removeEventListener('visibilitychange', onStoreChange);
}

function getVisibleSnapshot(): boolean {
  if (typeof document === 'undefined') {
    return true;
  }
  return !document.hidden;
}

function getServerVisibleSnapshot(): boolean {
  return true;
}

export function usePageVisible(): boolean {
  return useSyncExternalStore(
    subscribeVisibility,
    getVisibleSnapshot,
    getServerVisibleSnapshot
  );
}
