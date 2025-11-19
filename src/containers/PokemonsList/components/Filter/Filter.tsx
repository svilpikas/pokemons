import { useEffect, useState } from 'react';

import SearchIcon from '@rsuite/icons/Search';
import { Input, InputGroup, SelectPicker, Stack } from 'rsuite';

import { usePokemons } from '../../../../context/PokemonContext/PokemonContext';

export const Filter = () => {
  const { filters, setFilters, types } = usePokemons();
  const [searchValue, setSearchValue] = useState(filters.search || '');

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters({ ...filters, search: searchValue });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchValue, setFilters]);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  const handleTypeChange = async (value: string | null) => {
    setFilters({ ...filters, type: value || '' });
  };

  return (
    <Stack spacing={10} style={{ marginBottom: 20 }}>
      <InputGroup style={{ width: 300 }}>
        <Input placeholder="Search Pokemon..." value={searchValue} onChange={handleSearchChange} />
        <InputGroup.Addon>
          <SearchIcon />
        </InputGroup.Addon>
      </InputGroup>

      <SelectPicker
        data={types}
        style={{ width: 224 }}
        placeholder="Select Type"
        onChange={handleTypeChange}
        onClean={() => handleTypeChange(null)}
      />
    </Stack>
  );
};
