import type { Pokemon } from './pokemon.model.ts';

export interface CachedPokemon {
  name: string;
  url: string;
  details?: Pokemon;
}
