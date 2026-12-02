export const ROUTE_PATH = {
  HOME: '/',
  SIGNIN: '/signin',
  SIGNUP: '/signup',
  RESET_PASSWORD: '/reset-password',
  VERIFY_CODE: '/verify-code',
  CHANGE_PASSWORD: '/change-password',
  NOT_FOUND: '*',

  // Doanh thu
  REVENUE: '/revenue',
  SALE_INVOICE: '/revenue/:id',

  // Chi phí
  COST: '/cost',
  COST_INVOICE: '/cost/:id',

  TAX_DECLARATION: '/tax_declaration',
  REPORT: '/report',

  // Hộ kinh doanh
  BUSINESS_HOUSEHOLD: '/business_household',
  SINGLE_BUSINESS_HOUSEHOLD: '/business_household/:id',

  // Hàng hóa & Dịch vụ
  UNIT: '/unit',
  GROUP_MATERIAL: '/group',
  MATERIAL: '/material',
  MATERIAL_LIST: '/material_list',
} as const;

/** Replace the `:id` segment of a route pattern. */
export const buildPath = (pattern: string, id: string | number): string =>
  pattern.replace(':id', String(id));
