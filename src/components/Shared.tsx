import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, MessageCircle, Phone, MapPin } from 'lucide-react';
import { business, phoneHref, whatsappHref } from '../config/business';

export function Seo({ title, description, breadcrumbs, noindex = false }: { title: string; description: string; breadcrumbs?: { name: string; path: string }[]; noindex?: boolean }) {
  const location = useLocation();
  useEffect(() => {
    const origin = business.domain ? business.domain.replace(/\/$/, '') : window.location.origin;
    const canonical = `${origin}${location.pathname}`;
    document.title = `${title} | ${business.name}`;
    const setMeta = (selector: string, attr: string, value: string) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) { tag = document.createElement('meta'); tag.setAttribute(attr, selector.includes('property=') ? selector.match(/"([^"]+)"/)?.[1] || '' : selector.match(/"([^"]+)"/)?.[1] || ''); document.head.appendChild(tag); }
      tag.content = value;
    };
    setMeta('meta[name="description"]', 'name', description);
    setMeta('meta[property="og:title"]', 'property', `${title} | ${business.name}`);
    setMeta('meta[property="og:description"]', 'property', description);
    setMeta('meta[property="og:type"]', 'property', 'website');
    setMeta('meta[property="og:url"]', 'property', canonical);
    setMeta('meta[name="robots"]', 'name', noindex ? 'noindex,follow' : 'index,follow');
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link); }
    link.href = canonical;
    const nodes: object[] = [];
    if (business.nameConfirmed && business.address && business.phone) nodes.push({ '@context': 'https://schema.org', '@type': 'LocalBusiness', name: business.name, telephone: business.phone, address: { '@type': 'PostalAddress', streetAddress: business.address, addressLocality: business.city, addressCountry: 'RO' }, url: canonical });
    if (breadcrumbs && breadcrumbs.length) nodes.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map((crumb, index) => ({ '@type': 'ListItem', position: index + 1, name: crumb.name, item: `${origin}${crumb.path}` })) });
    const script = document.createElement('script'); script.type = 'application/ld+json'; script.id = 'page-schema'; script.textContent = JSON.stringify(nodes.length === 1 ? nodes[0] : nodes); document.head.querySelector('#page-schema')?.remove(); if (nodes.length) document.head.appendChild(script);
    return () => { document.head.querySelector('#page-schema')?.remove(); };
  }, [title, description, location.pathname, breadcrumbs, noindex]);
  return null;
}

export function SectionHeading({ eyebrow, title, lead, light = false }: { eyebrow?: string; title: string; lead?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'section-heading-light' : ''}`}>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{lead && <p>{lead}</p>}</div>;
}

export function PlaceholderImage({ src, alt, className = '', loading = 'lazy', provisional = true, srcSet }: { src: string; alt: string; className?: string; loading?: 'lazy' | 'eager'; provisional?: boolean; srcSet?: string }) {
  return <div className={`placeholder-image ${className}`}><img src={src} srcSet={srcSet} sizes="(max-width: 800px) 100vw, 60vw" alt={alt} loading={loading} decoding="async" />{provisional && <span className="placeholder-label">Imagine provizorie · fotografie de adăugat</span>}</div>;
}

export function ContactActions({ message = 'Bună ziua! Aș dori informații despre o reparație.', light = false }: { message?: string; light?: boolean }) {
  const whatsapp = whatsappHref(message);
  if (!phoneHref && !whatsapp) return <Link className={`button ${light ? 'button-white' : 'button-blue'}`} to="/contact">Vezi datele de contact <ArrowUpRight size={19} /></Link>;
  return <div className="action-row">{phoneHref && <a className={`button ${light ? 'button-white' : 'button-blue'}`} href={phoneHref}><Phone size={19} /> Sună acum</a>}{whatsapp && <a className={`button ${light ? 'button-outline-light' : 'button-outline'}`} href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Scrie pe WhatsApp</a>}</div>;
}

export function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return <nav className="breadcrumbs" aria-label="Fir de navigare"><Link to="/">Acasă</Link>{items.map((item, i) => <span key={i}><ChevronRight size={16} aria-hidden="true" />{item.path ? <Link to={item.path}>{item.name}</Link> : <span aria-current="page">{item.name}</span>}</span>)}</nav>;
}

export function LocationInfo({ className = '' }: { className?: string }) {
  return <div className={`location-info ${className}`}><MapPin size={21} aria-hidden="true" /><div><strong>{business.address || business.city}</strong><span>{business.address ? 'România' : 'Adresa exactă va fi confirmată.'}</span></div></div>;
}

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="faq-list">{items.map(({ question, answer }) => <details key={question}><summary><span>{question}</span><span className="faq-toggle" aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>;
}

export function GalleryCounter({ current, total }: { current: number; total: number }) { return <span className="gallery-counter">{String(current + 1).padStart(2, '0')} <span>/</span> {String(total).padStart(2, '0')}</span>; }

export function CopyMessage({ message }: { message: string }) {
  const [copied, setCopied] = useState(false);
  return <button className="button button-outline" type="button" onClick={async () => { try { await navigator.clipboard.writeText(message); setCopied(true); window.setTimeout(() => setCopied(false), 3000); } catch { setCopied(false); } }}>{copied ? 'Mesaj copiat' : 'Copiază mesajul de solicitare'}</button>;
}
