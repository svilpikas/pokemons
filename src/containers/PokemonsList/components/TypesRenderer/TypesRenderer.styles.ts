import { Badge } from 'rsuite';
import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
`;

export const StyledBadge = styled(Badge)<{ $backgroundColor: string }>`
  background: ${({ $backgroundColor }) => $backgroundColor} !important;
  padding: 5px 10px;
  color: #fff;
  border-radius: 12px;
  text-transform: capitalize;
`;
