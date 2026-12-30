import React, { FC, useState } from 'react';
import { PageContainer, ContactIntro, ContactButtons, ContactDetails } from '../styles/components';

const EMAIL = 'rmapinho@gmail.com';

const Icon: FC<{ path: string }> = ({ path }) => (
  <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
);

// Paths from Bootstrap Icons (MIT).
const icons = {
  email: 'M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z',
  linkedin: 'M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z',
  github: 'M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8',
};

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
        <a href={`mailto:${EMAIL}`}><Icon path={icons.email} />Email</a>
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
