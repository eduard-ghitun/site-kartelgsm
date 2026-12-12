import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import './styles.css';

const root = document.getElementById('root')!;
const app = <React.StrictMode><BrowserRouter><App /><Analytics /></BrowserRouter></React.StrictMode>;
if (root.hasChildNodes() && root.dataset.route === window.location.pathname) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
