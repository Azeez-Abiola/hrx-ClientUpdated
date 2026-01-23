import http from "./http";
import endpoints from "./endpoints";
import { EmergencyContactFormData, LifeInsuranceFormData } from "@/schemas/onboarding";

type LifeInsuranceDataPayload = LifeInsuranceFormData;
type EmergencyContactDataPayload = EmergencyContactFormData;

export const uploadEmergencyContactData = (payload: EmergencyContactDataPayload) => {
    return http.put(endpoints.uploadEmergencyContact, payload);
};

export const uploadInsuranceData = (payload: LifeInsuranceDataPayload) => {
    return http.put(endpoints.uploadInsuranceData, payload);
};