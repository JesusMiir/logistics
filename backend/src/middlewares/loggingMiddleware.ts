import type { Request, Response, NextFunction } from 'express';

export function loggingMiddleware(req: Request, _res: Response, next: NextFunction) {
  // Example of attaching request id in a real app
  (req as any).requestId = Date.now().toString();
  next();
}

