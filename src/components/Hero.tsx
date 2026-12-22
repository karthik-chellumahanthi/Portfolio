import { ArrowDown, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PERSONAL_INFO as me, notesDownloads, featuredProjects } from '../data';

export function SocialLinks() {
  return (
    <div className="socials">
      <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
      <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
      <a href={'mailto:' + me.email} aria-label="Email Karthik"><Mail /></a>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div className="hero-content">
          <div className="availability"><i />Open to internships and full-time roles</div>
          <h1>Hi, I’m <span>Karthik.</span></h1>
          <p className="role">
            <span>Software Developer</span> <span className="role-join">&amp;</span>{' '}
            <span>Software Engineer</span>
          </p>
          <p className="intro">I build mobile apps, full-stack web applications and AI tools. My Android app <a href={featuredProjects[0].url} target="_blank" rel="noreferrer">Student Notes</a> has {notesDownloads} downloads on Google Play.</p>
          <div className="actions">
            <a href="#projects" className="btn primary">View projects <ArrowDown /></a>
            <a className="btn outline" href={me.resume} target="_blank" rel="noreferrer"><FileText /> Resume</a>
          </div>
          <div className="hero-links">
            <SocialLinks />
            <span><MapPin />{me.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
