'use client';

import styled from '@emotion/styled';
import { theme } from '@/lib/theme';

const FooterWrapper = styled.footer`
  background: ${theme.colors.black};
  margin-top: auto;
`;

const FooterContent = styled.div`
  max-width: 56rem;
  margin-left: auto;
  margin-right: auto;
  padding: 2rem 1.5rem;
`;

const Copyright = styled.p`
  color: rgba(255, 245, 230, 0.8);
  font-size: 0.875rem;
  text-align: center;
`;

export function Footer() {
  return (
    <FooterWrapper>
      <FooterContent>
        <Copyright>
          &copy; {new Date().getFullYear()} Stuff We Made
        </Copyright>
      </FooterContent>
    </FooterWrapper>
  );
}
