import { ArrowDownToLine, Braces, Database, Smartphone, Terminal } from 'lucide-react';
import { PERSONAL_INFO as me } from '../data';

const experience = [
  ['Aug 2026 – Present', 'C4GT Intern', 'IIIT Hyderabad'],
  ['Dec 2024 – Feb 2025', 'Android Developer Virtual Intern', 'AICTE · Google-supported program'],
  ['Jul 2024 – Jan 2025', 'Foundations of Modern Machine Learning', 'IIIT Hyderabad'],
];

const skills = [
  { name: 'Mobile & web', icon: Smartphone, items: 'React, JavaScript, Flutter, Dart, HTML & CSS' },
  { name: 'AI & retrieval', icon: Braces, items: 'Python, LangChain, ChromaDB, RAG, Ollama' },
  { name: 'Backend & data', icon: Database, items: 'Node.js, Express, FastAPI, MongoDB, Firebase, SQL' },
  { name: 'Tools & platforms', icon: Terminal, items: 'Git, GitHub, Android Studio, Vite, Cloudflare R2' },
];

export default function Background() {
  return (
    <>
      <div className="profile-band">
        <div className="wrap background section">
          <section id="about">
            <div className="profile-title">
              <img src="/profile.jpg" alt="Chellumahanthi Karthik" width="90" height="90" loading="lazy" />
              <h2>About me<span>.</span></h2>
            </div>
            <p>I’m {me.fullName}, a final-year B.Tech student in Computer Science and Engineering at Kakinada Institute of Engineering and Technology. I specialise in AI and Data Science and expect to graduate in 2027.</p>
            <p>I enjoy working across the stack. I’ve shipped an Android app, built a coding tutor that runs on a laptop and worked with a team on a hostel portal that connects residents with administrators.</p>
            <a className="source-link" href={me.resume} download="Karthik_Chellumahanthi_Resume.pdf"><ArrowDownToLine size={18} /> Download resume</a>
          </section>
          <section id="experience">
            <h2>Experience<span>.</span></h2>
            {experience.map(([dates, title, place]) =>
              <div className="timeline" key={title}>
                <small>{dates}</small><h3>{title}</h3><p>{place}</p>
              </div>)}
          </section>
        </div>
      </div>
      <section className="wrap section" id="skills">
        <h2>Skills &amp; tools<span>.</span></h2>
        <div className="skill-grid">
          {skills.map(({name, icon: Icon, items}) =>
            <div key={name}><Icon /><h3>{name}</h3><p>{items}</p></div>)}
        </div>
        <details className="certs">
          <summary>Certifications &amp; training</summary>
          <ul>{['Foundations of Modern Machine Learning · IIIT Hyderabad', 'Android Developer Virtual Internship · AICTE', 'Python Full Stack Development', 'Wadhwani Ignite India 5.0', 'AI/ML Virtual Internship · EduSkills', 'Zero Trust Cloud Security Virtual Internship'].map(item => <li key={item}>{item}</li>)}</ul>
        </details>
      </section>
    </>
  );
}
