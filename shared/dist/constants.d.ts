export type RoleCode = 'SUPER_ADMIN' | 'GOVERNORATE_ADMIN' | 'CONTRACT_REVIEWER' | 'COMMITTEE_EDITOR' | 'SUPPORT_AGENT' | 'VENDOR' | 'MEMBER';
export type VendorLifecycleStatus = 'DRAFT' | 'DATA_COMPLETION' | 'AWAITING_SIGNATURE' | 'UNDER_REVIEW' | 'NEEDS_CORRECTION' | 'REJECTED' | 'LIVE' | 'SUSPENDED' | 'EXPIRED';
export declare const ADMIN_ROLES: RoleCode[];
export declare const CONTRACT_STATE_TRANSITIONS: Record<VendorLifecycleStatus, VendorLifecycleStatus[]>;
export declare function canTransitionContract(from: VendorLifecycleStatus, to: VendorLifecycleStatus): boolean;
export declare const LIFECYCLE_LABELS_AR: Record<VendorLifecycleStatus, string>;
/**
 * Contextual WhatsApp link builder (BR-08, FR-SUP-01/02).
 * Opens human support chat with pre-filled service name and code — NO automated bots.
 */
export declare function buildWhatsAppInquiryUrl(params: {
    phone: string;
    entityName: string;
    serviceName: string;
    serviceCode: string;
}): string;
export declare function buildFormattedSupportReply(params: {
    vendorName: string;
    branchAddress: string;
    serviceName: string;
    discountPercent: number | null;
    terms: string;
    serviceCode: string;
    platformUrl: string;
}): string;
/** Haversine distance in kilometers between two coordinates (FR-BEN-07). */
export declare function haversineDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number;
export declare const DESIGN_TOKENS: {
    readonly colors: {
        readonly navyPrimary: "#0F2744";
        readonly navySecondary: "#1E3A5F";
        readonly navyLight: "#2B517F";
        readonly goldAccent: "#C59B27";
        readonly goldSoft: "#F7EFE0";
        readonly slateBg: "#F4F6F9";
        readonly surface: "#FFFFFF";
        readonly border: "#DCE3EC";
        readonly textPrimary: "#0F172A";
        readonly textMuted: "#475569";
        readonly success: "#0F766E";
        readonly warning: "#B45309";
        readonly danger: "#B91C1C";
    };
};
