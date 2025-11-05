import type { Request, Response, NextFunction } from 'express';

export function authMiddleware(_req: Request, _res: Response, next: NextFunction) {
  // Placeholder for auth; allow all for now
  next();
}

