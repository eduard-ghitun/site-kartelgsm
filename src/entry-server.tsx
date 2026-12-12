import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { business } from './config/business';
import { publicSeoPages } from './seo';
export { canonicalUrl, pageStructuredData } from './seo';

export const domain = business.domain;
export const routes = publicSeoPages;

export function render(path: string) { return renderToString(<StaticRouter location={path}><App /></StaticRouter>); }
