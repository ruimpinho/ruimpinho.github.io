import React, { FC, FormEvent, useState } from 'react';
import { ContactCard } from '../styles/components';

// The site has no server, so the form opens the visitor's own email app with the message ready to send.
const ContactForm: FC<{ email: string }> = ({ email }) => {
  const [opened, setOpened] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
    const subject = `${field('topic')}, from ${field('name')}`;

    event.preventDefault();
    const company = field('company') && `, ${field('company')}`;
    const body = `${field('message')}\n\n${field('name')}${company}\n${field('email')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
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
      <div className="wide send">
        <button type="submit">Send message</button>
        <p role="status">
          {opened ? 'Your email app should now be open, with the message ready to send.' : (
            <>Opens your email app with the message ready. Or write to <a href={`mailto:${email}`}>{email}</a>.</>
          )}
        </p>
      </div>
    </ContactCard>
  );
};

export default ContactForm;
