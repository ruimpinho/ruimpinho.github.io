import React, { FC } from 'react';
import { Button } from 'react-bootstrap';
import { PageContainer, ContactButtons } from '../styles/components';

const Contact: FC = () => {
  return (
    <PageContainer>
      <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        <h1>Let's Connect</h1>
        <p style={{ fontSize: '1.1rem', marginTop: '1rem' }}>
          Based in Aveiro, Portugal. For opportunities or questions, get in touch.
        </p>

        <ContactButtons>
          <a href="mailto:rmapinho@gmail.com">
            <Button variant="primary" style={{ width: '100%' }}>
              ✉️ rmapinho@gmail.com
            </Button>
          </a>
          <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" style={{ width: '100%' }}>
              💼 LinkedIn Profile
            </Button>
          </a>
          <a href="https://github.com/ruimpinho/" target="_blank" rel="noopener noreferrer">
            <Button variant="dark" style={{ width: '100%' }}>
              🐙 GitHub Profile
            </Button>
          </a>
        </ContactButtons>
      </div>
    </PageContainer>
  );
};

export default Contact;
