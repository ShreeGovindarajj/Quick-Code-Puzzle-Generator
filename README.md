# Quick Code Puzzle Generator

## Overview
A small web-based tool that randomly generates short coding puzzles (algorithmic questions).
This project intentionally does **not** execute user-submitted code for safety. Instead it presents
a concrete sample input and expects the user to type the correct output (as an answer). The tool
then grades the answer automatically by comparing it with the predetermined expected result.

## Features
- Random puzzle generation from a predefined set.
- Automatic grading by string comparison against expected answers.
- Responsive UI that works well on mobile and desktop.
- Simple, well-commented HTML/CSS/JavaScript — no external libraries required.

## How to run
1. Download or clone the repository.
2. Open `index.html` in your browser (double-click or right-click → Open with → browser).
3. Click "Generate Random Puzzle" (or it will auto-generate on load).
4. Read the description and sample input, type the expected output for that input, then "Submit Answer".

## Grading mechanism
- Each puzzle includes a `sampleInput` and an `expected` value stored in the `puzzles` array (in `script.js`).
- When a user submits an answer, the app normalizes the input (trimming whitespace) and compares it exactly to
  the `expected` string. If they match, the answer is marked correct; otherwise the expected value is shown.
- The README is intentionally explicit: this tool grades *output values*, not code. This keeps the grading logic
  safe and simple while still useful for practicing algorithmic thinking.

## Extending puzzles
- Add new objects to the `puzzles` array in `script.js`. Each puzzle object should include:
  - `id` (string), `title` (string), `description` (string), `sampleInput` (string), `expected` (string),
    and optionally `explanation` (string).

## License
Open-source — feel free to fork and adapt.
