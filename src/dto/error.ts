/**
 * v2 의 에러 응답 (RFC 7807 problem detail).
 * `type` 은 `/problems/duplicate-evaluation` 처럼 서버 ErrorType 이름을 kebab-case 로 바꾼 값이다.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly type: string | null;
  readonly title: string;
  readonly detail: string | null;

  constructor(status: number, body: unknown) {
    const problem = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
    const text = (value: unknown) => (typeof value === 'string' ? value : null);
    const title = text(problem.title) ?? `요청 실패 (${status})`;
    const detail = text(problem.detail);

    super(detail ?? title);
    this.name = 'ApiError';
    this.status = status;
    this.type = text(problem.type);
    this.title = title;
    this.detail = detail;
  }
}

export const isApiError = (error: unknown, type?: string): error is ApiError =>
  error instanceof ApiError && (type === undefined || error.type === type);
