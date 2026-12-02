import type { BusinessStatus } from '@/constants/status';

export interface MaterialGroupItem {
  id: string;
  name: string;
  type: string;
  vat_rate: string;
  pit_rate: string;
  created_at: string;
  updated_at: string;
  status: {
    id: number;
    name: BusinessStatus;
  };
}

export interface MaterialUnitItem {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  status: {
    id: number;
    name: BusinessStatus;
  };
}

export interface MaterialItem {
  id: string;
  name: string;
  user_id: number;
  createdAt: string;
  updatedAt: string;
  unit: {
    id: string;
    name: string;
  };
  group: {
    id: string;
    name: string;
    type: string;
  };
  price: string;
  status: {
    id: number;
    name: BusinessStatus;
  };
  description?: string;
}

export type CreateNewMaterial = {
  name: string;
  unitId: string;
  groupId: string;
  price: string;
  description?: string;
};

export type UpdateMaterial = {
  name: string;
  unitId: string;
  groupId: string;
  price: string;
  statusId: number;
  description?: string;
};

// material unit
export type CreateNewMaterialUnit = {
  name: string;
};

export type UpdateMaterialUnit = {
  name: string;
  statusId: number;
};
