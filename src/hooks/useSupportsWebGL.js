import { useSyncExternalStore } from 'react';

function subscribeNoop() {
  return () => {};
}

let cachedWebGLSupport = null;

function getWebGLSnapshot() {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'default' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cachedWebGLSupport = Boolean(gl && typeof gl.getParameter === 'function');
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function getServerSnapshot() {
  return false;
}

export function useSupportsWebGL() {
  return useSyncExternalStore(subscribeNoop, getWebGLSnapshot, getServerSnapshot);
}

