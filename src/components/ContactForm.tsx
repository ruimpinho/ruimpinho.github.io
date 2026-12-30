import React, { FC, FormEvent, useState } from 'react';
import { ContactCard } from '../styles/components';

// FormSubmit delivers the message and sends the automatic reply. It uses no key or password, only the public
// address below, and checks that the sender is a person. Turn it on after confirming the address in the inbox;
// until then the form opens the visitor's own email app, and ?formtest tries the service without showing it to anyone.
const SERVICE_READY = false;
const REPLY = 'Thank you for visiting my website and for your message. I have received it and will reply as soon as possible. Rui Pinho';

const params = new URLSearchParams(window.location.search);
const viaService = SERVICE_READY || params.has('formtest');

const ContactForm: FC<{ email: string }> = ({ email }) => {
  const [opened, setOpened] = useState(false);
  const sent = params.has('sent');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
    const subject = `${field('topic')}, from ${field('name')}`;

    if (viaService) {
      (form.elements.namedItem('_subject') as HTMLInputElement).value = subject;
      return;
    }

    event.preventDefault();
    const company = field('company') && `, ${field('company')}`;
    const body = `${field('message')}\n\n${field('name')}${company}\n${field('email')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <ContactCard onSubmit={submit} action={viaService ? `https://formsubmit.co/${email}` : undefined} method="POST">
      {sent && <p className="wide done" role="status">Thank you. Your message was sent, and a confirmation is on its way to your inbox.</p>}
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
      {viaService && (
        <>
          <input type="hidden" name="_subject" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_autoresponse" value={REPLY} />
          <input type="hidden" name="_next" value={`${window.location.origin}/?sent#/contact`} />
          <input className="trap" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </>
      )}
      <div className="wide send">
        <button type="submit">Send message</button>
        <p role="status">
          {opened ? 'Your email app should now be open, with the message ready to send.' : (
            <>{viaService ? 'Sent through FormSubmit, after a quick check against spam. ' : 'Opens your email app with the message ready. '}Or write to <a href={`mailto:${email}`}>{email}</a>.</>
          )}
        </p>
      </div>
    </ContactCard>
  );
};

export default ContactForm;
