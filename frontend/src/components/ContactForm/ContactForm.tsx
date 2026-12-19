import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Field,
  Form,
  FormShell,
  FormTitle,
  Grid,
  Input,
  Label,
  Option,
  Select,
  SelectArrow,
  SelectWrap,
  Status,
  SubmitButton,
  TextArea,
  TimeSelect,
  TimeInput,
  TimeRow,
  TimeSelectWrap,
} from './ContactForm.style';

emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY!);

const ContactForm: React.FC = () => {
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
    <FormShell>
      {submitStatus === 'success' && <Status $type="success">Thank you! Your appointment request has been sent successfully.</Status>}
      {submitStatus === 'error' && <Status $type="error">Sorry, there was an error sending your message. Please try again.</Status>}
      <FormTitle>CONTACT US</FormTitle>
      <Form onSubmit={handleSubmit}>
        <Field><Label $isSrOnly htmlFor="name">Name</Label><Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Name" required /></Field>
        <Grid>
          <Field><Label $isSrOnly htmlFor="emailAddress">Email Address</Label><Input type="email" id="emailAddress" name="emailAddress" value={formData.emailAddress} onChange={handleChange} placeholder="Email Address" required /></Field>
          <Field><Label $isSrOnly htmlFor="phoneNumber">Phone Number</Label><Input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Phone Number" required /></Field>
        </Grid>
        <Field><Label $isSrOnly htmlFor="services">Services You'd Like To Book</Label><SelectWrap><Select id="services" name="services" value={formData.services} onChange={handleChange} required><Option value="" disabled>Services You'd Like To Book</Option><Option value="service1">Hair Braids, Wedding and Part</Option><Option value="service2">Hair Styles</Option><Option value="service3">Hair Coloring</Option><Option value="service4">Hair Cut and Trims</Option></Select><SelectArrow>⌄</SelectArrow></SelectWrap></Field>
        <Grid>
          <Field><Label $isSrOnly={false} htmlFor="preferredDate">Preferred Appointment Date</Label><Input type="date" id="preferredDate" name="preferredDate" value={formData.preferredDate} onChange={handleChange} required /></Field>
          <Field><Label $isSrOnly={false} htmlFor="preferredTimeHH">Preferred Appointment Time</Label><TimeRow><TimeInput type="number" id="preferredTimeHH" name="preferredTimeHH" value={formData.preferredTimeHH} onChange={handleChange} placeholder="HH" min="1" max="12" required /><TimeInput type="number" name="preferredTimeMM" value={formData.preferredTimeMM} onChange={handleChange} placeholder="MM" min="0" max="59" required /><TimeSelectWrap><TimeSelect name="preferredTimeAMPM" value={formData.preferredTimeAMPM} onChange={handleChange}><Option value="AM">AM</Option><Option value="PM">PM</Option></TimeSelect></TimeSelectWrap></TimeRow></Field>
        </Grid>
        <Field><Label $isSrOnly htmlFor="otherDetails">Other Important Details For Us To Know</Label><TextArea id="otherDetails" name="otherDetails" value={formData.otherDetails} onChange={handleChange} rows={4} placeholder="Other Important Details For Us To Know (Optional)" /></Field>
        <SubmitButton type="submit" disabled={!isValid || isSubmitting} $isValid={isValid && !isSubmitting}>{isSubmitting ? 'Sending...' : 'Submit'}</SubmitButton>
      </Form>
    </FormShell>
  );
};

export default ContactForm;
