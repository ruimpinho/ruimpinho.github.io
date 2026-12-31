import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { pages } from './pages';
export { llms, structuredData } from './structuredData';

export const render = (path: string) => renderToStaticMarkup(<StaticRouter location={path}><App /></StaticRouter>);
