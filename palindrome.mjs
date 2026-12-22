// Longest Palindromic Substring: Manacher's algorithm over the raw bytes of
// each line, so characters compare exactly as written (case, spaces and
// punctuation all count) and even a 5,000-character line of one repeated
// character costs linear time. d1[i] is the odd radius count around i
// (palindrome length 2*d1[i]-1); d2[i] is the even radius count centred
// between i-1 and i (length 2*d2[i]). Radii buffers are reused per line.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';

// The one file in /input names the case; argv overrides exist only for local runs.
let inPath = process.argv[2];
let outPath = process.argv[3];
if (!inPath) {
  const name = readdirSync('/input').find((n) => n.endsWith('.in'));
  inPath = '/input/' + name;
  outPath = '/output/' + name.slice(0, -3) + '.out';
  mkdirSync('/output', { recursive: true });
}
const buf = readFileSync(inPath);
const d1 = new Int32Array(5000);
const d2 = new Int32Array(5000);
const answers = [];

function longest(start, end) {
  const n = end - start;
  if (n === 0) return 0;
  let best = 1;
  let l = 0;
  let r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && buf[start + i - k] === buf[start + i + k]) k++;
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
  }
  l = 0;
  r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && buf[start + i - k - 1] === buf[start + i + k]) k++;
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
  }
  return best;
}

let lineStart = 0;
for (let i = 0; i < buf.length; i++) {
  if (buf[i] === 10) {
    answers.push(longest(lineStart, i));
    lineStart = i + 1;
  }
}
// The file ends with LF, so nothing after it is a line; a final piece without
// LF (not in the spec, handled anyway) still gets its answer.
if (lineStart < buf.length) answers.push(longest(lineStart, buf.length));

writeFileSync(outPath, answers.length ? answers.join('\n') + '\n' : '');
