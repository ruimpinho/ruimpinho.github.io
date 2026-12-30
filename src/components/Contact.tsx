import React, { FC, useState } from 'react';
import { PageContainer, ContactIntro, ContactButtons, ContactDetails } from '../styles/components';
import { Icon, icons } from './Icon';

const EMAIL = 'rmapinho@gmail.com';

const Contact: FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageContainer>
      <ContactIntro>
        <h1>Let's connect</h1>
        <p>For opportunities or questions, get in touch.</p>
        <div className="email">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" onClick={copyEmail} aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
        </div>
      </ContactIntro>

      <ContactButtons>
        <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer"><Icon path={icons.linkedin} />LinkedIn</a>
        <a className="dark" href="https://github.com/ruimpinho/" target="_blank" rel="noopener noreferrer"><Icon path={icons.github} />GitHub</a>
        <a className="outline" href="/Rui-Pinho-CV.pdf" download>Download CV</a>
      </ContactButtons>

      <ContactDetails>
        <div>
          <dt>Location</dt>
          <dd>
            <a href="https://www.google.com/maps/search/?api=1&query=Vale+de+Cambra%2C+Aveiro%2C+Portugal" target="_blank" rel="noopener noreferrer">
              Vale de Cambra, Aveiro, Portugal
            </a>
          </dd>
        </div>
        <div>
          <dt>Time zone</dt>
          <dd>Western European Time (Lisbon, London), with flexible hours to overlap with the US East Coast.</dd>
        </div>
        <div>
          <dt>Remote work</dt>
          <dd>Leading international, distributed teams remotely since 2019.</dd>
        </div>
        <div>
          <dt>Languages</dt>
          <dd>Portuguese (native) and English (fluent). Basic Spanish and French.</dd>
        </div>
      </ContactDetails>
    </PageContainer>
  );
};

export default Contact;
