import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { calculate } from '../calculator';

const grades = ['O', 'A+', 'A', 'B+', 'B', 'C', 'D', 'F/Abs'];
const points = [10, 9, 8, 7, 6, 5, 4, 0];

export function GradeCalculator({ semester, record }: { semester: boolean; record: (result: string) => void }) {
  const kind = semester ? 'SGPA' : 'CGPA';
  const unit = semester ? 'subject' : 'semester';
  const [rows, setRows] = useState(() => (semester ? [[10, 3], [9, 4], [8, 3]] : [[8.52, 20], [9.12, 21], [8.9, 21]])
    .map(([score, credits]) => ({ score: String(score), credits: String(credits) })));
  const [result, setResult] = useState('');
  function edit(index: number, field: 'score' | 'credits', value: string) {
    setRows(rows.map((row, i) => index === i ? { ...row, [field]: value } : row));
    setResult('');
  }
  return <form className="sn-stack" onSubmit={e => {
    e.preventDefault();
    const credits = rows.reduce((sum, row) => sum + Number(row.credits), 0);
    const score = rows.reduce((sum, row) => sum + Number(row.score) * Number(row.credits), 0);
    const value = (score / credits).toFixed(2);
    setResult(value);
    record(kind + ' · ' + value + ' / 10');
  }}>
    <div className="sn-between"><b>{semester ? 'Subjects' : 'Semesters'}</b>
      <button type="button" className="sn-link" onClick={() => {
        setRows([...rows, { score: semester ? '10' : '8.5', credits: semester ? '3' : '20' }]);
        setResult('');
      }}><Plus /> Add {unit}</button>
    </div>
    {rows.map(({ score, credits }, i) =>
      <div className="sn-row sn-box" key={i}>
        <b>{i + 1}</b>
        <label>{semester ? 'Grade' : 'SGPA'}
          {semester ? <select value={score} onChange={e => edit(i, 'score', e.target.value)}>
            {points.map((value, j) => <option key={value} value={value}>{grades[j]} ({value})</option>)}
          </select> : <input type="number" min="0" max="10" step="any" required value={score}
            onChange={e => edit(i, 'score', e.target.value)} />}
        </label>
        <label>Credits
          {semester ? <select value={credits} onChange={e => edit(i, 'credits', e.target.value)}>
            {[1, 1.5, 2, 2.5, 3, 4, 5].map(value => <option key={value}>{value}</option>)}
          </select> : <input type="number" step="any" min="0.01" required value={credits}
            onChange={e => edit(i, 'credits', e.target.value)} />}
        </label>
        <button type="button" disabled={rows.length === 1} aria-label={'Remove ' + unit + ' ' + (i + 1)}
          onClick={() => { setRows(rows.filter((_, j) => i !== j)); setResult(''); }}><Trash2 /></button>
      </div>)}
    <button className="sn-primary">Calculate {kind}</button>
    {result && <output className="sn-result">{kind} · {result} / 10</output>}
  </form>;
}

export function Percentage({ record }: { record: (result: string) => void }) {
  const [value, setValue] = useState('8.50');
  const cgpa = Number(value);
  const valid = value !== '' && cgpa >= 0 && cgpa <= 10;
  const result = Math.max(0, (cgpa - 0.75) * 10).toFixed(2) + '%';
  return <div className="sn-box sn-stack">
    <label>CGPA out of 10<input type="number" min="0" max="10" step="0.01" value={value}
      onChange={e => setValue(e.target.value)} /></label>
    <input type="range" aria-label="Adjust CGPA" min="0" max="10" step="0.01" value={cgpa} onChange={e => setValue(e.target.value)} />
    <span>Student Notes formula</span><b>(CGPA − 0.75) × 10</b>
    <output className="sn-result">{valid ? result : 'Enter a CGPA from 0 to 10'}</output>
    <button className="sn-primary" disabled={!valid} onClick={() => record('Percentage · ' + result)}>Save to history</button>
  </div>;
}

function AttendanceResult({ attended, total }: { attended: number; total: number }) {
  const needed = 3 * total - 4 * attended;
  const spare = Math.floor(-needed / 3);
  if (!total) return <p className="sn-result" role="status"><span>Mark a day to see your attendance.</span></p>;
  return <div className="sn-result" role="status">
    {(100 * attended / total).toFixed(1)}% <small>· {attended} of {total}</small>
    <span>{needed > 0 ? 'Attend the next ' + needed + (needed === 1 ? ' class' : ' classes') + ' to reach 75%.'
      : !spare ? 'Attend the next class to maintain 75% or more.'
      : 'You can miss ' + spare + (spare === 1 ? ' class' : ' classes') + ' and stay at or above 75%.'}</span>
  </div>;
}

const statuses = ['Unmarked', 'Present', 'Absent', 'Holiday'];
export function Attendance() {
  const [manual, setManual] = useState(false);
  const [total, setTotal] = useState('40');
  const [attended, setAttended] = useState('28');
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [days, setDays] = useState<Record<string, number>>({});
  const present = Object.values(days).filter(n => n === 1).length;
  const absent = Object.values(days).filter(n => n === 2).length;
  const year = month.getFullYear(), index = month.getMonth();
  const count = new Date(year, index + 1, 0).getDate();
  const monthName = month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const valid = attended !== '' && Number.isSafeInteger(+attended) && Number.isSafeInteger(+total)
    && +total > 0 && +attended >= 0 && +attended <= +total;
  return <div className="sn-stack">
    <div className="sn-segments">
      <button aria-pressed={!manual} onClick={() => setManual(false)}>Daily log</button>
      <button aria-pressed={manual} onClick={() => setManual(true)}>Quick calculator</button>
    </div>
    {manual ? <>
      <label>Total classes<input type="number" min="1" value={total} onChange={e => setTotal(e.target.value)} /></label>
      <label>Classes attended<input type="number" min="0" max={total} value={attended} onChange={e => setAttended(e.target.value)} /></label>
      {valid ? <AttendanceResult attended={+attended} total={+total} /> : <p role="alert">Enter whole numbers. Attendance cannot exceed total classes.</p>}
    </> : <>
      <AttendanceResult attended={present} total={present + absent} />
      <div className="sn-between">
        <button aria-label="Previous month" onClick={() => setMonth(new Date(year, index - 1, 1))}><ChevronLeft /></button>
        <b>{monthName}</b>
        <button aria-label="Next month" onClick={() => setMonth(new Date(year, index + 1, 1))}><ChevronRight /></button>
      </div>
      <div className="sn-calendar">
        {Array.from('SMTWTFS', (day, i) => <b key={i}>{day}</b>)}
        {Array.from({ length: count }, (_, i) => {
          const key = monthName + '-' + (i + 1);
          const status = days[key] ?? 0;
          return <button key={key} style={i === 0 ? { gridColumnStart: month.getDay() + 1 } : undefined}
            aria-label={(i + 1) + ' ' + monthName + ', ' + statuses[status]} data-status={status}
            onClick={() => setDays({ ...days, [key]: (status + 1) % 4 })}>
            {i + 1}{status > 0 && <sup>{statuses[status][0]}</sup>}
          </button>;
        })}
      </div>
      <small>Tap a date to cycle through present (P), absent (A), holiday (H) and unmarked. Holidays don’t count.</small>
    </>}
  </div>;
}

export function Scientific({ record }: { record: (result: string) => void }) {
  const [expression, setExpression] = useState('0');
  function press(key: string) {
    if (key === 'AC') return setExpression('0');
    if (key === 'DEL') return setExpression(expression.slice(0, -1) || '0');
    if (key === '=') {
      try {
        const answer = Number(calculate(expression).toFixed(6)).toString();
        record(expression + ' = ' + answer);
        setExpression(answer);
      } catch { setExpression('Error'); }
      return;
    }
    const prefix = expression === 'Error' || (expression === '0' && !'.+-x÷'.includes(key)) ? '' : expression;
    setExpression(prefix + (key === '^' ? '**' : key));
  }
  return <div className="sn-keys">
    <output>{expression}</output>
    {'log ln e ! sin cos tan ^ ( ) sqrt % 7 8 9 AC 4 5 6 DEL 1 2 3 x 0 . π ÷ 00 + - ='.split(' ').map(key =>
      <button key={key} onClick={() => press(key)}>{key}</button>)}
  </div>;
}
