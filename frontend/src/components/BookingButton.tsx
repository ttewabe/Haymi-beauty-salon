import styled from 'styled-components';

const BookingButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  border-radius: 9999px;
  padding: 0.625rem 1.25rem;
  background: linear-gradient(90deg, #007bff, #00d48a);
  color: #ffffff;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 1rem;
  font-weight: 800;
  line-height: normal;
  white-space: nowrap;
  cursor: pointer;
  transition: filter 180ms ease, box-shadow 180ms ease, transform 180ms ease;

  &:hover {
    filter: brightness(1.1);
    box-shadow: 0 0 18px rgba(0, 174, 193, 0.35);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #007bff;
    outline-offset: 3px;
  }
`;

export default BookingButton;
