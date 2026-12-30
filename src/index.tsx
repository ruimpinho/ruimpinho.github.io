import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Links shared before each page had its own address looked like /#/about.
if (window.location.hash.startsWith('#/')) window.history.replaceState(null, '', window.location.hash.slice(1));

const root = document.getElementById('root') as HTMLElement;
root.classList.add('ready');
ReactDOM.render(<BrowserRouter><App /></BrowserRouter>, root);
