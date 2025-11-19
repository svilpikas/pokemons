import type { Type } from '../../../../models/pokemon.model.ts';
import { Container, StyledBadge } from './TypesRenderer.styles';
import { getTypeColor } from './utils.tsx';

export const TypesRenderer = ({ types }: { types: Type[] }) => {
  if (!types || types.length === 0) {
    return <span>-</span>;
  }

  return (
    <Container>
      {types.map((entry, index) => (
        <StyledBadge key={index} content={entry.type.name} $backgroundColor={getTypeColor(entry.type.name)} />
      ))}
    </Container>
  );
};
