import styled from 'styled-components';

export const SalonServiceMenuSection = styled.section`
  position: relative;
  padding: 5rem 0;
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
  z-index: 50;
  overflow-x: hidden;
`;

export const SalonServiceMenuOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
`;

export const SalonServiceMenuInner = styled.div`
  position: relative;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 6rem auto 0;
  padding-bottom: 6rem;
  gap: 4rem;
`;

export const SalonServiceMenuPanelWrapper = styled.div`
  width: 90%;

  @media (min-width: 768px) {
    width: 80%;
  }
`;

export const SalonServiceMenuPanel = styled.div`
  margin: 0 auto;
  padding: 3rem;
  background: rgba(17, 24, 39, 0.9);
  color: #ffffff;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));
`;

export const SalonServiceMenuTitle = styled.h2`
  margin-bottom: 1rem;
  text-align: center;
  font-size: 2.25rem;
  font-weight: 700;
  text-transform: uppercase;
`;

export const SalonServiceMenuDecoration = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 1rem;
  color: #eab308;
  font-size: 1.875rem;
`;

export const SalonServiceMenuTilde = styled.span`
  margin-right: 0.5rem;
`;

export const SalonServiceMenuStar = styled.span`
  font-size: 1.25rem;
`;

export const SalonServiceMenuIntroduction = styled.div`
  margin-bottom: 2rem;
  color: #d1d5db;
`;

export const SalonServiceMenuSubtitle = styled.h3`
  margin-bottom: 1.5rem;
  text-align: center;
  font-size: 1.875rem;
  font-weight: 600;
  color: #f97316;
`;

export const SalonServiceMenuDescription = styled.p`
  text-align: center;
  font-size: 1.125rem;
  line-height: 1.75;
`;

export const SalonServiceMenuList = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const SalonServiceMenuCategory = styled.div`
  padding-bottom: 1.5rem;
`;

export const SalonServiceMenuCategoryTitle = styled.h3`
  margin-bottom: 1rem;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.025em;
  text-transform: uppercase;
`;

export const SalonServiceMenuServiceList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  color: #d1d5db;
`;

export const SalonServiceMenuServiceRow = styled.li`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.25rem 0;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
  }

  @media (max-width: 767px) {
    margin-bottom: 1rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #6b7280;
  }
`;

export const SalonServiceMenuServiceName = styled.span`
  margin-right: 2rem;
  font-size: 1.125rem;
  text-align: left;
  flex: 1;
`;

export const SalonServiceMenuDottedLine = styled.span`
  display: none;
  flex: 1;
  border-bottom: 1px dotted #9ca3af;

  @media (min-width: 768px) {
    display: block;
  }
`;

export const SalonServiceMenuServicePrice = styled.span`
  min-width: 100px;
  font-weight: 600;
  color: #fb923c;

  @media (min-width: 768px) {
    text-align: right;
  }
`;

export const SalonServiceMenuButtonWrapper = styled.div`
  display: flex;
  width: 100%;
  justify-content: center;
`;

export const SalonServiceMenuBookingButton = styled.button`
  margin-top: 2rem;
  cursor: pointer;
  border: 1px solid #000000;
  border-radius: 0.125rem;
  background: #d97706;
  padding: 0.75rem 1.5rem;
  font-size: 2.25rem;
  font-weight: 700;
  color: #ffffff;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));

  &:hover {
    background: #ffffff;
    color: #000000;
  }
`;
