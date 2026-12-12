import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Clock3, MapPin, Menu, Phone, X, MessageCircle, Mail } from 'lucide-react';
import { business, phoneHref, whatsappHref } from '../config/business';
import mascotLogo from '../assets/images/logo/mascota-256.webp';

const nav = [
  ['/', 'Acasă'], ['/reparatii', 'Reparații'], ['/preturi', 'Prețuri'],
  ['/atelier', 'Atelierul nostru'], ['/despre-noi', 'Despre noi'], ['/contact', 'Contact'],
] as const;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'auto' }); }, [location.pathname]);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 24);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); toggleRef.current?.focus(); }
      if (event.key === 'Tab') {
        const items = document.querySelectorAll<HTMLElement>('.mobile-menu a, .mobile-menu button');
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', keydown);
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', keydown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
    };
  }, [menuOpen]);

  const whatsapp = whatsappHref('Bună ziua! Aș dori informații despre o reparație.');
  return <>
    <a className="skip-link" href="#continut">Sari la conținut</a>
    <div className="utility-bar">
      <div className="container utility-inner">
        <span><MapPin size={16} aria-hidden="true" /> {business.address || `Service GSM în ${business.city}`}</span>
        <span><Clock3 size={16} aria-hidden="true" /> {business.hours || 'Programul va fi publicat în curând'}</span>
      </div>
    </div>
    <header className={`site-header ${compact ? 'compact' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" to="/"><img className="brand-logo" src={mascotLogo} alt="" width="56" height="56" /><span className="brand-word">{business.name}<small>SERVICE GSM · BOTOȘANI</small></span></Link>
        <nav className="desktop-nav" aria-label="Navigare principală">{nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'active' : ''}>{label}</NavLink>)}</nav>
        <div className="header-actions">
          {phoneHref && <a className="button button-blue header-call" href={phoneHref}><Phone size={19} aria-hidden="true" /> Sună acum</a>}
          {phoneHref && <a className="mobile-phone" href={phoneHref} aria-label="Sună acum"><Phone size={24} /></a>}
          <button ref={toggleRef} className="menu-toggle" type="button" aria-label={menuOpen ? 'Închide meniul' : 'Deschide meniul'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={29} /> : <Menu size={29} />}</button>
        </div>
      </div>
    </header>
    {menuOpen && <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Meniu de navigare">
      <div className="mobile-menu-top"><span>Meniu</span><button ref={closeRef} type="button" onClick={() => { setMenuOpen(false); toggleRef.current?.focus(); }} aria-label="Închide meniul"><X size={28} /></button></div>
      <nav aria-label="Navigare mobilă">{nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={20} aria-hidden="true" /></NavLink>)}</nav>
      {phoneHref && <a className="button button-blue" href={phoneHref}><Phone size={20} /> Sună acum</a>}
    </div>}
    <main id="continut">{children}</main>
    <footer className="site-footer">
      <div className="container footer-grid">
        <div><Link className="brand brand-light" to="/"><img className="brand-logo" src={mascotLogo} alt="" width="56" height="56" /><span className="brand-word">{business.name}<small>SERVICE GSM · BOTOȘANI</small></span></Link><p>Informații clare despre evaluarea și repararea dispozitivului tău.</p></div>
        <div><h2>Navigare</h2>{nav.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
        <div><h2>Informații</h2><Link to="/confidentialitate">Politica de confidențialitate</Link><Link to="/cookies">Politica de cookies</Link>{business.email && <a href={`mailto:${business.email}`}><Mail size={16} /> {business.email}</a>}</div>
        <div><h2>Găsește-ne</h2><p>{business.address || `Adresa exactă din ${business.city} va fi publicată după confirmare.`}</p><p>{business.hours || 'Programul va fi publicat în curând.'}</p>{business.whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: {business.whatsappDisplay} <ArrowUpRight size={16} /></a>}{business.social.facebook && <a href={business.social.facebook} target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={16} /></a>}{business.social.tiktok && <a href={business.social.tiktok} target="_blank" rel="noopener noreferrer">TikTok <ArrowUpRight size={16} /></a>}{business.mapsUrl && <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">Deschide indicațiile în Google Maps <ArrowUpRight size={17} /></a>}</div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {business.name}. Toate drepturile rezervate.</span><span>Botoșani, România</span></div>
    </footer>
    {(phoneHref || whatsapp) && <div className="mobile-contact-bar" aria-label="Contact rapid">{phoneHref && <a href={phoneHref}><Phone size={19} /> Sună acum</a>}{whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> WhatsApp</a>}</div>}
  </>;
}
