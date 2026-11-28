import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
export declare function createVendorsRouter(db: DatabaseSync): Router;
