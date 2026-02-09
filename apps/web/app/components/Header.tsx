'use client';

import { useState } from 'react';
import styled from '@emotion/styled';
import { theme } from '@/lib/theme';

const HeaderWrapper = styled.header`
  background: white;
  border: 4px solid ${theme.colors.black};
  position: relative;
`;

const Nav = styled.nav`
  margin-left: auto;
  margin-right: auto;
  height: 4rem;
`;

const NavContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
`;

const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 100%;
  background: transparent;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: ${theme.colors.turquoise};
  }
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  text-decoration: none;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  border: none;
`;

const LogoText = styled.span`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${theme.colors.black};
  letter-spacing: -0.025em;
`;

const NavContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Overlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
  transition: opacity 0.2s, visibility 0.2s;
  z-index: 100;
`;

const MenuPanel = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  width: 280px;
  height: 100%;
  background: ${theme.colors.cream};
  border-right: 4px solid ${theme.colors.black};
  transform: ${({ isOpen }) => (isOpen ? 'translateX(0)' : 'translateX(-100%)')};
  transition: transform 0.3s ease;
  z-index: 101;
  display: flex;
  flex-direction: column;
`;

const MenuHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-bottom: 4px solid ${theme.colors.black};
  background: white;
`;

const MenuTitle = styled.span`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${theme.colors.black};
  text-transform: uppercase;
`;

const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background: transparent;
  border: 2px solid ${theme.colors.black};
  cursor: pointer;

  &:hover {
    background-color: ${theme.colors.pink};
  }
`;

const MenuLinks = styled.nav`
  display: flex;
  flex-direction: column;
  padding: 1rem 0;
`;

const MenuLink = styled.a<{ bgColor?: string }>`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: ${theme.colors.black};
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${({ bgColor }) => bgColor || theme.colors.turquoise};
  }
`;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <HeaderWrapper>
        <Nav>
          <NavContent>
            <NavContainer>
              <IconButton
                aria-label="Menu"
                style={{ borderRight: `4px solid ${theme.colors.black}` }}
                onClick={() => setIsMenuOpen(true)}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={theme.colors.black}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </IconButton>

              <Logo href="/">
                <LogoText>STUFF WE MADE</LogoText>
              </Logo>

              <IconButton
                aria-label="Profile"
                style={{ borderLeft: `4px solid ${theme.colors.black}`, backgroundColor: theme.colors.pink }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={theme.colors.black}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </IconButton>
            </NavContainer>
          </NavContent>
        </Nav>
      </HeaderWrapper>

      <Overlay isOpen={isMenuOpen} onClick={() => setIsMenuOpen(false)} />

      <MenuPanel isOpen={isMenuOpen}>
        <MenuHeader>
          <MenuTitle>Menu</MenuTitle>
          <CloseButton onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke={theme.colors.black}
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="6" y1="18" x2="18" y2="6" />
            </svg>
          </CloseButton>
        </MenuHeader>

        <MenuLinks>
          <MenuLink href="/" bgColor={theme.colors.turquoise} onClick={() => setIsMenuOpen(false)}>
            Home
          </MenuLink>
          <MenuLink href="/blog" bgColor={theme.colors.yellow} onClick={() => setIsMenuOpen(false)}>
            Posts
          </MenuLink>
        </MenuLinks>
      </MenuPanel>
    </>
  );
}
