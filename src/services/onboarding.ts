import http from "./http";
import endpoints from "./endpoints";

export interface BiodataPayload {

}

export interface BankingInfoPayload {

}

export interface EmergencyContactPayload {

}

export interface InsuranceNominee {
    fullName: string;
    relationship: string;
    percentage: number;
}

export interface InsuranceDataPayload {
    nominees: InsuranceNominee[];
}

export const uploadInsuranceData = (payload: InsuranceDataPayload) => {
    return http.post(endpoints.uploadInsuranceData, payload);
};