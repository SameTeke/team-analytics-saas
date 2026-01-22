// Centralized fetch helper keeps API error handling consistent across screens.
export async function fetchJson<T>(input: RequestInfo, init?: RequestInit) {
  const response = await fetch(input, init);
  if (!response.ok) {
    throw new Error("Request failed.");
  }
  return (await response.json()) as T;
}
