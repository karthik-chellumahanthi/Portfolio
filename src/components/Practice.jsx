import { useState } from 'react';
import './practice.css';

const questions = {
  Python: [
    ['print([2, 4, 6, 8][1:3])', ['[2, 4]', '[4, 6]', '[4, 6, 8]'], 1, 'A slice includes the starting index but stops before the ending index.'],
    ['a = [1, 2]\nb = a\nb.append(3)\nprint(len(a))', ['3', '2', 'Error'], 0, 'Both names point to the same list. Use a.copy() to make a separate list.'],
    ['print(7 // 2)', ['3.5', '4', '3'], 2, 'Floor division rounds the quotient down to the nearest integer.'],
    ['print(bool("False"))', ['False', 'True', 'Error'], 1, 'Any nonempty string is truthy, regardless of its contents.'],
    ['nums = (n * n for n in range(3))\nprint(sum(nums), sum(nums))', ['5 0', '5 5', '9 0'], 0, 'The first sum consumes the generator. The second sum sees no remaining items.'],
  ],
  Java: [
    ['System.out.println(7 / 2);', ['3.5', '3', '4'], 1, 'With two integer operands Java truncates division toward zero.'],
    ['String s = new String("hi");\nSystem.out.println(s == "hi");', ['true', 'Compilation error', 'false'], 2, 'The two references point to different objects. Use .equals() to compare text.'],
    ['int i = 3;\nSystem.out.println(i++);', ['3', '4', '2'], 0, 'Post-increment returns the old value, then increments the variable.'],
    ['int[] a = new int[3];\nSystem.out.println(a[1]);', ['null', '1', '0'], 2, 'Java initializes the elements of an int array to zero.'],
    ['System.out.println("J" + 1 + 2);', ['J3', 'J12', 'Compilation error'], 1, 'Addition is evaluated left to right. Once a string is involved, + concatenates text.'],
  ],
};

export default function Practice() {
  const [language, setLanguage] = useState('Python');
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const list = questions[language];
  const [code, options, correct, why] = list[index] || [];
  const answered = answers.length > index;
  const score = answers.filter((a, i) => a === list[i][2]).length;
  function reset(lang) {
    setLanguage(lang);
    setAnswers([]);
    setIndex(0);
  }
  return (
    <section className="practice" aria-label="Offline code practice">
      <div className="practice-head">
        <strong>Quick practice</strong>
        <select aria-label="Quiz language" value={language} onChange={e => reset(e.target.value)}>
          <option>Python</option><option>Java</option>
        </select>
      </div>
      <div aria-live="polite">
        {index < list.length ? <>
          <small>Question {index + 1} of {list.length} · What does this print?</small>
          <pre>{code}</pre>
          <div className="options">
            {options.map((text, i) =>
              <button key={text} disabled={answered} onClick={() => setAnswers([...answers, i])}
                className={answered && i === correct ? 'right' : answers[index] === i ? 'wrong' : ''}>{text}</button>
            )}
          </div>
          {answered && <>
            <p><b>{answers[index] === correct ? 'Correct!' : 'Answer: ' + options[correct] + '.'}</b> {why}</p>
            <button className="advance" onClick={() => setIndex(index + 1)}>{index + 1 === list.length ? 'See score' : 'Next question'} →</button>
          </>}
        </> : <>
          <h3>{language} score · {score} / {list.length}</h3>
          {score === list.length ? <p>All correct! Try the other language next.</p> :
            list.map(([snippet, choices, answer, reason], i) => answers[i] !== answer &&
              <details key={snippet}><summary>Review question {i + 1}</summary>
                <pre>{snippet}</pre><p>Correct output: {choices[answer]}. {reason}</p></details>)}
          <button className="advance" onClick={() => reset(language)}>Try again</button>
        </>}
      </div>
      <small>Five built-in examples per language. No AI connection required.</small>
    </section>
  );
}
