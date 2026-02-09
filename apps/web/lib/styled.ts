'use client';

import styled from '@emotion/styled';
import { theme } from './theme';

export const Container = styled.div`
  max-width: 56rem;
  margin-left: auto;
  margin-right: auto;
  padding-left: 1.5rem;
  padding-right: 1.5rem;
`;

export const MemphisCard = styled.article`
  background: white;
  border: 3px solid ${theme.colors.black};
  box-shadow: 8px 8px 0 0 ${theme.colors.black};
  transition: transform 0.1s ease, box-shadow 0.1s ease;

  &:hover {
    transform: translate(-2px, -2px);
    box-shadow: 10px 10px 0 0 ${theme.colors.black};
  }
`;

export const MemphisButton = styled.a`
  display: inline-block;
  background: ${theme.colors.yellow};
  color: ${theme.colors.black};
  border: 3px solid ${theme.colors.black};
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-decoration: none;
  box-shadow: 4px 4px 0 0 ${theme.colors.black};
  transition: transform 0.1s ease, background 0.1s ease, box-shadow 0.1s ease;

  &:hover {
    transform: translate(-2px, -2px);
    background: ${theme.colors.pink};
    box-shadow: 6px 6px 0 0 ${theme.colors.black};
  }
`;

export const MemphisTag = styled.span<{ bgColor?: string }>`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  border: 2px solid ${theme.colors.black};
  background: ${({ bgColor }) => bgColor || theme.colors.pink};
`;

export const tagColors = [
  theme.colors.pink,
  theme.colors.turquoise,
  theme.colors.yellow,
  theme.colors.lavender,
  theme.colors.mint,
];
