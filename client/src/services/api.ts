const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api";
interface RequestOptions extends RequestInit {}

export const parseResponse = async <T>(response: Response): Promise<T> => {
  const data = (await response.json()) as T | { message?: string };

  if (!response.ok) {
    const errorMessage =
      typeof data === "object" && data !== null && "message" in data
        ? (data.message ?? "Request failed.")
        : "Request failed.";
    throw new Error(errorMessage);
  }

  return data as T;
};

export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  return parseResponse<T>(response);
};
