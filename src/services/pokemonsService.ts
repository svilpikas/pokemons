import type { AxiosResponse } from 'axios';

import api from '../api/api.ts';
import type { NamedAPIResource, Pokemon } from '../models/pokemon.model.ts';
import type { BaseList } from '../models/pokemonResponse.model.ts';

const getPokemonsList = async (): Promise<AxiosResponse<BaseList>> =>
  await api.get('https://pokeapi.co/api/v2/pokemon?limit=9999');
const getPokemonTypes = async (): Promise<AxiosResponse<{ results: NamedAPIResource[] }>> =>
  await api.get('https://pokeapi.co/api/v2/type?limit=9999');
const getPokemonDetailForList = async (url: string): Promise<AxiosResponse<Pokemon>> => await api.get(url);

const getPokemonByName = async (name: string): Promise<AxiosResponse<Pokemon>> =>
  api.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon/${name}`);

const getPokemonsByType = async (
  type: string,
): Promise<AxiosResponse<{ pokemon: { pokemon: NamedAPIResource; slot: number }[] }>> =>
  api.get(`https://pokeapi.co/api/v2/type/${type}`);

export const pokemonsService = {
  getPokemonsList,
  getPokemonTypes,
  getPokemonDetailForList,
  getPokemonByName,
  getPokemonsByType,
};
