import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { business } from './config/business';
import { services } from './data/services';

export const domain = business.domain;
export const routes = [
  { path: '/', title: 'Service GSM în Botoșani', description: 'Informații despre reparații, folii de protecție și transfer de date între telefoane în Botoșani.' },
  { path: '/reparatii', title: 'Servicii pentru telefoane în Botoșani', description: 'Explorează reparațiile și serviciile disponibile pentru telefonul tău.' },
  ...services.map(service => ({ path: `/reparatii/${service.slug}`, title: `${service.name} în Botoșani`, description: service.intro, noindex: service.status !== 'confirmed' })),
  { path: '/preturi', title: 'Prețuri reparații telefoane', description: 'Selectează marca, modelul și tipul de reparație. Vezi prețurile confirmate sau pregătește o solicitare de estimare.' },
  { path: '/atelier', title: 'Atelierul nostru', description: 'Descoperă felul în care prezentăm spațiul de lucru al atelierului GSM din Botoșani.' },
  { path: '/despre-noi', title: 'Despre noi', description: 'Află cum abordăm evaluarea și repararea telefoanelor: explicații clare și cost comunicat înainte de intervenție.' },
  { path: '/contact', title: 'Contact', description: 'Date de contact și informații pentru vizita la service GSM în Botoșani.' },
  { path: '/confidentialitate', title: 'Politica de confidențialitate', description: 'Informații despre datele personale și legăturile externe ale siteului.' },
  { path: '/cookies', title: 'Politica de cookies', description: 'Informații despre cookies și serviciile externe folosite de website.' },
];

export function render(path: string) { return renderToString(<StaticRouter location={path}><App /></StaticRouter>); }
