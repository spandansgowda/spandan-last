import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

export async function parseJsonResponse(response: Response) {
  const text = await response.text();
  let data: any;
  try {
    data = JSON.parse(text);
  } catch (e) {
    if (!response.ok) {
      throw new Error(text || `Server error (HTTP ${response.status}: ${response.statusText})`);
    }
    throw new Error(text || 'Invalid JSON response from server');
  }

  if (!response.ok) {
    const errorMsg = data?.error || data?.message || data?.reason || `HTTP ${response.status}: ${response.statusText}`;
    const errObj: any = new Error(errorMsg);
    errObj.step = data?.step;
    errObj.reason = data?.reason || errorMsg;
    errObj.fix = data?.fix;
    throw errObj;
  }

  return data;
}
