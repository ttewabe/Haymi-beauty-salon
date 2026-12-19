import React from 'react';
import AppointmentRequestForm from '../../components/AppointmentRequestForm';
import Images from '../../shared/assets';
import { ContactPageFormWrapper, ContactPageInner, ContactPageOverlay, ContactPageSection } from './ContactPage.style';

const ContactPage: React.FC = () => (
  <ContactPageSection style={{ backgroundImage: `url(${Images.welcome})` }}>
    <ContactPageOverlay />
    <ContactPageInner>
      <ContactPageFormWrapper><AppointmentRequestForm /></ContactPageFormWrapper>
    </ContactPageInner>
  </ContactPageSection>
);

export default ContactPage;
