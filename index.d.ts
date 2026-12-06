export interface RetryOptions {
  maxRetries?: number;
  baseDelayMs?: number;
  shouldRetry?: (error: any) => boolean;
}

export function retry<T>(
  fn: () => Promise<T>,
  options?: RetryOptions
): Promise<T>;
