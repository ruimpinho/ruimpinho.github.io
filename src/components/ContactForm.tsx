import React, { FC, FormEvent, useState } from 'react';
import { ContactCard } from '../styles/components';

// Address of the Google Apps Script that delivers the message and sends the automatic reply. It is public by design:
// the script only writes to Rui, with daily limits. If it is empty, the form opens the visitor's own email app.
const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxO3BBOXUk1rqejWswHuKH4ulKS1MaPxlLVnG7FBW8A0EahbdgOx6ACFWIrdSnsKZmO6g/exec';

type Status = 'idle' | 'sending' | 'sent' | 'opened' | 'failed';

const ContactForm: FC<{ email: string }> = ({ email }) => {
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
    event.preventDefault();

    if (ENDPOINT) {
      setStatus('sending');
      try {
        // Plain text avoids a preflight request, which Apps Script does not answer.
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        if (!(await response.json()).ok) throw new Error('Not accepted');
        form.reset();
        setStatus('sent');
      } catch {
        setStatus('failed');
      }
      return;
    }

    const subject = `${field('topic')}, from ${field('name')}`;
    const company = field('company') && `, ${field('company')}`;
    const body = `${field('message')}\n\n${field('name')}${company}\n${field('email')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('opened');
  };

  return (
    <ContactCard onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" maxLength={200} required /></label>
      <label><span>Company <small>(optional)</small></span><input name="company" autoComplete="organization" maxLength={100} /></label>
      <label>
        Subject
        <select name="topic" defaultValue="Job opportunity">
          {['Job opportunity', 'Contract or B2B project', 'Collaboration', 'Something else'].map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label className="wide">
        Message
        <textarea name="message" rows={5} maxLength={4000} required defaultValue={'Hi Rui,\n\nI\'d like to get in touch to discuss an opportunity.'} />
      </label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide send">
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send message'}</button>
        <p role="status">
          {status === 'sent' && 'Thank you. Your message was sent, and I will reply as soon as possible.'}
          {status === 'opened' && 'Your email app should now be open, with the message ready to send.'}
          {status === 'failed' && <>The message was not sent. Please write to <a href={`mailto:${email}`}>{email}</a>.</>}
          {(status === 'idle' || status === 'sending') && (
            <>{ENDPOINT ? 'Your details are only used to reply to you. ' : 'Opens your email app with the message ready. '}Or write to <a href={`mailto:${email}`}>{email}</a>.</>
          )}
        </p>
      </div>
    </ContactCard>
  );
};

export default ContactForm;
