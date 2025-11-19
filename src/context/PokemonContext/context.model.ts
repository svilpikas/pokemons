import type { Dispatch, SetStateAction } from 'react';

import type { Pagination } from '../../models/pagination.model.ts';
import type { Pokemon } from '../../models/pokemon.model.ts';

export interface PokemonsContextProps {
  pokemons: Pokemon[];
  getPokemonByName: (name: string) => Pokemon | undefined;
  setPokemons: Dispatch<SetStateAction<Pokemon[]>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  filters: IFilters;
  setFilters: (data: IFilters) => void;
  pagination: Pagination;
  setPagination: Dispatch<SetStateAction<Pagination>>;
  types: ITypes[];
}

export interface IFilters {
  search: string;
  type: string;
}

export interface ITypes {
  label: string;
  value: string;
}
