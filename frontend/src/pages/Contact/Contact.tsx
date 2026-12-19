import React from 'react';
import ContactForm from '../../components/ContactForm';
import Images from '../../shared/assets';
import { ContactFormWrap, ContactInner, ContactOverlay, ContactSection } from './Contact.style';

const Contact: React.FC = () => (
  <ContactSection style={{ backgroundImage: `url(${Images.welcome})` }}>
    <ContactOverlay />
    <ContactInner>
      <ContactFormWrap><ContactForm /></ContactFormWrap>
    </ContactInner>
  </ContactSection>
);

export default Contact;
