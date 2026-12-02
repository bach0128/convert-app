import type {
  BusinessHouseholdItem,
  CreateNewBusinessHousehold,
  DefaultItem,
  UpdateBusinessHousehold,
} from '@/types/dto/business-household';
import { http } from '@/lib/http';
import type { PaginatedResponse } from '@/types/api';

export const getIndustryGroup = async () => {
  const response = await http.get<DefaultItem[]>('/industry-group');
  return response.data;
};

export const getBusinessType = async () => {
  const response = await http.get<DefaultItem[]>('/business-type');
  return response.data;
};

export const getTaxPaymentMethod = async () => {
  const response = await http.get<DefaultItem[]>('/tax-payment-method');
  return response.data;
};

export const getBhh = async () => {
  const response = await http.get<PaginatedResponse<BusinessHouseholdItem>>(
    '/business-household'
  );
  return response.data;
};

export const getBhhById = async (id: string) => {
  const response = await http.get<BusinessHouseholdItem>(
    `/business-household/${id}`
  );
  return response.data;
};

export const createBhh = async (data: CreateNewBusinessHousehold) => {
  const response = await http.post(`/business-household`, {
    ...data,
  });
  return response.data;
};

export const updateBhh = async (id: string, data: UpdateBusinessHousehold) => {
  const response = await http.patch(`/business-household/${id}`, data);
  return response;
};
