import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import type { SelectOption } from '@/components/common/form-select-field';
import type { LookupItemDto } from '../types';
import {
  businessHouseholdApi,
  businessLookupApi,
} from './business-household.api';
import {
  businessHouseholdKeys,
  businessLookupKeys,
} from './business-household.keys';

const LOOKUP_STALE_TIME = 30 * 60 * 1000;

const toOptions = (items: LookupItemDto[]): SelectOption[] =>
  items.map((item) => ({ value: String(item.id), label: item.name }));

export const businessHouseholdQueries = {
  list: () =>
    queryOptions({
      queryKey: businessHouseholdKeys.lists(),
      queryFn: businessHouseholdApi.list,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: businessHouseholdKeys.detail(id),
      queryFn: () => businessHouseholdApi.detail(id),
      enabled: !!id,
    }),
};

const lookupOptions = (
  queryKey: readonly string[],
  queryFn: () => Promise<LookupItemDto[]>
) =>
  queryOptions({
    queryKey,
    queryFn,
    staleTime: LOOKUP_STALE_TIME,
    select: toOptions,
  });

export const useBusinessHouseholdsQuery = () =>
  useQuery(businessHouseholdQueries.list());

export const useBusinessHouseholdQuery = (id: string) =>
  useQuery(businessHouseholdQueries.detail(id));

export const useIndustryGroupOptions = () =>
  useQuery(
    lookupOptions(
      businessLookupKeys.industryGroups(),
      businessLookupApi.industryGroups
    )
  ).data ?? [];

export const useBusinessTypeOptions = () =>
  useQuery(
    lookupOptions(
      businessLookupKeys.businessTypes(),
      businessLookupApi.businessTypes
    )
  ).data ?? [];

export const useTaxPaymentMethodOptions = () =>
  useQuery(
    lookupOptions(
      businessLookupKeys.taxPaymentMethods(),
      businessLookupApi.taxPaymentMethods
    )
  ).data ?? [];

export const useCreateBusinessHouseholdMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: businessHouseholdApi.create,
    meta: { successMessage: 'Tạo hộ kinh doanh mới thành công' },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: businessHouseholdKeys.lists(),
      }),
  });
};

export const useUpdateBusinessHouseholdMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: businessHouseholdApi.update,
    meta: { successMessage: 'Cập nhật hộ kinh doanh thành công' },
    onSuccess: (_data, { id }) =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: businessHouseholdKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: businessHouseholdKeys.detail(id),
        }),
      ]),
  });
};
