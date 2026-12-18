import { ApiError } from '@/dto/error';

type Url = string;
type Headers = { [key: string]: string };
type Config = { headers: Headers; params: URLSearchParams };
type CreateClientOptions = { baseURL: string; headers: Headers };

export interface Client {
  get<D = unknown>(url: Url, config?: Partial<Config>): Promise<{ data: D }>;
  post<D = unknown, B = unknown>(url: Url, body?: B, config?: Partial<Config>): Promise<{ data: D }>;
  patch<D = unknown, B = unknown>(url: Url, body?: B, config?: Partial<Config>): Promise<{ data: D }>;
  delete<D = unknown>(url: Url, config?: Partial<Config>): Promise<{ data: D }>;
}

const paramsToString = (params?: URLSearchParams) => (params ? `?${params}` : '');

export const createClient = (options: Partial<CreateClientOptions> = {}): Client => {
  const baseURL = options.baseURL ?? '';
  const headers = options.headers ?? {};

  return {
    async get<D = unknown>(url: Url, config?: Partial<Config>) {
      const fetchUrl = `${baseURL}${url}${paramsToString(config?.params)}`;
      const fetchHeaders = { ...headers, ...config?.headers };
      const response = await fetch(fetchUrl, { headers: fetchHeaders, method: 'GET' });
      const responseBody = await response.json().catch(() => null);

      if (response.ok) {
        return { data: responseBody as D };
      } else {
        throw new ApiError(response.status, responseBody);
      }
    },

    async post<D = unknown, B = unknown>(url: Url, body?: B, config?: Partial<Config>) {
      const fetchUrl = `${baseURL}${url}${paramsToString(config?.params)}`;
      const fetchHeaders = { 'content-type': 'application/json;charset=UTF-8', ...headers, ...config?.headers };
      const response = await fetch(fetchUrl, {
        headers: fetchHeaders,
        method: 'POST',
        ...(body !== undefined && { body: JSON.stringify(body) }),
      });
      const responseBody = await response.json().catch(() => null);

      if (response.ok) {
        return { data: responseBody as D };
      } else {
        throw new ApiError(response.status, responseBody);
      }
    },

    async patch<D = unknown, B = unknown>(url: Url, body?: B, config?: Partial<Config>) {
      const fetchUrl = `${baseURL}${url}${paramsToString(config?.params)}`;
      const fetchHeaders = { 'content-type': 'application/json;charset=UTF-8', ...headers, ...config?.headers };
      const response = await fetch(fetchUrl, { headers: fetchHeaders, method: 'PATCH', body: JSON.stringify(body) });
      const responseBody = await response.json().catch(() => null);

      if (response.ok) {
        return { data: responseBody as D };
      } else {
        throw new ApiError(response.status, responseBody);
      }
    },

    async delete<D = unknown>(url: Url, config?: Partial<Config>) {
      const fetchUrl = `${baseURL}${url}${paramsToString(config?.params)}`;
      const fetchHeaders = { ...headers, ...config?.headers };
      const response = await fetch(fetchUrl, { headers: fetchHeaders, method: 'DELETE' });
      const responseBody = await response.json().catch(() => null);

      if (response.ok) {
        return { data: responseBody as D };
      } else {
        throw new ApiError(response.status, responseBody);
      }
    },
  };
};
