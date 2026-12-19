import styled from 'styled-components';

interface ValidProps {
  $isValid: boolean;
}

export const AppointmentRequestFormContainer = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 3rem;
  background: rgba(23, 23, 23, 0.9);
  font-weight: 700;
  color: #ffffff;
  filter: drop-shadow(0 4px 10px rgba(255, 215, 0, 0.6));
`;

export const AppointmentStatusNotice = styled.div<{ $type: 'success' | 'error' }>`
  margin-bottom: 1.5rem;
  padding: 1rem;
  border: 1px solid ${({ $type }) => ($type === 'success' ? '#22c55e' : '#ef4444')};
  border-radius: 0.25rem;
  background: ${({ $type }) => ($type === 'success' ? 'rgba(20,83,45,.5)' : 'rgba(127,29,29,.5)')};
  color: ${({ $type }) => ($type === 'success' ? '#86efac' : '#fca5a5')};
`;

export const AppointmentRequestFormTitle = styled.h1`
  margin-bottom: 2rem;
  text-align: center;
  font-size: 2.25rem;
  font-weight: 700;
`;

export const AppointmentRequestFormElement = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const AppointmentRequestGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const AppointmentRequestField = styled.div``;

export const AppointmentRequestLabel = styled.label<{ $isSrOnly: boolean }>`
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  color: #9ca3af;

  ${({ $isSrOnly }) =>
    $isSrOnly &&
    `
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    `}
`;

export const AppointmentRequestInput = styled.input`
  display: block;
  width: 100%;
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  border: 4px solid #4b5563;
  background: transparent;
  color: #ffffff;

  &:focus {
    outline: none;
    border-color: #eab308;
  }

  &::placeholder {
    color: #9ca3af;
  }

  &::-webkit-calendar-picker-indicator {
    background: #ffffff;
    filter: invert(1);
    border-radius: 0.125rem;
  }
`;

export const AppointmentRequestSelect = styled.select`
  display: block;
  width: 100%;
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  border: 4px solid #4b5563;
  appearance: none;
  background: transparent;
  color: #9ca3af;

  &:focus {
    outline: none;
    border-color: #eab308;
  }
`;

export const AppointmentTimeSelect = styled(AppointmentRequestSelect)`
  padding-right: 2rem;
`;

export const AppointmentRequestOption = styled.option`
  background: #000000;
  color: #ffffff;
`;

export const AppointmentRequestSelectWrapper = styled.div`
  position: relative;
`;

export const AppointmentRequestSelectArrow = styled.div`
  position: absolute;
  inset-block: 0;
  right: 0;
  display: flex;
  align-items: center;
  padding: 0 0.5rem;
  pointer-events: none;
  color: #9ca3af;
`;

export const AppointmentTimeRow = styled.div`
  display: flex;
  margin-top: 0.25rem;
  gap: 0.5rem;
`;

export const AppointmentTimeInput = styled(AppointmentRequestInput)`
  width: 33.333%;
`;

export const AppointmentTimeSelectWrapper = styled(AppointmentRequestSelectWrapper)`
  width: 33.333%;
`;

export const AppointmentRequestTextArea = styled.textarea`
  display: block;
  width: 100%;
  margin-top: 0.75rem;
  padding: 0.75rem 1rem;
  border: 4px solid #4b5563;
  background: transparent;
  color: #ffffff;

  &:focus {
    outline: none;
    border-color: #eab308;
  }
`;

export const AppointmentSubmitButton = styled.button<ValidProps>`
  width: 100%;
  margin-top: 1rem;
  padding: 0.75rem 2rem;
  cursor: ${({ $isValid }) => ($isValid ? 'pointer' : 'not-allowed')};
  background: ${({ $isValid }) => ($isValid ? '#e0b973' : '#4b5563')};
  color: ${({ $isValid }) => ($isValid ? '#000000' : '#9ca3af')};
  font-weight: 600;
  transition: background 150ms;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px #1a1a1a, 0 0 0 4px #eab308;
  }

  &:hover {
    background: ${({ $isValid }) => ($isValid ? '#ffffff' : '#4b5563')};
    color: ${({ $isValid }) => ($isValid ? '#000000' : '#9ca3af')};
  }

  @media (min-width: 768px) {
    width: auto;
  }
`;
