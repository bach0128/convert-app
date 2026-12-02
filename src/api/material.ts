import { http } from '@/lib/http';
import type { PaginatedResponse } from '@/types/api';
import type {
  CreateNewMaterial,
  CreateNewMaterialUnit,
  MaterialGroupItem,
  MaterialItem,
  MaterialUnitItem,
  UpdateMaterial,
  UpdateMaterialUnit,
} from '@/types/dto/material';

export const getMaterialGroup = async () => {
  const response =
    await http.get<PaginatedResponse<MaterialGroupItem>>('/material-group');
  return response.data;
};

// material
export const getMaterial = async (isActive?: boolean) => {
  const response = await http.get<PaginatedResponse<MaterialItem>>(
    '/material',
    {
      params: {
        isActive: !!isActive,
      },
    }
  );
  return response.data;
};

export const createMaterial = async (data: CreateNewMaterial) => {
  const response = await http.post<{
    status: number;
    message: string;
  }>('/material', data);
  return response;
};

export const updateMaterial = async (id: string, data: UpdateMaterial) => {
  const response = await http.patch<{
    status: number;
    message: string;
  }>(`/material/${id}`, data);
  return response;
};

export const deleteMaterial = async (id: string) => {
  const response = await http.delete(`/material/${id}`);
  return response;
};

// material unit
export const getMaterialUnit = async () => {
  const response =
    await http.get<PaginatedResponse<MaterialUnitItem>>('/material-unit');
  return response.data;
};

export const createMaterialUnit = async (data: CreateNewMaterialUnit) => {
  const response = await http.post<{
    status: number;
    message: string;
  }>('/material-unit', data);
  return response;
};

export const updateMaterialUnit = async (
  id: string,
  data: UpdateMaterialUnit
) => {
  const response = await http.patch<{
    status: number;
    message: string;
  }>(`/material-unit/${id}`, data);
  return response;
};

export const deleteUnit = async (id: string) => {
  const response = await http.delete(`/material-unit/${id}`);
  return response;
};
