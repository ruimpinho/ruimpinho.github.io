import React, { FC, FormEvent, useState } from 'react';
import { ContactCard } from '../styles/components';
import { Icon, icons } from './Icon';

// Address of the Google Apps Script that delivers the message and sends the automatic reply. It is public by design:
// the script only writes to Rui, with daily limits. If it is empty, the form opens the visitor's own email app.
const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxO3BBOXUk1rqejWswHuKH4ulKS1MaPxlLVnG7FBW8A0EahbdgOx6ACFWIrdSnsKZmO6g/exec';

type Status = 'idle' | 'sending' | 'sent' | 'opened' | 'failed';

// What each field must look like. An empty message means the value is fine; required fields are checked by the browser.
const link = /https?:|www\.|[<>{}[\]\\]/i;
const repeated = /(.)\1{3,}/i;
const checks: Record<string, (value: string) => string> = {
  name: (value) => {
    const valid = /^\p{L}[\p{L}\p{M}.'’ -]*$/u.test(value) && (value.match(/\p{L}/gu) || []).length >= 2;
    const latin = value.normalize('NFD').replace(/[^a-z]/gi, '');
    const noVowels = latin.length > 3 && !/[aeiouy]/i.test(latin);
    return value && (!valid || noVowels || /(.)\1{2,}/i.test(value)) ? 'Please enter your name, using letters only.' : '';
  },
  email: (value) => {
    const [local = '', domain = '', ...rest] = value.split('@');
    const valid = !rest.length && local.length <= 64
      && /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i.test(local)
      && /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i.test(domain);
    return value && !valid ? 'Please enter a complete email address, like name@company.com.' : '';
  },
  company: (value) => (value && (!/\p{L}/u.test(value) || value.length < 2 || link.test(value) || repeated.test(value)) ? 'Please enter the name of your company, or leave this empty.' : ''),
};
checks.whatsapp = (value) => (value && (!/^\+[\d\s().-]+$/.test(value) || !/^\d{8,15}$/.test(value.replace(/\D/g, ''))) ? 'Please enter the number with its country code, like +44 7700 900123.' : '');
const check = (input: HTMLInputElement) => input.setCustomValidity(checks[input.name]?.(input.value.trim()) || '');

const ContactForm: FC<{ email: string }> = ({ email }) => {
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;
    const field = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
    event.preventDefault();

    // Sent inside the message as a link that opens the chat, so the script needs no change. It goes only to Rui's inbox.
    // wa.me takes digits only, without the national zero that some people write as +44 (0)7700.
    const whatsapp = field('whatsapp').replace(/\(0\)|\D/g, '');
    const text = whatsapp ? `${field('message')}\n\nPlease reply on WhatsApp (+${whatsapp}):\nhttps://wa.me/${whatsapp}` : field('message');

    if (ENDPOINT) {
      setStatus('sending');
      try {
        // Plain text avoids a preflight request, which Apps Script does not answer.
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), message: text }),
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
    const body = `${text}\n\n${field('name')}${company}\n${field('email')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('opened');
  };

  return (
    <ContactCard onSubmit={submit} onInput={(event) => check(event.target as HTMLInputElement)}>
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
        <span>WhatsApp <small>(optional) Prefer to chat? Leave your number and I will write to you there.</small></span>
        <input name="whatsapp" type="tel" autoComplete="tel" maxLength={30} placeholder="+44 7700 900123" />
      </label>
      <label className="wide">
        Message
        <textarea name="message" rows={5} maxLength={3900} required defaultValue={'Hi Rui,\n\nI\'d like to get in touch to discuss an opportunity.'} />
      </label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="wide send">
        <button type="submit" className={status === 'sending' ? 'leaving' : ''} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending' : 'Send message'}<Icon path={icons.send} />
        </button>
        <p role="status">
          {status === 'sent' && 'Thank you. Your message was sent, and I will reply as soon as possible.'}
          {status === 'opened' && 'Your email app should now be open, with the message ready to send.'}
          {status === 'failed' && <>The message was not sent. Please write to <a href={`mailto:${email}`}>{email}</a>.</>}
        </p>
      </div>
    </ContactCard>
  );
};

export default ContactForm;
