export const businessHouseholdKeys = {
  all: ['business-household'] as const,
  lists: () => [...businessHouseholdKeys.all, 'list'] as const,
  details: () => [...businessHouseholdKeys.all, 'detail'] as const,
  detail: (id: string) => [...businessHouseholdKeys.details(), id] as const,
};

export const businessLookupKeys = {
  all: ['business-lookup'] as const,
  industryGroups: () => [...businessLookupKeys.all, 'industry-group'] as const,
  businessTypes: () => [...businessLookupKeys.all, 'business-type'] as const,
  taxPaymentMethods: () =>
    [...businessLookupKeys.all, 'tax-payment-method'] as const,
};
