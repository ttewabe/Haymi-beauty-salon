import styled from 'styled-components';
import { FaFacebookF, FaInstagram, FaTelegram, FaTiktok } from 'react-icons/fa';

export const SalonFooterContainer = styled.footer`
  width: 100%;
  background: #000000;
  color: #ffffff;
`;

export const SalonFooterTop = styled.div`
  padding: 2rem 0;
  border-bottom: 1px solid #374151;
`;

export const SalonFooterContent = styled.div`
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  gap: 2rem;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

export const SalonFooterBrand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const SalonFooterLogo = styled.img`
  height: 2.5rem;
  width: auto;
  margin-bottom: 1rem;
  opacity: 0.8;

  @media (min-width: 768px) {
    height: 3rem;
  }
`;

export const SalonFooterSocialLinks = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
`;

export const SalonFooterSocialLink = styled.a`
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  transition: background 150ms;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
  }
`;

export const SalonFooterFacebookIcon = styled(FaFacebookF)`
  &:hover {
    color: #3b82f6;
  }
`;

export const SalonFooterInstagramIcon = styled(FaInstagram)`
  &:hover { color: #ef4444; }
`;

export const SalonFooterTelegramIcon = styled(FaTelegram)`
  &:hover { color: #3b82f6; }
`;

export const SalonFooterTikTokIcon = styled(FaTiktok)`
  &:hover { color: #000000; }
`;

export const SalonFooterContactDetails = styled.div`
  text-align: center;

  @media (min-width: 768px) {
    text-align: left;
  }
`;

export const SalonFooterContactTitle = styled.h2`
  margin-bottom: 0.75rem;
  font-size: 1.25rem;
  font-weight: 700;
  color: #fbbf24;
`;

export const SalonFooterContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: #9ca3af;
`;

export const SalonFooterCopyright = styled.p`
  padding: 1rem 0;
  text-align: center;
  font-size: 0.75rem;
  color: #9ca3af;
`;
