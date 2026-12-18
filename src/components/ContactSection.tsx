import { useState, type FormEvent } from 'react';
import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO as me } from '../data';
import { SocialLinks } from './Hero';

const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export default function ContactSection() {
  const [status, setStatus] = useState<'ready'|'sending'|'sent'|'error'>('ready');
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="section background">
          <div className="contact-info">
            <h2>Let’s talk<span>.</span></h2>
            <p>I’m open to internships and full-time roles as a software developer or software engineer. I also welcome collaborations on mobile, web and AI projects.</p>
            <a href={'mailto:' + me.email}><Mail />{me.email}</a>
            <a href={'tel:' + me.phone}><Phone />+91 81214 07838</a>
            <SocialLinks />
          </div>
          {endpoint && <form onSubmit={send} onChange={() => { if (status !== 'sending') setStatus('ready'); }}>
            <label>Name<input required name="name" autoComplete="name" /></label>
            <label>Email<input required name="email" type="email" autoComplete="email" /></label>
            <label>Subject<input name="subject" /></label>
            <label>Message<textarea required name="message" rows={3} /></label>
            <button className="btn primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}<ArrowUpRight /></button>
            <span role="status">{status === 'sent' ? 'Thanks! Your message was sent.' : status === 'error' ? 'Couldn’t send. Please email me directly.' : ''}</span>
          </form>}
        </div>
        <div className="footer-row"><small>© {new Date().getFullYear()} {me.fullName}</small><a href="#home">Back to top <ArrowUp size={16} /></a></div>
      </div>
    </footer>
  );
}
