// Simulates a server call. Replace it with your real API call
// (fetch / axios) when the backend is ready.
export function fakeRequest(ms = 700) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
