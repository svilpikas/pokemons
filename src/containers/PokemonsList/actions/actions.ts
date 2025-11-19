import type { CachedPokemon } from '../../../models/cachedPokemon.model.ts';
import type { Pokemon } from '../../../models/pokemon.model.ts';
import { pokemonsService } from '../../../services/pokemonsService.ts';

const getPokemonsListBase = async () => {
  const response = await pokemonsService.getPokemonsList();

  return response.data;
};

const getPokemonDetail = async (url: string) => {
  const res = await pokemonsService.getPokemonDetailForList(url);

  return res.data;
};

const getMissingDetailsList = async (items: CachedPokemon[]) => {
  const results = await Promise.all(
    items.map(async ({ url, name }) => {
      try {
        const details = await pokemonsListActions.getPokemonDetail(url);
        return { name, details };
      } catch (e) {
        console.error(`Failed to load detail for ${name}`, e);
        return null;
      }
    }),
  );

  return results.filter((item): item is { name: string; details: Pokemon } => item !== null);
};

const getPokemonsTypes = async () => {
  const res = await pokemonsService.getPokemonTypes();

  return res.data.results.map(({ name }) => ({
    label: name.charAt(0).toUpperCase() + name.slice(1),
    value: name,
  }));
};

const getPokemonsByType = async (type: string) => {
  const res = await pokemonsService.getPokemonsByType(type);

  return res.data.pokemon.map(({ pokemon }) => pokemon.name);
};

export const pokemonsListActions = {
  getMissingDetailsList,
  getPokemonsTypes,
  getPokemonsListBase,
  getPokemonDetail,
  getPokemonsByType,
};
