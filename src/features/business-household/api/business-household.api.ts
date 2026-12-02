import { http } from '@/lib/http';
import type { PaginatedResponse } from '@/types/api';
import type {
  BusinessHouseholdDto,
  CreateBusinessHouseholdPayload,
  LookupItemDto,
  UpdateBusinessHouseholdPayload,
} from '../types';

const BASE = '/business-household';

export const businessHouseholdApi = {
  list: async () =>
    (await http.get<PaginatedResponse<BusinessHouseholdDto>>(BASE)).data,
  detail: async (id: string) =>
    (await http.get<BusinessHouseholdDto>(`${BASE}/${id}`)).data,
  create: async (payload: CreateBusinessHouseholdPayload) =>
    (await http.post(BASE, payload)).data,
  update: async ({
    id,
    payload,
  }: {
    id: string;
    payload: UpdateBusinessHouseholdPayload;
  }) => (await http.patch(`${BASE}/${id}`, payload)).data,
};

export const businessLookupApi = {
  industryGroups: async () =>
    (await http.get<LookupItemDto[]>('/industry-group')).data,
  businessTypes: async () =>
    (await http.get<LookupItemDto[]>('/business-type')).data,
  taxPaymentMethods: async () =>
    (await http.get<LookupItemDto[]>('/tax-payment-method')).data,
};
