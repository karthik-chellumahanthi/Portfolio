import { Bell, BookOpen, Building2, Check, ChevronRight, CodeXml, GraduationCap, Menu, Sparkles, Users, BedDouble, LayoutDashboard } from 'lucide-react';

export default function ProjectArt({ id }: { id: string }) {
  return (
    <div className={'project-art ' + id} aria-hidden="true">
      {id === 'notes' && <>
        <div className="phone second-phone">
          <strong><BookOpen /> Study materials</strong>
          <b>Semester 3-2</b>
          {['Machine Learning', 'Cloud Computing', 'Data Visualization', 'Big Data Analytics'].map(text =>
            <div key={text}><BookOpen />{text}<ChevronRight /></div>)}
        </div>
        <div className="phone first-phone">
          <strong><Menu /> Student Notes <Bell /></strong>
          <b>Welcome, Buddy!</b>
          <small>Ready to study today?</small>
          <div><GraduationCap /> Browse notes <ChevronRight /></div>
          <div><BookOpen /> Downloads <ChevronRight /></div>
        </div>
        <img src="/notes.webp" width="50" height="50" alt="" />
      </>}
      {id === 'mentor' && <div className="editor">
        <div className="window"><i /><i /><i /><b>CodeMentor AI</b></div>
        <div className="editor-question">Why does average(2, 3) return 2?</div>
        <strong><CodeXml /> CodeMentor AI</strong>
        <pre><span>def</span> <em>average</em>(a, b):{'\n'}    <span>return</span> (a + b) / 2{'\n\n'}<em>print</em>(average(<u>2, 3</u>))</pre>
      </div>}
      {id === 'hostel' && <div className="dashboard">
        <div className="dash-head"><Building2 />Hostel Management <Bell /></div>
        <div className="dash-body">
          <div><LayoutDashboard /><Users /><BedDouble /></div>
          <div><strong>Dashboard overview</strong>
            <div className="dash-stats"><span>Residents<b>248</b></span><span>Rooms<b>84</b></span><span>Occupancy<b>92%</b></span></div>
            <b>Room occupancy</b>
            <div className="bars">{[36, 57, 42, 72, 55, 87, 78, 94, 70, 85, 97, 89].map((h, i) => <i key={i} style={{height: h + '%'}} />)}</div>
          </div>
        </div>
        <div className="resolved"><Check /> Feedback resolved</div>
      </div>}
      {id === 'typenova' && <strong>TN</strong>}
      {id === 'study' && <Sparkles />}
    </div>
  );
}
