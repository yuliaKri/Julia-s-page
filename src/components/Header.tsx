import React from 'react';
import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';
import resumeUrl from '../data/Senior-Software-Engineer.pdf';

const Nav = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 22px clamp(20px, 4vw, 48px);
  background: var(--home-nav, rgba(10, 10, 10, 0.82));
  border-bottom: 1px solid var(--home-rule, rgba(255, 255, 255, 0.07));
  backdrop-filter: blur(12px);

  @media (max-width: 760px) {
    flex-wrap: wrap;
    gap: 12px;
    padding: 17px 16px;
  }
`;

const Logo = styled(Link)`
  flex: 0 0 auto;
  color: var(--home-ink, #ffffff);
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.5px;

  &:hover {
    opacity: 0.85;
  }

  @media (max-width: 760px) {
    font-size: 16px;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(14px, 2.5vw, 32px);

  @media (max-width: 760px) {
    width: 100%;
    justify-content: space-between;
    gap: 10px;
  }
`;

const navLinkStyles = css`
  color: var(--home-muted, rgba(255, 255, 255, 0.7));
  font-size: 15px;
  font-weight: 400;
  transition: color 0.2s ease;

  &:hover {
    color: var(--home-accent, #ffffff);
  }

  @media (max-width: 760px) {
    font-size: 11px;
  }
`;

const NavLink = styled(Link)`
  ${navLinkStyles}
`;

const DownloadNavLink = styled.a`
  ${navLinkStyles}
  white-space: nowrap;
`;

const ExternalNavLink = styled.a`
  ${navLinkStyles}

  @media (max-width: 1024px) {
    display: none;
  }
`;

const corporationUrl = 'https://corporation.juliya-krivorotko.workers.dev/';

export const Header: React.FC = () => {
  return (
    <Nav>
      <Logo to="/">YULIA KRIVOROTKO</Logo>
      <NavLinks>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/stocks">Stocks</NavLink>
        <NavLink to="/places">Places</NavLink>
        <DownloadNavLink href={resumeUrl} download="Senior-Software-Engineer.pdf">
          Download Resume
        </DownloadNavLink>
        <ExternalNavLink
          href={corporationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          2755269 Alberta Inc. ↗
        </ExternalNavLink>
      </NavLinks>
    </Nav>
  );
};
