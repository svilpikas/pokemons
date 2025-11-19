import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import type { Pokemon } from '../../models/pokemon.model.ts';
import { pokemonsListActions } from './actions/actions.ts';
import { Filter } from './components/Filter/Filter.tsx';
import { PokemonListTable } from './components/ListTable/ListTable.tsx';

export const PokemonsList = () => {
  const navigate = useNavigate();
  const loadTypes = async () => {
    await pokemonsListActions.getPokemonsTypes();
  };

  useEffect(() => {
    loadTypes();
  }, []);

  const onRowClick = (pokemon: Pokemon) => {
    navigate(`/pokemon/${pokemon.name}`);
  };

  return (
    <>
      <Filter />
      <PokemonListTable onRowClick={onRowClick} />
    </>
  );
};
