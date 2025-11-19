import type { NamedAPIResource } from './pokemon.model.ts';

export interface BaseList {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
}
