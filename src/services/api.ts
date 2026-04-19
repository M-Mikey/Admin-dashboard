/**
 * API client abstraction.
 * Swap `apiRequest` with fetch/axios calls to a real backend.
 * All feature services should depend on this layer, never on fetch directly.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";
const SIMULATED_LATENCY_MS = 350;

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  // Replace this block with a real fetch when wiring a backend:
  // const res = await fetch(`${API_BASE_URL}${path}`, { ...init, headers: { 'Content-Type': 'application/json', ...init?.headers } });
  // if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`);
  // return res.json() as Promise<T>;
  await delay(SIMULATED_LATENCY_MS);
  throw new Error(`apiRequest is mocked. Implement fetch for ${API_BASE_URL}${path}`);
}

export { API_BASE_URL };
