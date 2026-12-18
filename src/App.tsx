import Header from './components/Header';
import Hero from './components/Hero';
import ProjectCards from './components/ProjectCards';
import Background from './components/Background';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Header />
      <main>
        <Hero />
        <ProjectCards />
        <Background />
        <ContactSection />
      </main>
    </>
  );
}
