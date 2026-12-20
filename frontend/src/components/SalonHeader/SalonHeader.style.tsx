import styled from 'styled-components';

interface HeaderVariantProps {
  $isMobile: boolean;
}

interface DividerProps {
  $isDesktop: boolean;
}

export const SalonHeaderContainer = styled.header<HeaderVariantProps>`
  position: fixed;
  top: 0;
  width: 100%;
  background: #111827;
  z-index: 30;
  overflow-x: hidden;

  z-index: ${({ $isMobile }) => ($isMobile ? 51 : 30)};
  display: ${({ $isMobile }) => ($isMobile ? 'block' : 'none')};

  @media (min-width: 900px) {
    display: ${({ $isMobile }) => ($isMobile ? 'none' : 'block')};
  }
`;

export const MobileHeaderBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1rem;
`;

export const DesktopHeaderDecorativeWrapper = styled.div`
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

export const MobileHeaderMenuToggle = styled.button`
  position: absolute;
  left: 1rem;
  padding: 0.5rem;
  color: #ffffff;
  outline: none;
`;

export const MobileHeaderMenuIcon = styled.svg`
  width: 1.75rem;
  height: 1.75rem;
`;

export const HeaderLogoLink = styled.div`
  flex-shrink: 0;
  cursor: pointer;
`;

export const SalonHeaderLogoImage = styled.img`
  height: 3rem;
  width: auto;
  cursor: pointer;

  @media (min-width: 900px) {
    height: 4rem;
  }
`;

export const MobileNavigationPanel = styled.div`
  background: rgba(0, 0, 0, 0.95);
  padding: 1rem;
  font-weight: 700;
`;

export const MobileNavigationList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-weight: 700;
`;

export const MobileNavigationDecorativeItem = styled.div`
  cursor: pointer;
  padding: 1rem;
  border-bottom: 1px solid #374151;

  &:hover {
    opacity: 0.8;
  }
`;

export const HeaderDecorativeCurlImage = styled.img`
  height: 3rem;
  width: 3rem;
  border-radius: 9999px;
  transition: transform 150ms;

  &:hover {
    transform: scale(1.05);
  }
`;

export const MobileNavigationLink = styled.div`
  display: block;
  padding: 1rem;
  border-radius: 0.375rem;
  border-bottom: 1px solid #374151;
  font-family: serif;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  color: #ffffff;
  transition: all 300ms;

  &:hover {
    background: #c5a46d;
    color: #000000;
  }
`;

export const MobileHeaderBookingWrapper = styled.div`
  margin-top: 1rem;
  padding: 0 1rem;
`;

export const MobileHeaderBookingButton = styled.button`
  width: 100%;
  cursor: pointer;
  border-radius: 0.375rem;
  background: #d97706;
  padding: 0.75rem 1rem;
  font-size: 2.25rem;
  font-weight: 700;
  color: #ffffff;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));

  &:hover {
    background: #ffffff;
    color: #000000;
  }
`;

export const SalonHeaderDivider = styled.div<DividerProps>`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 0.5rem;

  margin-top: ${({ $isDesktop }) => ($isDesktop ? '0.75rem' : '0.5rem')};
`;

export const DesktopHeaderContainer = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem 0.5rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;

  @media (min-width: 900px) {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

export const DesktopNavigation = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  flex-shrink: 1;
  overflow: hidden;
  font-weight: 700;
  grid-column: 2;
  min-width: 0;

  @media (min-width: 900px) {
    gap: 0.5rem;
  }

  @media (min-width: 1100px) {
    gap: 1rem;
  }
`;

export const DesktopNavigationLink = styled.div`
  display: inline-block;
  padding: 0.25rem 0.35rem;
  border-radius: 0.375rem;
  font-family: serif;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.025em;
  text-transform: uppercase;
  color: #ffffff;
  transition: background 200ms;

  &:hover {
    background: #c5a46d;
  }

  @media (min-width: 900px) {
    padding: 0.35rem 0.5rem;
    font-size: 1.05rem;
  }

  @media (min-width: 1100px) {
    padding: 0.5rem 1rem;
    font-size: 1.25rem;
  }
`;

export const DesktopHeaderLogoLink = styled.div`
  flex-shrink: 0;
  margin: 0 0.5rem;
  cursor: pointer;

  @media (min-width: 1100px) {
    margin: 0 1rem;
  }
`;

export const DesktopHeaderBookingWrapper = styled.div`
  grid-column: 3;
  justify-self: end;
  flex-shrink: 0;

`;

export const DesktopHeaderBookingButton = styled.button`
  cursor: pointer;
  border-radius: 0.375rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: #ffffff;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));
  transition: all 200ms;

  &:hover {
    background: #eab308;
    color: #000000;
  }

  @media (min-width: 900px) {
    padding: 0.35rem 0.75rem;
    font-size: 0.875rem;
  }

  @media (min-width: 1100px) {
    padding: 0.5rem 1rem;
    font-size: 1rem;
  }
`;
