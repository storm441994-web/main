import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
export declare function createFilesRouter(db: DatabaseSync): Router;
