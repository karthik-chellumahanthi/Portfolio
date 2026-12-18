import { useState } from 'react';
import { CheckCircle2, CircleX, CodeXml, RotateCcw, WandSparkles } from 'lucide-react';
import Practice from './Practice';

const examples = [[2, 3], [-3, 0], [4, 6]];

export default function MentorPreview() {
  const [practice, setPractice] = useState(false);
  const [java, setJava] = useState(false);
  const [fixed, setFixed] = useState(false);
  const code = java
    ? ['static double average(int a, int b) {', fixed ? '((double) a + b) / 2;' : '(a + b) / 2;', '\n}']
    : ['def average(a, b):', fixed ? '(a + b) / 2' : '(a + b) // 2', ''];
  // The guided example models division for these inputs. No user code runs here.
  const cases = examples.map(([a, b]) => {
    const expected = (a + b) / 2;
    const actual = fixed ? expected : java ? Math.trunc(expected) : Math.floor(expected);
    return { args: a + ', ' + b, expected, actual, ok: actual === expected };
  });
  const passes = cases.filter(t => t.ok).length;
  return (
    <section className="showcase" aria-label="CodeMentor preview">
      <div className="demo-tabs" role="group" aria-label="Try CodeMentor">
        <button aria-pressed={!practice} onClick={() => setPractice(false)}>Debug example</button>
        <button aria-pressed={practice} onClick={() => setPractice(true)}>Quick practice</button>
      </div>
      {practice ? <Practice /> : (
        <div className="debugger">
          <div className="demo-row">
            <strong><CodeXml size={18} /> Guided demo</strong>
            <select aria-label="Example language" value={java ? 'Java' : 'Python'}
              onChange={e => { setJava(e.target.value === 'Java'); setFixed(false); }}>
              <option>Python</option><option>Java</option>
            </select>
          </div>
          <h3>Why is my average off?</h3>
          <pre>{code[0]}{'\n    '}<em>return</em> <mark>{code[1]}</mark>{code[2]}</pre>
          <p>{java
            ? 'Java divides two integers by dropping the fractional part. Cast a to double before adding so the division keeps the fraction.'
            : 'Python’s // rounds down, even for negative results. Use / to keep the fractional part of the average.'}</p>
          <table aria-label="Example test results">
            <thead><tr><th>Inputs</th><th>Expected</th><th>Actual</th><th aria-label="Result" /></tr></thead>
            <tbody>{cases.map(t =>
              <tr key={t.args}><td>{t.args}</td><td>{t.expected}</td><td>{t.actual}</td>
                <td>{t.ok ? <CheckCircle2 aria-label="Passed" /> : <CircleX aria-label="Failed" />}</td>
              </tr>)}</tbody>
          </table>
          <div className="demo-row">
            <span role="status">{passes} of {cases.length} passed</span>
            <button className="demo-action" onClick={() => setFixed(!fixed)}>
              {fixed ? <><RotateCcw /> Show original</> : <><WandSparkles /> Apply fix</>}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
