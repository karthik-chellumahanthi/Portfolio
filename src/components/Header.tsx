import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const sections = ['Home', 'Projects', 'About', 'Experience', 'Skills'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Home');

  useEffect(() => {
    const update = () => {
      const current = sections.filter(name =>
        (document.getElementById(name.toLowerCase())?.getBoundingClientRect().top ?? Infinity) <= 135
      );
      setActive(current.at(-1) || 'Home');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className="site-header" onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="wrap header-row">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <img src="/mark.svg" alt="" width="36" height="31" /> Karthik<span>.</span>
        </a>
        <nav id="main-nav" className={open ? 'expanded' : ''} aria-label="Main">
          {sections.map(name =>
            <a key={name} href={'#' + name.toLowerCase()} aria-current={name === active ? 'location' : undefined}
              onClick={() => setOpen(false)}>{name}</a>
          )}
        </nav>
        <a className="btn ink" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight /></a>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav"
          aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
