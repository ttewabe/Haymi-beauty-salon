import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  AppointmentRequestField,
  AppointmentRequestFormElement,
  AppointmentRequestFormContainer,
  AppointmentRequestFormTitle,
  AppointmentRequestGrid,
  AppointmentRequestInput,
  AppointmentRequestLabel,
  AppointmentRequestOption,
  AppointmentRequestSelect,
  AppointmentRequestSelectArrow,
  AppointmentRequestSelectWrapper,
  AppointmentStatusNotice,
  AppointmentSubmitButton,
  AppointmentRequestTextArea,
  AppointmentTimeSelect,
  AppointmentTimeInput,
  AppointmentTimeRow,
  AppointmentTimeSelectWrapper,
} from './AppointmentRequestForm.style';

emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY!);

const AppointmentRequestForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', emailAddress: '', phoneNumber: '', services: '', preferredDate: '', preferredTimeHH: '', preferredTimeMM: '', preferredTimeAMPM: 'AM', otherDetails: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID!, import.meta.env.VITE_EMAILJS_TEMPLATE_ID!, {
        from_name: formData.name,
        from_email: formData.emailAddress,
        phone_number: formData.phoneNumber,
        service: formData.services,
        preferred_date: formData.preferredDate,
        preferred_time: `${formData.preferredTimeHH}:${formData.preferredTimeMM} ${formData.preferredTimeAMPM}`,
        other_details: formData.otherDetails || 'Not provided',
        to_email: 'owner@youremail.com',
      });
      setSubmitStatus('success');
      setFormData({ name: '', emailAddress: '', phoneNumber: '', services: '', preferredDate: '', preferredTimeHH: '', preferredTimeMM: '', preferredTimeAMPM: 'AM', otherDetails: '' });
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };
  const isValid = Object.entries(formData).slice(0, 7).every(([, value]) => value.trim() !== '');

  return (
    <AppointmentRequestFormContainer>
      {submitStatus === 'success' && <AppointmentStatusNotice $type="success">Thank you! Your appointment request has been sent successfully.</AppointmentStatusNotice>}
      {submitStatus === 'error' && <AppointmentStatusNotice $type="error">Sorry, there was an error sending your message. Please try again.</AppointmentStatusNotice>}
      <AppointmentRequestFormTitle>CONTACT US</AppointmentRequestFormTitle>
      <AppointmentRequestFormElement onSubmit={handleSubmit}>
        <AppointmentRequestField><AppointmentRequestLabel $isSrOnly htmlFor="name">Name</AppointmentRequestLabel><AppointmentRequestInput id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Name" required /></AppointmentRequestField>
        <AppointmentRequestGrid>
          <AppointmentRequestField><AppointmentRequestLabel $isSrOnly htmlFor="emailAddress">Email Address</AppointmentRequestLabel><AppointmentRequestInput type="email" id="emailAddress" name="emailAddress" value={formData.emailAddress} onChange={handleChange} placeholder="Email Address" required /></AppointmentRequestField>
          <AppointmentRequestField><AppointmentRequestLabel $isSrOnly htmlFor="phoneNumber">Phone Number</AppointmentRequestLabel><AppointmentRequestInput type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Phone Number" required /></AppointmentRequestField>
        </AppointmentRequestGrid>
        <AppointmentRequestField><AppointmentRequestLabel $isSrOnly htmlFor="services">Services You'd Like To Book</AppointmentRequestLabel><AppointmentRequestSelectWrapper><AppointmentRequestSelect id="services" name="services" value={formData.services} onChange={handleChange} required><AppointmentRequestOption value="" disabled>Services You'd Like To Book</AppointmentRequestOption><AppointmentRequestOption value="service1">Hair Braids, Wedding and Part</AppointmentRequestOption><AppointmentRequestOption value="service2">Hair Styles</AppointmentRequestOption><AppointmentRequestOption value="service3">Hair Coloring</AppointmentRequestOption><AppointmentRequestOption value="service4">Hair Cut and Trims</AppointmentRequestOption></AppointmentRequestSelect><AppointmentRequestSelectArrow>⌄</AppointmentRequestSelectArrow></AppointmentRequestSelectWrapper></AppointmentRequestField>
        <AppointmentRequestGrid>
          <AppointmentRequestField><AppointmentRequestLabel $isSrOnly={false} htmlFor="preferredDate">Preferred Appointment Date</AppointmentRequestLabel><AppointmentRequestInput type="date" id="preferredDate" name="preferredDate" value={formData.preferredDate} onChange={handleChange} required /></AppointmentRequestField>
          <AppointmentRequestField><AppointmentRequestLabel $isSrOnly={false} htmlFor="preferredTimeHH">Preferred Appointment Time</AppointmentRequestLabel><AppointmentTimeRow><AppointmentTimeInput type="number" id="preferredTimeHH" name="preferredTimeHH" value={formData.preferredTimeHH} onChange={handleChange} placeholder="HH" min="1" max="12" required /><AppointmentTimeInput type="number" name="preferredTimeMM" value={formData.preferredTimeMM} onChange={handleChange} placeholder="MM" min="0" max="59" required /><AppointmentTimeSelectWrapper><AppointmentTimeSelect name="preferredTimeAMPM" value={formData.preferredTimeAMPM} onChange={handleChange}><AppointmentRequestOption value="AM">AM</AppointmentRequestOption><AppointmentRequestOption value="PM">PM</AppointmentRequestOption></AppointmentTimeSelect></AppointmentTimeSelectWrapper></AppointmentTimeRow></AppointmentRequestField>
        </AppointmentRequestGrid>
        <AppointmentRequestField><AppointmentRequestLabel $isSrOnly htmlFor="otherDetails">Other Important Details For Us To Know</AppointmentRequestLabel><AppointmentRequestTextArea id="otherDetails" name="otherDetails" value={formData.otherDetails} onChange={handleChange} rows={4} placeholder="Other Important Details For Us To Know (Optional)" /></AppointmentRequestField>
        <AppointmentSubmitButton type="submit" disabled={!isValid || isSubmitting} $isValid={isValid && !isSubmitting}>{isSubmitting ? 'Sending...' : 'Submit'}</AppointmentSubmitButton>
      </AppointmentRequestFormElement>
    </AppointmentRequestFormContainer>
  );
};

export default AppointmentRequestForm;
