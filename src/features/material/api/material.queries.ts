import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import type { SelectOption } from '@/components/common/form-select-field';
import type { MaterialListParams } from '../types';
import { materialApi, materialGroupApi, materialUnitApi } from './material.api';
import {
  materialGroupKeys,
  materialKeys,
  materialUnitKeys,
} from './material.keys';

const LOOKUP_STALE_TIME = 30 * 60 * 1000;

const toOptions = (items: { id: string; name: string }[]): SelectOption[] =>
  items.map((item) => ({ value: item.id, label: item.name }));

export const materialQueries = {
  list: (params?: MaterialListParams) =>
    queryOptions({
      queryKey: materialKeys.list(params),
      queryFn: () => materialApi.list(params),
    }),
  units: () =>
    queryOptions({
      queryKey: materialUnitKeys.lists(),
      queryFn: materialUnitApi.list,
      staleTime: LOOKUP_STALE_TIME,
    }),
  groups: () =>
    queryOptions({
      queryKey: materialGroupKeys.lists(),
      queryFn: materialGroupApi.list,
      staleTime: LOOKUP_STALE_TIME,
    }),
};

// ---------------------------------------------------------------- queries

export const useMaterialsQuery = (params?: MaterialListParams) =>
  useQuery(materialQueries.list(params));

export const useMaterialUnitsQuery = () => useQuery(materialQueries.units());

export const useMaterialGroupsQuery = () => useQuery(materialQueries.groups());

export const useMaterialUnitOptions = () =>
  useQuery({
    ...materialQueries.units(),
    select: (data) => toOptions(data.results),
  }).data ?? [];

export const useMaterialGroupOptions = () =>
  useQuery({
    ...materialQueries.groups(),
    select: (data) => toOptions(data.results),
  }).data ?? [];

// ---------------------------------------------------------------- material

const useInvalidateMaterials = () => {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: materialKeys.lists() });
};

export const useCreateMaterialMutation = () => {
  const invalidate = useInvalidateMaterials();
  return useMutation({
    mutationFn: materialApi.create,
    meta: { successMessage: 'Tạo hàng hóa mới thành công' },
    onSuccess: invalidate,
  });
};

export const useUpdateMaterialMutation = () => {
  const invalidate = useInvalidateMaterials();
  return useMutation({
    mutationFn: materialApi.update,
    meta: { successMessage: 'Cập nhật hàng hóa thành công' },
    onSuccess: invalidate,
  });
};

export const useDeleteMaterialMutation = () => {
  const invalidate = useInvalidateMaterials();
  return useMutation({
    mutationFn: materialApi.remove,
    meta: { successMessage: 'Xóa hàng hóa thành công' },
    onSuccess: invalidate,
  });
};

// ---------------------------------------------------------------- unit

/** Units are shown inside material rows, so refresh both lists. */
const useInvalidateUnits = () => {
  const queryClient = useQueryClient();
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: materialUnitKeys.all }),
      queryClient.invalidateQueries({ queryKey: materialKeys.lists() }),
    ]);
};

export const useCreateMaterialUnitMutation = () => {
  const invalidate = useInvalidateUnits();
  return useMutation({
    mutationFn: materialUnitApi.create,
    meta: { successMessage: 'Tạo đơn vị tính mới thành công' },
    onSuccess: invalidate,
  });
};

export const useUpdateMaterialUnitMutation = () => {
  const invalidate = useInvalidateUnits();
  return useMutation({
    mutationFn: materialUnitApi.update,
    meta: { successMessage: 'Cập nhật đơn vị tính thành công' },
    onSuccess: invalidate,
  });
};

export const useDeleteMaterialUnitMutation = () => {
  const invalidate = useInvalidateUnits();
  return useMutation({
    mutationFn: materialUnitApi.remove,
    meta: { successMessage: 'Xóa đơn vị tính thành công' },
    onSuccess: invalidate,
  });
};
