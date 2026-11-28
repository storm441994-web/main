import express from 'express';
import type { DatabaseSync } from 'node:sqlite';
export declare function createApp(db: DatabaseSync): express.Express;
