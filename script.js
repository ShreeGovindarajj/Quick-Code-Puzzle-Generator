// Quick Code Puzzle Generator - script.js
// Puzzles present a description and a concrete input. User types the expected output.
// Grading is done by comparing the user's answer (string-trimmed) to the expected answer.

const puzzles = [
  {
    id: 'reverse-string',
    title: 'Reverse String',
    description: 'Return the given string reversed.',
    sampleInput: '"hello"',
    expected: '"olleh"',
    explanation: 'Reversing "hello" yields "olleh".'
  },
  {
    id: 'factorial',
    title: 'Factorial',
    description: 'Return n! (factorial of n).',
    sampleInput: '5',
    expected: '120',
    explanation: '5! = 5 × 4 × 3 × 2 × 1 = 120.'
  },
  {
    id: 'max-in-array',
    title: 'Maximum in Array',
    description: 'Return the largest number in the array.',
    sampleInput: '[3, 17, 9, 24, 6]',
    expected: '24',
    explanation: '24 is the largest element.'
  },
  {
    id: 'is-prime',
    title: 'Is Prime?',
    description: 'Return true if the number is prime, otherwise false.',
    sampleInput: '29',
    expected: 'true',
    explanation: '29 is a prime number.'
  },
  {
    id: 'nth-fibonacci',
    title: 'Nth Fibonacci (0-based)',
    description: 'Return the nth Fibonacci number (0-based: F0=0, F1=1).',
    sampleInput: '7',
    expected: '13',
    explanation: 'Sequence: 0,1,1,2,3,5,8,13 → F7 = 13.'
  },
  {
    id: 'sum-of-digits',
    title: 'Sum of Digits',
    description: 'Return the sum of digits of the given non-negative integer.',
    sampleInput: '4095',
    expected: '18',
    explanation: '4+0+9+5 = 18.'
  }
];

// Pick DOM elements
const puzzleEl = document.getElementById('puzzle');
const newBtn = document.getElementById('new-puzzle');
const showBtn = document.getElementById('show-solution');
const submitBtn = document.getElementById('submit-answer');
const resetBtn = document.getElementById('try-again');
const answerInput = document.getElementById('answer');
const feedback = document.getElementById('feedback');

let current = null;

function pickRandom(){
  const idx = Math.floor(Math.random() * puzzles.length);
  current = puzzles[idx];
  renderPuzzle();
  feedback.textContent = '';
  answerInput.value = '';
  showBtn.disabled = false;
}

function renderPuzzle(){
  puzzleEl.innerHTML = `
    <div class="muted">[${current.title}]</div>
    <div style="margin-top:8px"><strong>Description:</strong> ${current.description}</div>
    <div style="margin-top:8px"><strong>Sample Input:</strong> <code>${current.sampleInput}</code></div>
    <div class="muted" style="margin-top:8px">Type the expected output for the sample input above. (Treat strings with quotes, booleans as true/false, arrays as bracket notation.)</div>
  `;
}

function normalize(s){
  // Trim and collapse spaces; helpful for grading small formatting differences.
  return String(s).trim();
}

function grade(){
  if(!current) {
    feedback.className = '';
    feedback.textContent = 'Generate a puzzle first.';
    return;
  }
  const user = normalize(answerInput.value);
  if(user===''){
    feedback.className = 'bad';
    feedback.textContent = 'Please enter an answer before submitting.';
    return;
  }
  const expected = normalize(current.expected);
  if(user === expected){
    feedback.className = 'ok';
    feedback.innerHTML = `Correct ✅ — Score: 1/1<br><small class="muted">${current.explanation}</small>`;
  } else {
    feedback.className = 'bad';
    feedback.innerHTML = `Incorrect ❌ — Your answer: <code>${escapeHtml(user)}</code><br>Expected: <code>${escapeHtml(expected)}</code><br><small class="muted">${current.explanation}</small>`;
  }
}

function showSolution(){
  if(!current) return;
  feedback.className = 'muted';
  feedback.innerHTML = `Solution: <code>${escapeHtml(current.expected)}</code><br><small class="muted">${current.explanation}</small>`;
  showBtn.disabled = true;
}

function escapeHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Wire events
newBtn.addEventListener('click', pickRandom);
submitBtn.addEventListener('click', grade);
showBtn.addEventListener('click', showSolution);
resetBtn.addEventListener('click', ()=>{ answerInput.value=''; feedback.textContent=''; showBtn.disabled=false; });

// Auto-pick a puzzle on load
pickRandom();
