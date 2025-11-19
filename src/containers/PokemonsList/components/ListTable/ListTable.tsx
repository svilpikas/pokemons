import { Pagination, Table } from 'rsuite';

import { usePokemons } from '../../../../context/PokemonContext/PokemonContext.tsx';
import type { Pokemon } from '../../../../models/pokemon.model.ts';
import { Avatar } from '../../../../shared/Avatar/Avatar.tsx';
import { TypesRenderer } from '../TypesRenderer/TypesRenderer.tsx';

interface IProps {
  onRowClick: (data: Pokemon) => void;
}

export const PokemonListTable = ({ onRowClick, ...rest }: IProps) => {
  const { loading, pokemons, pagination, setPagination } = usePokemons();
  const { Column, HeaderCell, Cell } = Table;

  return (
    <>
      <Table
        autoHeight
        loading={loading}
        data={pokemons}
        onRowClick={(rowData) => {
          onRowClick?.(rowData);
        }}
        {...rest}
      >
        <Column width={60} align="center" fixed>
          <HeaderCell>Id</HeaderCell>
          <Cell dataKey="id" />
        </Column>

        <Column flexGrow={1} minWidth={150}>
          <HeaderCell>Name</HeaderCell>
          <Cell dataKey="name" style={{ textTransform: 'capitalize' }}>
            {(rowData: Pokemon) => rowData.name?.replace('-', ' ')}
          </Cell>
        </Column>

        <Column flexGrow={1} minWidth={150}>
          <HeaderCell>Type(s)</HeaderCell>
          <Cell>{(rowData: Pokemon) => <TypesRenderer types={rowData.types} />}</Cell>
        </Column>

        <Column width={100}>
          <HeaderCell>Sprite</HeaderCell>
          <Cell>
            {(rowData: Pokemon) => (
              <Avatar
                name={rowData.name}
                url={rowData.sprites?.other?.['official-artwork'].front_default || rowData.sprites?.front_default}
              />
            )}
          </Cell>
        </Column>
      </Table>
      <Pagination
        style={{ marginTop: 10 }}
        prev
        next
        first
        last
        ellipsis
        boundaryLinks
        maxButtons={3}
        size="xs"
        layout={['-', 'limit', '|', 'pager']}
        total={pagination.total}
        limitOptions={[10, 30, 50, 100]}
        limit={pagination.limit}
        activePage={pagination.page}
        onChangePage={(page) => setPagination((prevState) => ({ ...prevState, page }))}
        onChangeLimit={(limit) => setPagination((prevState) => ({ ...prevState, page: 1, limit }))}
      />
    </>
  );
};
