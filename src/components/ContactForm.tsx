import React, { FC, FormEvent, useState } from 'react';
import { ContactCard } from '../styles/components';

// The form service sends the message and an automatic reply. It needs one confirmation from the inbox
// before it works, so until this is true the form opens the visitor's own email app instead.
const SERVICE_READY = false;
const REPLY = 'Hi,\n\nThank you for visiting my website and for your message. I have received it and will reply as soon as possible.\n\nRui Pinho';

const ContactForm: FC<{ email: string }> = ({ email }) => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'opened' | 'failed'>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data._honey) return;
    const subject = `${data.topic}, from ${data.name}`;

    if (!SERVICE_READY) {
      const company = data.company ? `, ${data.company}` : '';
      const body = `${data.message}\n\n${data.name}${company}\n${data.email}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('opened');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: subject, _template: 'table', _autoresponse: REPLY }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <ContactCard onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label><span>Company <small>(optional)</small></span><input name="company" autoComplete="organization" /></label>
      <label>
        Subject
        <select name="topic" defaultValue="Job opportunity">
          {['Job opportunity', 'Contract or B2B project', 'Collaboration', 'Something else'].map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label className="wide">
        Message
        <textarea name="message" rows={5} required defaultValue={'Hi Rui,\n\nI\'d like to get in touch to discuss an opportunity.'} />
      </label>
      <input className="trap" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide send">
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</button>
        <p role="status">
          {status === 'sent' && 'Thank you. Your message was sent, and a confirmation is on its way to your inbox.'}
          {status === 'opened' && 'Your email app should now be open, with the message ready to send.'}
          {status === 'failed' && <>The message was not sent. Please write to <a href={`mailto:${email}`}>{email}</a>.</>}
          {(status === 'idle' || status === 'sending') && <>{!SERVICE_READY && 'Opens your email app with the message ready. '}Or write to <a href={`mailto:${email}`}>{email}</a>.</>}
        </p>
      </div>
    </ContactCard>
  );
};

export default ContactForm;
