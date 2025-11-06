export function loggingMiddleware(req, _res, next) {
  req.requestId = Date.now().toString();
  next();
}

