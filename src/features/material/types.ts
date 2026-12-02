import type { BusinessStatus } from '@/constants/status';

type StatusDto = { id: number; name: BusinessStatus };

export interface MaterialGroupDto {
  id: string;
  name: string;
  type: string;
  vat_rate: string;
  pit_rate: string;
  created_at: string;
  updated_at: string;
  status: StatusDto;
}

export interface MaterialUnitDto {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  status: StatusDto;
}

export interface MaterialDto {
  id: string;
  name: string;
  user_id: number;
  createdAt: string;
  updatedAt: string;
  unit: { id: string; name: string };
  group: { id: string; name: string; type: string };
  price: string;
  status: StatusDto;
  description?: string;
}

export type MaterialListParams = { isActive?: boolean };

export interface CreateMaterialPayload {
  name: string;
  unitId: string;
  groupId: string;
  price: string;
  description?: string;
}

export interface UpdateMaterialPayload extends CreateMaterialPayload {
  statusId: number;
}

export interface CreateMaterialUnitPayload {
  name: string;
}

export interface UpdateMaterialUnitPayload extends CreateMaterialUnitPayload {
  statusId: number;
}
