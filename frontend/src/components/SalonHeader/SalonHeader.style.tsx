import styled from 'styled-components';
import { Link, NavLink } from 'react-router-dom';

export const SalonHeaderContainer = styled.header`
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 51;
  background: #0b0f19;
  color: #ffffff;
  font-family: Arial, Helvetica, sans-serif;
`;

export const HeaderBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  width: 100%;
  max-width: 1680px;
  min-height: 76px;
  margin: 0 auto;
  padding: 0.75rem 2rem;

  @media (max-width: 899px) {
    gap: 0.75rem;
    min-height: 72px;
    padding: 0.75rem 1rem;
  }

  @media (max-width: 380px) {
    gap: 0.35rem;
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
`;

export const HeaderBrand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  flex-shrink: 0;
  color: #ffffff;
  font-size: 1.4rem;
  font-weight: 800;
  white-space: nowrap;

  @media (max-width: 480px) {
    gap: 0.5rem;
    font-size: 1.05rem;
  }

  @media (max-width: 380px) {
    font-size: 0.95rem;
  }
`;

export const HeaderMonogram = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 50%;
  background: linear-gradient(90deg, #007bff, #00d48a);
  color: #ffffff;
  font-size: 1rem;
  font-weight: 800;

  @media (max-width: 380px) {
    width: 36px;
    height: 36px;
    font-size: 0.875rem;
  }
`;

export const DesktopNavigation = styled.nav`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 2rem;

  @media (max-width: 899px) {
    display: none;
  }
`;

export const NavigationLink = styled(NavLink)`
  position: relative;
  padding: 0.75rem 0;
  color: #cbd5e1;
  font-size: 1.125rem;
  font-weight: 800;
  white-space: nowrap;
  transition: color 180ms ease;

  &:hover,
  &.active {
    color: #ffffff;
  }

  &.active::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, #007bff, #00d48a);
    content: '';
  }

  &:focus-visible {
    outline: 2px solid #00d48a;
    outline-offset: 4px;
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;

  @media (max-width: 380px) {
    gap: 0.2rem;
  }
`;

export const HeaderBookingButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  padding: 0.8rem 1.75rem;
  background: linear-gradient(90deg, #007bff, #00d48a);
  color: #ffffff;
  font-size: 1.125rem;
  font-weight: 800;
  white-space: nowrap;
  cursor: pointer;
  transition: filter 180ms ease, box-shadow 180ms ease, transform 180ms ease;

  &:hover {
    filter: brightness(1.1);
    box-shadow: 0 0 18px rgba(0, 174, 193, 0.35);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #ffffff;
    outline-offset: 3px;
  }

`;

export const DesktopBookingButton = styled(HeaderBookingButton)`
  @media (max-width: 899px) {
    display: none;
  }
`;

export const MobileBookingButton = styled(HeaderBookingButton)`
  align-self: flex-start;
  margin: 0.75rem;
`;

const MenuIconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(0, 212, 138, 0.55);
  border-radius: 50%;
  background: rgba(0, 123, 255, 0.12);
  color: #ffffff;
  cursor: pointer;
  transition: background 180ms ease, box-shadow 180ms ease;

  &:hover {
    background: linear-gradient(90deg, #007bff, #00d48a);
    box-shadow: 0 0 16px rgba(0, 174, 193, 0.35);
  }

  &:focus-visible {
    outline: 2px solid #00d48a;
    outline-offset: 2px;
  }
`;

export const MobileHeaderMenuToggle = styled(MenuIconButton)`
  display: none;

  @media (max-width: 899px) {
    display: inline-flex;
  }
`;

export const MobileHeaderMenuIcon = styled.svg`
  width: 1.5rem;
  height: 1.5rem;
`;

export const MobileMenuCloseButton = styled(MenuIconButton)`
  align-self: flex-end;
`;

export const MobileNavigation = styled.nav`
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem 1rem 1rem;
  background: #0b0f19;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  ${NavigationLink} {
    padding: 0.75rem;
    font-size: 1.25rem;
  }

  @media (min-width: 900px) {
    display: none;
  }
`;
