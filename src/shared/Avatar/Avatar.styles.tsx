import styled, { css } from 'styled-components';

const sizeStyles = {
  small: css`
    width: 40px;
    height: 40px;
  `,
  big: css`
    width: 300px;
    height: 300px;
  `,
};

export const StyledImage = styled.img<{ $size: 'small' | 'big' }>`
  ${({ $size }) => sizeStyles[$size]}
  object-fit: cover;
`;
