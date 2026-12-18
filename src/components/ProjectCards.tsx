import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ArrowDown, Download, Github, X } from 'lucide-react';
import { notesDownloads, featuredProjects, sideProjects, type Project } from '../data';
import ProjectArt from './ProjectArt';
import './showcase.css';

const MentorPreview = lazy(() => import('./MentorPreview'));
const HostelPreview = lazy(() => import('./HostelPreview'));

const AppSimulator = lazy(() => import('./AppSimulator'));
const TypingPreview = lazy(() => import('./TypingPreview'));

function ProjectLink({ project }: { project: Project }) {
  const label = project.id === 'notes' ? 'Google Play' : project.id === 'typenova' ? 'typenova.in' : null;
  return <a className="source-link" href={project.url} target="_blank" rel="noreferrer">
    {label ?? <><Github size={16} /> GitHub</>} <ArrowUpRight size={15} />
  </a>;
}

const previews = { notes: AppSimulator, mentor: MentorPreview, hostel: HostelPreview, typenova: TypingPreview };

function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<'demo' | 'features' | 'technology'>(() =>
    window.matchMedia('(min-width: 850px)').matches ? 'features' : 'demo'
  );
  const Preview = previews[project.id];
  const tech = view === 'technology';
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    const desktop = window.matchMedia('(min-width: 850px)');
    const onResize = () => {
      if (desktop.matches) setView(current => current === 'demo' ? 'features' : current);
    };
    desktop.addEventListener('change', onResize);
    return () => {
      desktop.removeEventListener('change', onResize);
      node.close();
    };
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="project-title" onCancel={close}
      onClick={e => { if (e.target === dialog.current) close(); }} className="dialog-demo">
      <div className="modal-inner">
        <div className="modal-top">
          <h2 id="project-title">{project.title}</h2>
          <button aria-label="Close project" onClick={close}><X /></button>
        </div>
        <div className="modal-body" data-view={view}>
          <div className="project-views" role="group" aria-label="Project sections">
            <button aria-pressed={view === 'demo'} onClick={() => setView('demo')}>Demo</button>
            <button aria-pressed={view === 'features'} onClick={() => setView('features')}>Features</button>
            <button aria-pressed={tech} onClick={() => setView('technology')}>Technology</button>
          </div>
          <div className="live-preview">
            <Suspense fallback={<p role="status">Opening preview…</p>}><Preview /></Suspense>
          </div>
          <div className="modal-info">
            {!tech && <p>{project.intro}</p>}
            <dl>{(tech ? project.technologies : project.features).map(([heading, text]) =>
              <div key={heading}><dt>{heading}</dt><dd>{text}</dd></div>
            )}</dl>
          </div>
          <div className="project-destination"><ProjectLink project={project} /></div>
        </div>
      </div>
    </dialog>
  );
}

function ProjectCard({ project, open }: { project: Project; open: () => void }) {
  return (
    <article className="project-card">
      <button className="cover" onClick={open} aria-label={'Explore ' + project.title}>
        <ProjectArt id={project.id} />
      </button>
      <div className="card-body">
        <div className="project-label">{project.label}
          {project.id === 'notes' && <span><Download size={14} />{notesDownloads} downloads</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
        <div className="card-actions">
          <button onClick={open}>{project.demo} <ArrowRight size={16} /></button>
          <ProjectLink project={project} />
        </div>
      </div>
    </article>
  );
}

export default function ProjectCards() {
  const [selected, setSelected] = useState<Project | null>(null);
  const renderCard = (project: Project) =>
    <ProjectCard key={project.id} project={project} open={() => setSelected(project)} />;

  return (
    <section id="projects" className="wrap section" aria-labelledby="featured-title">
      <div className="section-heading">
        <h2 id="featured-title">Featured projects<span>.</span></h2>
        <a className="more" href="#side-projects">Side project <ArrowDown size={16} /></a>
      </div>
      <div className="project-grid">{featuredProjects.map(renderCard)}</div>
      <section id="side-projects" aria-labelledby="side-title">
        <h2 id="side-title">Side project<span>.</span></h2>
        <div className="project-grid">{sideProjects.map(renderCard)}</div>
      </section>
      {selected && <ProjectDialog project={selected} close={() => setSelected(null)} />}
    </section>
  );
}
