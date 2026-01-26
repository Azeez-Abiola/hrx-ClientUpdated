import http from './http';
import endpoints from './endpoints';
import { EmergencyContactFormData, LifeInsuranceFormData } from '@/schemas/onboarding';
import { BankDetailsFormData } from '@/schemas/onboarding';

type LifeInsuranceDataPayload = LifeInsuranceFormData;
type EmergencyContactDataPayload = EmergencyContactFormData;
export interface BiodataPayload {
  profilePicture: File;
  signature?: File;
  otherNames: string;
  surname: string;
  homeAddress: string;
  phoneNumber: string;
  sex: string;
  email: string;
  dateOfBirth: string;
  nationality: string;
  stateOfOrigin: string;
  maritalStatus: string;
  dateOfMarriage: string;
  spouseName: string;
  numberOfChildren: string;
  nextOfKin: {}[];
  disability: string;
  heightInMetres: number;
  weightInKilograms: number;
  isConflicted: boolean;
  conflictDetails: string;
  relationshipWithConflictedEntity: string;
  convictionDetails: string;
  referees: {};
}

export interface BiodataPayload {
  profilePicture: File;
  signature: File;
  otherNames: string;
  surname: string;
  homeAddress: string;
  phoneNumber: string;
  sex: string;
  email: string;
  dateOfBirth: Date;
  nationality: string;
  stateOfOrigin: string;
  maritalStatus: string;
  dateOfMarriage: string;
  spouseName: string;
  numberOfChildren: string;
  nextOfKin: {}[];
  disability: string;
  heightInMetres: number;
  weightInKilograms: number;
  isConflicted: boolean;
  conflictDetails: string;
  relationshipWithConflictedEntity: string;
  convictionDetails: string;
  referees: {}[];
}

export const uploadEmergencyContactData = (payload: EmergencyContactDataPayload) => {
  return http.put(endpoints.uploadEmergencyContact, payload);
};

export const uploadInsuranceData = (payload: LifeInsuranceDataPayload) => {
  return http.put(endpoints.uploadInsuranceData, payload);
};

export const uploadBiodata = (payload: BiodataPayload) => {
  return http.post(endpoints.uploadBiodata, payload);
};

export const uploadDataConsent = (payload: FormData) => {
  return http.post(endpoints.signDataConsent, payload);
};

export const uploadBankingInfo = (payload: BankDetailsFormData) => {
  return http.post(endpoints.uploadBankingInfo, payload);
};
