import React, { FC } from 'react';
import { PageContainer, ContactButtons } from '../styles/components';

const Contact: FC = () => {
  return (
    <PageContainer>
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <h1>Let's connect</h1>
        <p style={{ fontSize: '1.1rem', marginTop: '1rem' }}>
          Based in <a href="https://goo.gl/maps/LWAGQDsFuaKpWZyu6" target="_blank" rel="noopener noreferrer">Aveiro, Portugal</a>. For opportunities or questions, get in touch.
        </p>

        <ContactButtons>
          <a href="mailto:rmapinho@gmail.com" aria-label="Email rmapinho@gmail.com">
            <span aria-hidden="true">✉️</span>{' '}<span>Email</span>
          </a>
          <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">💼</span>{' '}<span>LinkedIn Profile</span>
          </a>
          <a className="dark" href="https://github.com/ruimpinho/" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">💻</span>{' '}<span>GitHub Profile</span>
          </a>
        </ContactButtons>
      </div>
    </PageContainer>
  );
};

export default Contact;
