export function ok<T>(data: T) {
  return { success: true as const, data };
}

export function fail(message: string, status = 400) {
  const err: any = new Error(message);
  err.status = status;
  return err;
}

