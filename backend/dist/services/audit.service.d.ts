import type { DatabaseSync } from 'node:sqlite';
export declare function writeAuditLog(db: DatabaseSync, params: {
    actorUserId: number | null;
    actorRole: string | null;
    action: string;
    entityType: string;
    entityId?: string | number | null;
    governorateId?: number | null;
    outcome: 'SUCCESS' | 'DENIED' | 'FAILED';
    metadata?: Record<string, unknown>;
}): void;
