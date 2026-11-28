import type { DatabaseSync } from 'node:sqlite';
export declare function validateFileSignature(buffer: Buffer, originalName: string, mimeType: string): {
    valid: boolean;
    reason?: string;
};
export declare function savePrivateFile(db: DatabaseSync, params: {
    ownerUserId: number;
    category: 'kinship' | 'contract_signed' | 'vendor_doc';
    originalName: string;
    mimeType: string;
    buffer: Buffer;
}): {
    fileId: number;
    storagePath: string;
};
