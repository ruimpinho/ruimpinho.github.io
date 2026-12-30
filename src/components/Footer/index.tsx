import React from 'react';
import { Container } from './styles';

const year = Math.max(2027, new Date().getFullYear());

const Footer: React.FC = () => <Container><span className="footer-text">Ruimpinho {year}</span></Container>;

export default Footer;
