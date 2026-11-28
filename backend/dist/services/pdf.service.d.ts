export interface ContractSnapshot {
    contractNumber: string;
    templateVersion: string;
    generatedAt: string;
    vendor: {
        vendorCode: string;
        legalName: string;
        tradeName: string;
        sector: string;
        commercialRegisterNo: string;
        taxCardNo: string;
        contactName: string;
        contactPhone: string;
        contactEmail: string;
    };
    branches: Array<{
        branchName: string;
        governorateName: string;
        localityName: string;
        addressText: string;
        phone: string;
    }>;
    offers: Array<{
        serviceCode: string;
        serviceName: string;
        discountPercent: number;
        termsAr: string;
        eligibleHolders: string;
    }>;
}
export declare function generateContractPdfFile(snapshot: ContractSnapshot): Promise<{
    relativePath: string;
    absolutePath: string;
    sizeBytes: number;
    sha256: string;
}>;
