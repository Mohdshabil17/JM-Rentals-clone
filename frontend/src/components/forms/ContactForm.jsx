import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../common/Button';
import { submitContactForm } from '../../services/contactService';
import './ContactForm.css';

export default function ContactForm({ isQuoteRequest = false }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(values) {
    setSubmitting(true);
    setStatus(null);
    try {
      await submitContactForm({ ...values, is_quote_request: isQuoteRequest });
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="contact-form__row">
        <label>
          Name
          <input {...register('name', { required: 'Name is required' })} type="text" />
          {errors.name && <span className="contact-form__error">{errors.name.message}</span>}
        </label>
        <label>
          Email
          <input {...register('email', { required: 'Email is required' })} type="email" />
          {errors.email && <span className="contact-form__error">{errors.email.message}</span>}
        </label>
      </div>
      <div className="contact-form__row">
        <label>
          Phone
          <input {...register('phone')} type="tel" />
        </label>
        <label>
          Company
          <input {...register('company')} type="text" />
        </label>
      </div>
      <label>
        Subject
        <input {...register('subject')} type="text" />
      </label>
      <label>
        Message
        <textarea {...register('message', { required: 'Message is required' })} rows={5} />
        {errors.message && <span className="contact-form__error">{errors.message.message}</span>}
      </label>

      <Button type="submit" variant="primary" icon={false}>
        {submitting ? 'Sending…' : isQuoteRequest ? 'Request Quote' : 'Send Message'}
      </Button>

      {status === 'success' && <p className="contact-form__status contact-form__status--ok">Thanks — we'll be in touch shortly.</p>}
      {status === 'error' && <p className="contact-form__status contact-form__status--err">Something went wrong. Please try again.</p>}
    </form>
  );
}
