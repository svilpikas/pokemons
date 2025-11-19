import { pokemonsService } from '../../../services/pokemonsService.ts';

const getPokemonByName = (name: string) => pokemonsService.getPokemonByName(name);
export const pokemonDetailActions = {
  getPokemonByName,
};
