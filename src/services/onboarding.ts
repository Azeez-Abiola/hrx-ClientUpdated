import http from './http';
import endpoints from './endpoints';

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

export interface BankingInfoPayload {}

export interface EmergencyContactPayload {}

export interface InsuranceNominee {
  fullName: string;
  relationship: string;
  percentage: number;
}

export interface InsuranceDataPayload {
  nominees: InsuranceNominee[];
}

export const uploadInsuranceData = (payload: InsuranceDataPayload) => {
  return http.put(endpoints.uploadInsuranceData, payload);
};

export const uploadBiodata = (payload: BiodataPayload) => {
  return http.post(endpoints.uploadBiodata, payload);
};
