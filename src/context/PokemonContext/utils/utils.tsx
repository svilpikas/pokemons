import type { CachedPokemon } from '../../../models/cachedPokemon.model.ts';

export const filterList = (list: CachedPokemon[], search: string): CachedPokemon[] => {
  if (!search) return list;

  const term = search.toLowerCase();

  return list.filter((p) => p.name.toLowerCase().includes(term));
};

export const getPaginationSlice = (list: CachedPokemon[], page: number, limit: number): CachedPokemon[] => {
  const startIndex = (page - 1) * limit;

  return list.slice(startIndex, startIndex + limit);
};

export const getMissingDetails = (slice: CachedPokemon[], fetchingSet: Set<string>): CachedPokemon[] => {
  return slice.filter((p) => !p.details && !fetchingSet.has(p.name));
};
