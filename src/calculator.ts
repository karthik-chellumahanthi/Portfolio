// A small grammar for the fixed set of keys shown by the phone preview.
const unary = {
  sqrt: Math.sqrt, sin: Math.sin, cos: Math.cos, tan: Math.tan,
  log: Math.log10, ln: Math.log,
};

export function calculate(input: string) {
  let at = 0;
  const take = (token: string) => {
    if (!input.startsWith(token, at)) return false;
    at += token.length;
    return true;
  };
  function atom(): number {
    if (take('(')) {
      const value = sum();
      if (!take(')')) throw Error('Missing parenthesis');
      return value;
    }
    if (take('π')) return Math.PI;
    if (take('e')) return Math.E;
    for (const [key, fn] of Object.entries(unary)) {
      if (take(key)) return fn(atom());
    }
    const match = /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/.exec(input.slice(at));
    if (!match) throw Error('Missing operand');
    at += match[0].length;
    return Number(match[0]);
  }
  function power(): number {
    if (take('-')) return -power();
    if (take('+')) return power();
    let n = atom();
    if (take('!')) {
      if (!Number.isInteger(n) || n < 0 || n > 170) throw Error('Invalid factorial');
      let product = 1;
      for (let i = 2; i <= n; i++) product *= i;
      n = product;
    }
    if (take('%')) n /= 100;
    return take('**') ? n ** power() : n;
  }
  function product() {
    let value = power();
    while (true) {
      if (take('x')) value *= power();
      else if (take('÷')) value /= power();
      else return value;
    }
  }
  function sum() {
    let value = product();
    while (true) {
      if (take('+')) value += product();
      else if (take('-')) value -= product();
      else return value;
    }
  }
  const result = sum();
  if (at !== input.length || !Number.isFinite(result)) throw Error('Invalid expression');
  return result;
}
