import { type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

import { pokemonsListActions } from '../../containers/PokemonsList/actions/actions.ts';
import type { CachedPokemon } from '../../models/cachedPokemon.model.ts';
import type { Pagination } from '../../models/pagination.model.ts';
import type { Pokemon } from '../../models/pokemon.model.ts';
import type { IFilters, PokemonsContextProps } from './context.model.ts';
import { filterList, getMissingDetails, getPaginationSlice } from './utils/utils.tsx';

const PokemonsContext = createContext<PokemonsContextProps | undefined>(undefined);

export const PokemonsProvider = ({ children }: { children: ReactNode }) => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<IFilters>({ search: '', type: '' });
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 10, total: 0 });
  const [allPokemons, setAllPokemons] = useState<CachedPokemon[]>([]);
  const [types, setTypes] = useState<{ label: string; value: string }[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [typeFilteredData, setTypeFilteredData] = useState<{ type: string; names: Set<string> } | null>(null);

  const fetchingDetails = useRef<Set<string>>(new Set());

  const initialize = useCallback(async () => {
    setLoading(true);
    try {
      const [listResponse, typesList] = await Promise.all([
        pokemonsListActions.getPokemonsListBase(),
        pokemonsListActions.getPokemonsTypes(),
      ]);
      setAllPokemons(listResponse.results);
      setTypes(typesList);
      setIsInitialized(true);
    } catch (error) {
      console.error('Failed to initialize:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetchByType = async () => {
      if (!filters.type) {
        setTypeFilteredData(null);
        return;
      }
      setLoading(true);
      try {
        const names = await pokemonsListActions.getPokemonsByType(filters.type);
        setTypeFilteredData({ type: filters.type, names: new Set(names) });
      } catch (error) {
        console.error('Failed to fetch type:', error);
        setLoading(false);
      }
    };

    if (filters.type !== typeFilteredData?.type) {
      fetchByType();
    }
  }, [filters.type, typeFilteredData?.type]);

  const updateView = useCallback(async () => {
    if (!isInitialized) return;

    if (filters.type && typeFilteredData?.type !== filters.type) return;

    let currentList = allPokemons;
    if (filters.type && typeFilteredData) {
      currentList = allPokemons.filter((p) => typeFilteredData.names.has(p.name));
    }

    const filteredList = filterList(currentList, filters.search);
    const slice = getPaginationSlice(filteredList, pagination.page, pagination.limit);

    if (pagination.total !== filteredList.length) {
      setPagination((prev) => ({ ...prev, total: filteredList.length }));
    }

    const missing = getMissingDetails(slice, fetchingDetails.current);

    if (missing.length === 0) {
      const viewData = slice.map((p) => p.details).filter(Boolean) as Pokemon[];
      if (viewData.length === slice.length) {
        setPokemons(viewData);
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    missing.forEach((p) => fetchingDetails.current.add(p.name));

    try {
      const newDetails = await pokemonsListActions.getMissingDetailsList(missing);

      setAllPokemons((prev) => {
        const next = [...prev];
        newDetails.forEach(({ name, details }) => {
          const idx = next.findIndex((p) => p.name === name);
          if (idx !== -1) next[idx] = { ...next[idx], details };
          fetchingDetails.current.delete(name);
        });
        return next;
      });
    } catch (err) {
      console.error('Batch fetch failed:', err);
      setLoading(false);
    }
  }, [
    allPokemons,
    filters.search,
    filters.type,
    typeFilteredData,
    isInitialized,
    pagination.limit,
    pagination.page,
    pagination.total,
  ]);

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    updateView();
  }, [updateView]);

  const handleSetFilters = useCallback((newFilters: IFilters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const getPokemonByName = (name: string) => {
    return allPokemons.find(pokemon => pokemon.name === name)?.details;
  }

  const value = useMemo(
    () => ({
      pokemons,
      setPokemons,
      loading,
      setLoading,
      filters,
      setFilters: handleSetFilters,
      pagination,
      setPagination,
      types,
      getPokemonByName
    }),
    [pokemons, loading, filters, pagination, handleSetFilters, types],
  );

  return <PokemonsContext.Provider value={value}>{children}</PokemonsContext.Provider>;
};

export const usePokemons = () => {
  const context = useContext(PokemonsContext);
  if (!context) {
    throw new Error('usePokemons must be used within a PokemonsProvider');
  }
  return context;
};
