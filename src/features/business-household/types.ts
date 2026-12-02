import type { BusinessStatus } from '@/constants/status';

export interface LookupItemDto {
  id: number;
  name: string;
}

export interface BusinessHouseholdDto {
  id: string;
  tax_code: string;
  name: string;
  user_id?: number;
  owner: string;
  address: string;
  phone: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  businessType: LookupItemDto;
  taxPaymentMethod: LookupItemDto;
  industryGroup: LookupItemDto;
  status: { id: number; name: BusinessStatus };
}

export interface CreateBusinessHouseholdPayload {
  tax_code: string;
  name: string;
  owner: string;
  address: string;
  phone: string;
  email: string;
  businessType: number;
  taxPaymentMethod: number;
}

export interface UpdateBusinessHouseholdPayload {
  name: string;
  owner: string;
  address: string;
  businessType: number;
  taxPaymentMethod: number;
}
