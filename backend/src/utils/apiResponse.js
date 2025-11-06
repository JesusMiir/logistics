export function ok(data) {
  return { success: true, data };
}

export function fail(message, status = 400) {
  const err = new Error(message);
  err.status = status;
  return err;
}

