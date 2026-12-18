import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import './typing.css';

const duration = 15;
const sample = 'look up at the sky and see the first light over the hills every new day starts with a small step take your time and find a steady rhythm as you type these words one by one ';

export default function TypingPreview() {
  const [typed, setTyped] = useState('');
  const [started, setStarted] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const finished = elapsed >= duration;
  const text = sample.repeat(2 + Math.floor(typed.length / sample.length));
  const correct = [...typed].filter((char, i) => char === text[i]).length;
  const accuracy = typed.length ? Math.round(100 * correct / typed.length) : 100;
  const speed = Math.round(correct * 12 / Math.max(1, elapsed));
  const offset = text.lastIndexOf(' ', typed.length - 1) + 1;

  useEffect(() => {
    if (started === null || finished) return;
    const timer = window.setInterval(() => {
      setElapsed(Math.min(duration, (performance.now() - started) / 1000));
    }, 100);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  function restart() {
    setStarted(null);
    setElapsed(0);
    setTyped('');
    input.current?.focus();
  }

  return (
    <section className="typing-preview" aria-label="TypeNova typing preview">
      <div className="typing-top">
        <strong>Type<span>Nova</span></strong>
        <button onClick={restart}><RotateCcw size={15} /> Restart</button>
      </div>
      <div className="typing-stats">
        <span>Time<b>{Math.ceil(duration - elapsed)}s</b></span>
        <span>WPM<b>{speed}</b></span>
        <span>Accuracy<b>{accuracy}%</b></span>
      </div>
      <label>
        <span className="typing-prompt">
          {[...text.slice(offset, offset + 68)].map((char, index) => {
            const pos = offset + index;
            const state = pos === typed.length ? 'cursor' : pos > typed.length ? '' : typed[pos] === char ? 'hit' : 'miss';
            return <span key={pos} className={state}>{char}</span>;
          })}
        </span>
        <input ref={input} value={typed} readOnly={finished} aria-label="Type the sample words"
          placeholder="Start typing here…" autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false}
          onPaste={e => e.preventDefault()} onDrop={e => e.preventDefault()}
          onChange={e => {
            const now = performance.now();
            if (started !== null && now - started >= duration * 1000) return;
            if (started === null) setStarted(now);
            setTyped(e.target.value);
          }} />
      </label>
      <p role="status">{finished ? 'Time’s up! ' + speed + ' WPM at ' + accuracy + '% accuracy.' :
        'The 15-second timer starts with your first keystroke. Scores stay in this preview.'}</p>
    </section>
  );
}
