import { useState } from 'react';
import { ArrowRight, Bell, Building2, Check, RotateCcw } from 'lucide-react';

const initialMessage = 'The light above my desk keeps flickering.';
const stages = ['Pending', 'In progress', 'Completed'];

export default function HostelPreview() {
  const [admin, setAdmin] = useState(false);
  const [fees, setFees] = useState(false);
  const [message, setMessage] = useState(initialMessage);
  const [stage, setStage] = useState(-1);
  const submitted = stage >= 0;

  function reset() {
    setAdmin(false);
    setFees(false);
    setMessage(initialMessage);
    setStage(-1);
  }

  return (
    <section className="showcase portal" aria-label="Hostel portal preview">
      <div className="demo-tabs" role="group" aria-label="Portal role">
        <button aria-pressed={!admin} onClick={() => { setAdmin(false); setFees(false); }}>Resident</button>
        <button aria-pressed={admin} onClick={() => { setAdmin(true); setFees(false); }}>Admin</button>
      </div>
      <div className="portal-pane">
        <div className="demo-row">
          <strong><Building2 size={18} /> Sample portal</strong>
          <button className="demo-reset" onClick={reset}><RotateCcw /> Reset</button>
        </div>
        {!admin && <div className="portal-nav" role="group" aria-label="Resident tools">
          <button aria-pressed={!fees} onClick={() => setFees(false)}>Feedback</button>
          <button aria-pressed={fees} onClick={() => setFees(true)}>My fees</button>
        </div>}
        {fees ? <>
          <h3>Hostel fees</h3>
          <div className="fee-sample">
            <p>Semester 1 · 2026–27</p>
            <div className="demo-row">Billed <b>₹24,000</b></div>
            <div className="demo-row">Paid <b>₹18,000</b></div>
            <div className="demo-row">Balance <b>₹6,000</b></div>
            <details><summary>Payment history (2)</summary>
              <div className="demo-row">15 Jul · Bank transfer <b>₹12,000</b></div>
              <div className="demo-row">10 Aug · UPI <b>₹6,000</b></div>
            </details>
          </div>
        </> : <>
          <h3>{admin ? 'Resident requests' : submitted ? 'My submission' : 'Report a room issue'}</h3>
          {!submitted && !admin ? <form onSubmit={event => { event.preventDefault(); if (message.trim()) setStage(0); }}>
            <label htmlFor="sample-report">Room B-204 · Furniture &amp; electrical</label>
            <textarea id="sample-report" required maxLength={200} rows={3} value={message} onChange={e => setMessage(e.target.value)} />
            <button className="demo-action" disabled={!message.trim()}>Submit sample report <ArrowRight /></button>
          </form> : !submitted ? <>
            <p>No requests yet. Submit an issue as a resident to see it here.</p>
            <button className="demo-action" onClick={() => setAdmin(false)}>Switch to resident <ArrowRight /></button>
          </> : <>
            <div className="issue">
              <div className="demo-row"><b>Room B-204</b><span role="status">{stages[stage]}</span></div>
              <p>{message}</p>
            </div>
            {!admin && <p className="resident-update" role="status"><Bell size={17} />
              {['Report submitted. The admin can now review it.', 'The admin is working on your report.', 'The admin marked your request as completed.'][stage]}
            </p>}
            {admin && stage < 2 && <button className="demo-action" onClick={() => setStage(stage + 1)}>
              {stage === 0 ? 'Start work' : 'Mark completed'} <Check />
            </button>}
            <button className="role-change" onClick={() => setAdmin(!admin)}>
              {admin ? 'View as resident' : 'View as admin'} <ArrowRight />
            </button>
          </>}
        </>}
        <small>Demo data only. Nothing is sent or saved.</small>
      </div>
    </section>
  );
}
