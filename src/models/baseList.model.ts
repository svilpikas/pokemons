import type { Pagination } from './pagination.model.ts';

export interface BaseList<Q> {
  data: Q[];
  pagination: Pagination;
}
