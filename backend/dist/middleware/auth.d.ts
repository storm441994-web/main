import type { Request, Response, NextFunction } from 'express';
import { type RoleCode } from '@syndicate/shared';
import { type AuthTokenPayload } from '../utils/crypto.js';
import type { DatabaseSync } from 'node:sqlite';
export interface AuthenticatedRequest extends Request {
    user?: AuthTokenPayload;
}
export declare function attachOptionalAuth(req: AuthenticatedRequest, _res: Response, next: NextFunction): void;
export declare function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void;
export declare function requireRole(db: DatabaseSync, ...allowedRoles: RoleCode[]): (req: AuthenticatedRequest, res: Response, next: NextFunction) => void;
/**
 * Enforces geographical scope for GOVERNORATE_ADMIN on the server side (BR-07, AC-18).
 */
export declare function assertGovernorateAccess(db: DatabaseSync, user: AuthTokenPayload, targetGovernorateId: number | null | undefined, action: string): boolean;
export declare function rateLimit(maxRequests?: number, windowMs?: number): (req: Request, res: Response, next: NextFunction) => void;
export declare function clearRateLimitBuckets(): void;
