import { Navigate, Route, Routes } from 'react-router-dom';
import { SiteShell } from './components/SiteShell';
import HomePage from './pages/HomePage';
import { RepairsPage, ServiceDetailPage } from './pages/ServicePages';
import PricingPage from './pages/PricingPage';
import WorkshopPage from './pages/WorkshopPage';
import { AboutPage, ContactPage, PrivacyPage, CookiesPage, NotFoundPage } from './pages/OtherPages';


export default function App() { return <SiteShell><Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/reparatii" element={<RepairsPage />} />
  <Route path="/reparatii/inlocuire-display" element={<Navigate to="/reparatii/inlocuire-folie-display" replace />} />
  <Route path="/reparatii/reparatii-tablete" element={<Navigate to="/reparatii/transfer-date-telefoane" replace />} />
  <Route path="/reparatii/:slug" element={<ServiceDetailPage />} />
  <Route path="/preturi" element={<PricingPage />} />
  <Route path="/atelier" element={<WorkshopPage />} />
  <Route path="/despre-noi" element={<AboutPage />} />
  <Route path="/contact" element={<ContactPage />} />
  <Route path="/confidentialitate" element={<PrivacyPage />} />
  <Route path="/cookies" element={<CookiesPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes></SiteShell>; }
