// ai-shorts-formula: a rerunnable Shorts formula in one compact text.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const formula =
  'Hook (0-2s): freeze the payoff frame, caption "wait for the last second", open loop planted. Captions: word-by-word, bold center-low, highlight only numbers and verbs. Beats: re-hook at 7s and 15s with a new question, payoff at 24s loops into frame one.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${formula}\n`, 'utf8');
console.log(`ai-shorts-formula: entry.txt written (${formula.length}/280 characters)`);
