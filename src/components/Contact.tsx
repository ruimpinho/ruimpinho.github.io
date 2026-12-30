import React, { FC, useEffect, useState } from 'react';
import { PageContainer, ContactIntro, ContactButtons, ContactDetails } from '../styles/components';
import { Icon, icons } from './Icon';
import Globe from './Globe';
import ContactForm from './ContactForm';
import { languages } from '../content';

const EMAIL = 'rmapinho@gmail.com';

const minutesIn = (date: Date, timeZone?: string) => {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone, day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return { day: get('day'), minutes: get('hour') * 60 + get('minute') };
};

// How far the visitor is from Portugal, in words.
const difference = (date: Date) => {
  const here = minutesIn(date);
  const there = minutesIn(date, 'Europe/Lisbon');
  let gap = there.minutes - here.minutes;
  if (there.day !== here.day) gap += (there.day - here.day === 1 || there.day - here.day < -1) ? 1440 : -1440;
  if (!gap) return 'the same time as yours';
  const hours = Math.floor(Math.abs(gap) / 60);
  const rest = Math.abs(gap) % 60;
  const size = [hours && `${hours} ${hours === 1 ? 'hour' : 'hours'}`, rest && `${rest} minutes`].filter(Boolean).join(' and ');
  return `${size} ${gap > 0 ? 'ahead of' : 'behind'} you`;
};

const LocalTime: FC = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  if (typeof document === 'undefined') return null; // the built pages carry no clock
  return <>{now.toLocaleTimeString('en-GB', { timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit' })}, {difference(now)}.</>;
};

const Contact: FC = () => {
  return (
    <PageContainer>
      <ContactIntro>
        <h1>Let's connect</h1>
        <p>For opportunities or questions, get in touch. I read every message myself. I have worked with robots, but not for this.</p>
      </ContactIntro>

      <ContactForm email={EMAIL} />

      <ContactButtons>
        <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer"><Icon path={icons.linkedin} />LinkedIn</a>
        <a className="dark" href="https://github.com/ruimpinho/" target="_blank" rel="noopener noreferrer"><Icon path={icons.github} />GitHub</a>
        <a className="outline" href="/Rui-Pinho-CV.pdf" download>Download CV</a>
      </ContactButtons>

      <ContactDetails>
        <div className="place">
          <dt>Location</dt>
          <dd>
            <a href="https://www.google.com/maps/search/?api=1&query=Vale+de+Cambra%2C+Aveiro%2C+Portugal" target="_blank" rel="noopener noreferrer">
              Vale de Cambra, Aveiro, Portugal
            </a>
          </dd>
          <dt>Local time</dt>
          <dd><LocalTime /></dd>
          <dt>Time zone</dt>
          <dd>Western European Time (Lisbon, London), with flexible hours to overlap with the US East Coast, Eastern Europe and other time zones. <Globe /></dd>
        </div>
        <div>
          <dt>Remote work</dt>
          <dd>
            <ul>
              <li>Leading international, distributed teams remotely since 2019.</li>
              <li>Open to full-time roles and B2B contracts with companies worldwide.</li>
            </ul>
          </dd>
        </div>
        <div>
          <dt>Languages</dt>
          <dd><ul>{languages.map(([name, , note]) => <li key={name}>{name}: {note}</li>)}</ul></dd>
        </div>
      </ContactDetails>
    </PageContainer>
  );
};

export default Contact;
