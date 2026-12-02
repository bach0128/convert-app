export type ApiResponse<T> = {
  data: T;
  status: string;
};

export type PaginatedResponse<T> = {
  results: T[];
  total: number;
  page: number;
  limit: number;
};
