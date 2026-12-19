import styled from 'styled-components';

export const NavbarShell = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: #292524;
  color: #ffffff;
  font-size: 2.25rem;
  font-weight: 700;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const NavbarInner = styled.div`
  max-width: 80rem;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: center;
`;

export const NavbarList = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.025em;
  text-transform: uppercase;
`;

export const NavbarItem = styled.li`
  cursor: pointer;
  transition: color 150ms;

  &:hover {
    color: #ca8a04;
  }
`;

export const NavbarItemLarge = styled(NavbarItem)`
  font-size: 1.25rem;
`;

export const NavbarCurlItem = styled(NavbarItem)`
  &:hover {
    opacity: 0.8;
    color: inherit;
  }
`;

export const CurlImage = styled.img`
  height: 3rem;
  width: 3rem;
  border-radius: 9999px;
  transition: transform 150ms;

  &:hover {
    transform: scale(1.05);
  }
`;

export const NavbarLogo = styled.img`
  height: 5rem;
  width: 5rem;
  border-radius: 9999px;
  transition: transform 150ms;

  &:hover {
    transform: scale(1.1);
  }
`;
