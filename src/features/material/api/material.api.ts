import { http } from '@/lib/http';
import type { PaginatedResponse } from '@/types/api';
import type {
  CreateMaterialPayload,
  CreateMaterialUnitPayload,
  MaterialDto,
  MaterialGroupDto,
  MaterialListParams,
  MaterialUnitDto,
  UpdateMaterialPayload,
  UpdateMaterialUnitPayload,
} from '../types';

export const materialApi = {
  list: async ({ isActive = false }: MaterialListParams = {}) =>
    (
      await http.get<PaginatedResponse<MaterialDto>>('/material', {
        params: { isActive },
      })
    ).data,
  create: async (payload: CreateMaterialPayload) =>
    (await http.post('/material', payload)).data,
  update: async ({
    id,
    payload,
  }: {
    id: string;
    payload: UpdateMaterialPayload;
  }) => (await http.patch(`/material/${id}`, payload)).data,
  remove: async (id: string) => {
    await http.delete(`/material/${id}`);
  },
};

export const materialUnitApi = {
  list: async () =>
    (await http.get<PaginatedResponse<MaterialUnitDto>>('/material-unit')).data,
  create: async (payload: CreateMaterialUnitPayload) =>
    (await http.post('/material-unit', payload)).data,
  update: async ({
    id,
    payload,
  }: {
    id: string;
    payload: UpdateMaterialUnitPayload;
  }) => (await http.patch(`/material-unit/${id}`, payload)).data,
  remove: async (id: string) => {
    await http.delete(`/material-unit/${id}`);
  },
};

export const materialGroupApi = {
  list: async () =>
    (await http.get<PaginatedResponse<MaterialGroupDto>>('/material-group'))
      .data,
};
