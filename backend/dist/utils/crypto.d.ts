import type { RoleCode } from '@syndicate/shared';
export interface AuthTokenPayload {
    sub: number;
    email: string;
    role: RoleCode;
    governorateId: number | null;
    committeeId: number | null;
    vendorId: number | null;
    memberId: number | null;
    mfaVerified: boolean;
    exp: number;
}
export interface QrTokenPayload {
    jti: string;
    passId: number;
    offerId: number | null;
    holderType: 'MEMBER' | 'FAMILY_MEMBER';
    iat: number;
    exp: number;
}
export declare function hashPassword(password: string): string;
export declare function verifyPassword(password: string, storedHash: string): boolean;
export declare function hashNationalId(nationalId: string): string;
export declare function maskNationalId(nationalId: string): string;
export declare function signJwt(payload: Omit<AuthTokenPayload, 'exp'>, ttlSeconds?: number): string;
export declare function verifyJwt(token: string): AuthTokenPayload | null;
/**
 * Signs a short-lived QR entitlement token.
 * NEVER embeds National ID or kinship documents inside the QR payload.
 */
export declare function signQrToken(payload: Omit<QrTokenPayload, 'iat' | 'exp'>, ttlSeconds?: number): {
    token: string;
    payload: QrTokenPayload;
};
export declare function verifyQrTokenSignature(token: string): {
    valid: boolean;
    expired?: boolean;
    payload?: QrTokenPayload;
};
/**
 * Generates and verifies RFC 6238 TOTP MFA codes (6 digits, 30s window) for admin accounts.
 */
export declare function generateTotpCode(secretHex: string, windowOffset?: number): string;
export declare function verifyTotpCode(secretHex: string, inputCode: string): boolean;
