export interface BasePaginationQuery<T> {
  filters: T;
  page: number;
  limit: number;
}

export interface BasePaginationResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
}
