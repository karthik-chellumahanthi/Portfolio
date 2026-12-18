import { useState } from 'react';
import {
  ArrowLeft, Bell, BookOpen, Calculator, CalendarCheck, Check, ChevronRight, Download,
  History, House, Percent, Sigma, Trash2, User, Wifi, WifiOff,
} from 'lucide-react';
import { JNTUK_DATABASE } from '../subjects';
import { PERSONAL_INFO } from '../data';
import { Attendance, GradeCalculator, Percentage, Scientific } from './StudyTools';
import './student.css';

// Short, original examples for the preview. No student accounts or production files are accessed.
const samples: Record<string, string[]> = {
  maths1: ['Matrix multiplication', 'For AB to exist, the columns of A must equal the rows of B. A 2 × 3 matrix times a 3 × 4 matrix gives a 2 × 4 matrix.'],
  chem: ['Electrochemical cells', 'Oxidation releases electrons at the anode. Reduction accepts them at the cathode. In a galvanic cell, electrons flow through the external circuit from anode to cathode.'],
  bse: ['Static equilibrium', 'An object in static equilibrium has zero net force and zero net moment. Balance vertical and horizontal forces separately.'],
  maths2: ['Exponential growth', 'If dy/dt = ky, then y(t) = y(0)eᵏᵗ. A positive k gives growth and a negative k gives decay.'],
  phy: ['Refraction', 'Light changes direction when it crosses a boundary at an angle and its speed changes. Snell’s law relates the two angles measured from the normal.'],
  it: ['Computer networks', 'A switch connects devices within a network. A router forwards packets between networks using destination IP addresses.'],
  dsa: ['Binary search', 'Compare the target with the middle value of a sorted array. Discard the half that cannot contain the target. Each step halves the search space, giving O(log n) time.'],
  dbms: ['Primary keys', 'A primary key identifies each row uniquely. A foreign key can reference that key in another table to link records.'],
  java: ['Polymorphism', 'When a subclass overrides a method, the runtime type of the object determines which implementation runs. A Shape reference can call the draw method of a Circle.'],
  ml: ['Decision trees', 'A decision tree classifies an input by asking a sequence of questions. Each internal node tests a feature. A leaf gives the prediction. For example, a tree can split flowers by petal length.'],
  bda: ['MapReduce', 'The map step emits key and value pairs. The shuffle groups values by key. The reduce step combines each group, for example by adding word counts.'],
  cc: ['Elasticity', 'Elastic services add resources as demand rises and release them as it falls. A queue can buffer requests while new workers start up.'],
  dv: ['Choosing a chart', 'Use bars to compare categories and lines to show change over time. Label the units and give bars a common zero baseline.'],
  dm: ['Risk reduction', 'A hazard can cause harm. Exposure describes who or what is in its path. Reducing exposure can lower risk even when the hazard remains.'],
  nosql: ['Document storage', 'A document database groups related fields together. Embedding small sets of related data can reduce the number of reads for a common query.'],
  iot: ['Sensors and actuators', 'Sensors measure the environment. Actuators change it. A thermostat reads a temperature sensor and switches a heating system on or off.'],
};

const library = JNTUK_DATABASE.flatMap(reg => reg.semesters.flatMap(sem => sem.subjects.map(subject => {
  const [topic, text] = samples[subject.id.replace('r20-', '')];
  return { id: subject.id, subject: subject.name, regulation: reg.name, semester: sem.name,
    unit: subject.units[subject.id.endsWith('ml') ? 2 : 0], topic, text };
})));
type Note = typeof library[number];
const example = library.find(item => item.id === 'ml')!;
const screens = {
  home: 'Student Notes', library: 'Browse notes', downloads: 'Downloads', reader: 'PDF preview',
  grades: 'Calculators', sgpa: 'SGPA calculator', cgpa: 'CGPA calculator', percentage: 'Percentage calculator',
  scientific: 'Scientific calculator', attendance: 'Attendance tracker', history: 'History',
  profile: 'Profile', alerts: 'Notifications',
};
type Screen = keyof typeof screens;
const tools = [
  ['sgpa', 'SGPA', Sigma], ['cgpa', 'CGPA', Calculator],
  ['percentage', 'Percentage', Percent], ['scientific', 'Scientific', Calculator],
] as const;
const shortcuts = [
  ['library', 'Browse notes', BookOpen], ['downloads', 'Downloads', Download],
  ['attendance', 'Attendance', CalendarCheck], ['history', 'History', History],
] as const;

export default function AppSimulator() {
  const [path, setPath] = useState<Screen[]>(['home']);
  const screen = path.at(-1)!;
  const [offline, setOffline] = useState(false);
  const [downloads, setDownloads] = useState<Note[]>([example]);
  const [recent, setRecent] = useState<Note[]>([]);
  const [active, setActive] = useState(example);
  const [search, setSearch] = useState('');
  const [reg, setReg] = useState('');
  const [semester, setSemester] = useState('');
  const [results, setResults] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const saved = (note: Note) => downloads.some(item => item.id === note.id);
  const filtered = library.filter(note => (!reg || reg === note.regulation) && (!semester || note.semester === semester)
    && (note.subject + ' ' + note.topic).toLowerCase().includes(search.trim().toLowerCase()));
  const go = (next: Screen) => {
    setNotice('');
    setPath(prev => [...prev, next]);
  };
  function read(note: Note) {
    setActive(note);
    setRecent(prev => [note, ...prev.filter(n => n.id !== note.id)]);
    go('reader');
  }
  function save(note: Note) {
    if (saved(note) || offline) return;
    setDownloads(prev => [note, ...prev]);
    setNotice('Saved ' + note.topic + ' to Downloads.');
  }
  function record(result: string) {
    setResults(prev => [result, ...prev].slice(0, 20));
    setNotice('Saved to History');
  }
  function noteRow(note: Note) {
    const local = saved(note);
    return <div className="sn-box sn-between" key={note.id}>
      <button className="sn-note" disabled={offline && !local} onClick={() => read(note)}>
        <b>{note.subject}</b><span>{note.unit} · {note.topic}</span>
        <small>{note.regulation} · {note.semester}</small>
        {screen === 'downloads' && <strong>Read offline</strong>}
        {offline && !local && <small>Online only</small>}
      </button>
      {screen === 'downloads' ?
        <button aria-label={'Remove ' + note.topic} onClick={() => {
          setDownloads(prev => prev.filter(n => n.id !== note.id));
          setNotice('Removed ' + note.topic + ' from Downloads.');
        }}><Trash2 /></button> : local ?
        <Check aria-label="Saved" /> :
        <button className="sn-link" aria-label={'Download ' + note.topic} disabled={offline} onClick={() => save(note)}><Download /></button>}
    </div>;
  }

  return <div className="app-preview">
    <section id="device-frame" aria-label="Student Notes interactive preview">
      <div className="sn-header">
        {screen === 'home' ? <img src="/notes.webp" alt="" width="28" height="28" /> :
          <button aria-label="Back in Student Notes" onClick={() => { setPath(path.slice(0, -1)); setNotice(''); }}><ArrowLeft /></button>}
        <strong>{screens[screen]}</strong>
        <button aria-pressed={offline} aria-label="Simulate offline mode" title="Simulate offline mode"
          onClick={() => { setOffline(!offline); setNotice(''); }}>{offline ? <WifiOff /> : <Wifi />}</button>
        {screen === 'home' && <button aria-label="Notifications" onClick={() => go('alerts')}><Bell /></button>}
      </div>
      {offline && <div className="sn-offline">Offline demo · Saved notes only</div>}
      {notice && <div className="sn-notice" role="status">{notice}</div>}
      <div className="sn-content" hidden={screen === 'attendance'} key={screen}>
        {screen === 'home' && <>
          <div className="sn-welcome">
            <small>STUDENT NOTES</small><h3>Welcome, Buddy!</h3>
            <span>Try the tools with sample data.</span>
          </div>
          <div className="sn-grid">{shortcuts.map(([id, label, Icon]) =>
            <button key={id} onClick={() => go(id)}><Icon />{label}</button>)}</div>
        </>}
        {(screen === 'home' || screen === 'grades') && <>
          <h4>Calculators</h4>
          <div className="sn-grid sn-tools">{tools.map(([id, label, Icon]) =>
            <button key={id} onClick={() => go(id)}><Icon />{label}</button>)}</div>
        </>}
        {screen === 'library' && <>
          <input type="search" placeholder="Find a subject or topic" aria-label="Search notes" value={search} onChange={e => setSearch(e.target.value)} />
          <div className="sn-row">
            <select aria-label="Regulation" value={reg} onChange={e => { setReg(e.target.value); setSemester(''); }}>
              <option value="">Regulation</option>
              {JNTUK_DATABASE.map(r => <option key={r.id} value={r.name}>{r.name.replace('Regulation ', '')}</option>)}
            </select>
            <select aria-label="Semester" value={semester} onChange={e => setSemester(e.target.value)}>
              <option value="">Semester</option>
              {[...new Set(library.filter(n => !reg || reg === n.regulation).map(n => n.semester))].map(s =>
                <option key={s} value={s}>{s.replace('Semester ', '')}</option>)}
            </select>
          </div>
          <small>One sample unit per subject. Tap a title to read or the download icon to save.</small>
          {filtered.map(noteRow)}
          {!filtered.length && <p>No matching samples. Try a different subject or semester.</p>}
        </>}
        {screen === 'downloads' && <>
          <small>Turn off the Wi-Fi icon above to try reading offline. Sample downloads last until you close this demo.</small>
          {downloads.map(noteRow)}
          {!downloads.length && <p>No saved notes yet.</p>}
          <button className="sn-link" onClick={() => go('library')}>Browse notes <ChevronRight /></button>
        </>}
        {screen === 'reader' && <>
          <div className="sn-box sn-stack">
            <small>{active.subject} · {active.unit}</small>
            <h3>{active.topic}</h3>
            <p>{active.text}</p>
            <small>Sample page · 1 of 1</small>
          </div>
          {saved(active) ? <p className="sn-link"><Check /> Available offline</p> :
            <button className="sn-primary" disabled={offline} onClick={() => save(active)}>Download sample</button>}
        </>}
        {screen === 'history' && <>
          <h4>Recent notes</h4>{recent.map(noteRow)}
          {!recent.length && <small>Open a note to see it here.</small>}
          <h4>Calculations</h4>
          {results.map((text, i) => <p className="sn-box" key={i}>{text}</p>)}
          {!results.length && <small>Results appear here after you calculate.</small>}
        </>}
        {(screen === 'sgpa' || screen === 'cgpa') && <GradeCalculator semester={screen === 'sgpa'} record={record} />}
        {screen === 'percentage' && <Percentage record={record} />}
        {screen === 'scientific' && <Scientific record={record} />}
        {screen === 'profile' && <div className="sn-box sn-stack"><b>{PERSONAL_INFO.displayName}</b>
          <span>Sample student profile</span><span>{downloads.length} saved · {recent.length} recently opened</span>
          <button className="sn-link" onClick={() => go('history')}>History <History /></button></div>}
        {screen === 'alerts' && <div className="sn-box sn-stack"><b>Welcome to Student Notes</b>
          <span>Try the attendance tracker or calculate your semester grades.</span></div>}
      </div>
      <div className="sn-content" hidden={screen !== 'attendance'}><Attendance /></div>
      <div className="sn-footer">{([
        ['home', 'Home', House], ['downloads', 'Downloads', Download], ['grades', 'Calculators', Calculator], ['profile', 'Profile', User],
      ] as const).map(([id, label, Icon]) =>
        <button key={id} aria-pressed={screen === id || (id === 'grades' && tools.some(([tool]) => tool === screen))}
          onClick={() => { setPath(id === 'home' ? ['home'] : ['home', id]); setNotice(''); }}><Icon />{label}</button>)}</div>
    </section>
    <small>Interactive preview · Sample files stay in this demo.</small>
  </div>;
}
