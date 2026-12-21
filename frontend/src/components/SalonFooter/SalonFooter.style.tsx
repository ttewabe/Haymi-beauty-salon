import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const SalonFooterContainer = styled.footer`
  color: #a8bbd1;
  font-family: Arial, Helvetica, sans-serif;
  background:
    radial-gradient(ellipse at top left, rgba(0, 67, 151, 0.13), transparent 35%),
    radial-gradient(ellipse at bottom right, rgba(0, 150, 117, 0.1), transparent 38%),
    #080d18;
`;

export const SalonFooterInner = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 4rem 2rem 2.5rem;

  @media (max-width: 767px) {
    padding: 3rem 1.5rem 2rem;
  }
`;

export const SalonFooterContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(150px, 1fr) minmax(0, 1fr);
  gap: 3rem;
  padding-bottom: 5rem;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    padding-bottom: 3rem;
  }
`;

export const SalonFooterBrandLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  color: #ffffff;
`;

export const SalonFooterMonogram = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 58px;
  height: 58px;
  border-radius: 1.1rem;
  background: linear-gradient(120deg, #007bff, #00d48a);
  box-shadow: 0 8px 24px rgba(0, 123, 255, 0.2);
  font-size: 1.1rem;
  font-weight: 800;
`;

export const SalonFooterBrandName = styled.span`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  font-size: 1.6rem;
  font-weight: 800;
  line-height: 1.1;
`;

export const SalonFooterBrandSubtitle = styled.span`
  color: #429bff;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.14em;
`;

export const SalonFooterDescription = styled.p`
  max-width: 22rem;
  margin: 2rem 0;
  font-size: 1rem;
  line-height: 1.7;
`;

export const SalonFooterSocialLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const socialHoverBackgrounds = {
  facebook: '#1877f2',
  instagram: 'linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)',
  telegram: '#229ed9',
  tiktok: '#000000',
} as const;

export const SalonFooterSocialLink = styled.a<{ $platform: keyof typeof socialHoverBackgrounds }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 0.9rem;
  background: rgba(255, 255, 255, 0.04);
  color: #a8bbd1;
  font-size: 1.1rem;
  transition: background 180ms ease, color 180ms ease, transform 180ms ease;

  &:hover,
  &:focus-visible {
    background: ${({ $platform }) => socialHoverBackgrounds[$platform]};
    box-shadow: ${({ $platform }) =>
      $platform === 'tiktok' ? '-3px 0 8px rgba(37, 244, 238, 0.5), 3px 0 8px rgba(254, 44, 85, 0.5)' : 'none'};
    color: #ffffff;
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid #429bff;
    outline-offset: 3px;
  }
`;

export const SalonFooterNavigation = styled.nav`
  justify-self: center;
  text-align: center;

  @media (max-width: 767px) {
    justify-self: start;
    text-align: left;
  }
`;

export const SalonFooterHeading = styled.h2`
  display: inline-flex;
  flex-direction: column;
  gap: 0.75rem;
  color: #ffffff;
  font-size: 1.25rem;
  font-weight: 800;

  &::after {
    width: 2.5rem;
    height: 4px;
    border-radius: 9999px;
    background: #348cff;
    content: '';
  }
`;

export const SalonFooterNavigationHeading = styled(SalonFooterHeading)`
  align-items: center;

  @media (max-width: 767px) {
    align-items: flex-start;
  }
`;

export const SalonFooterNavigationList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  margin-top: 2rem;
  font-size: 1rem;
  font-weight: 600;
`;

export const SalonFooterNavigationLink = styled(Link)`
  color: #a8bbd1;
  transition: color 180ms ease;

  &:hover {
    color: #ffffff;
  }

  &:focus-visible {
    outline: 2px solid #429bff;
    outline-offset: 4px;
  }
`;

export const SalonFooterContact = styled.div`
  justify-self: end;
  text-align: right;

  @media (max-width: 767px) {
    justify-self: start;
    text-align: left;
  }
`;

export const SalonFooterContactList = styled.address`
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  margin-top: 2rem;
  font-size: 1rem;
  font-style: normal;
  font-weight: 600;
`;

export const SalonFooterContactItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.9rem;
  overflow-wrap: anywhere;

  svg {
    flex-shrink: 0;
    color: #429bff;
    font-size: 1.2rem;
  }

  a:hover {
    color: #ffffff;
  }

  a:focus-visible {
    outline: 2px solid #429bff;
    outline-offset: 4px;
  }

  @media (max-width: 767px) {
    justify-content: flex-start;
  }
`;

export const SalonFooterBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
  padding-top: 2.5rem;
  font-size: 0.9rem;
  line-height: 1.5;

  strong {
    color: #ffffff;
  }

  @media (max-width: 767px) {
    align-items: flex-start;
    flex-direction: column;
    padding-top: 2rem;
  }
`;

export const SalonFooterTagline = styled.p`
  background: linear-gradient(90deg, #429bff, #00d48a);
  background-clip: text;
  color: transparent;
  font-weight: 700;
`;
