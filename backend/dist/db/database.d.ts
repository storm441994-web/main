import { DatabaseSync } from 'node:sqlite';
export declare function getDb(customPath?: string): DatabaseSync;
export declare function initSchema(db: DatabaseSync): void;
export declare function closeDb(): void;
