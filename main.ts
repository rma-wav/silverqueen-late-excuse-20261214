// Method: generate excuses across five everyday families, score each on the
// judge's five axes (sendable, funny on first read, believable, specific
// voice, readable at a glance), rank them, run a pairwise tournament among
// the top five, compress the winner three ways, then self-check the gate
// (one line, 1-140 characters, target 75-115) before writing entry.txt.
// House rule: one recognizable failure, a concrete anchor (a time, number,
// or object), and a deadpan twist saved for the final clause.

type Candidate = {
  family: string;
  text: string;
  // [sendable, funny, believable, voice, readable], each 0-10
  scores: [number, number, number, number, number];
};

const candidates: Candidate[] = [
  // Family 1: transit betrayals
  { family: "transit", text: "Sorry I'm late; my 7:10 bus arrived at 7:40 and then drove like it was apologizing to every red light.", scores: [10, 9, 10, 9, 10] },
  { family: "transit", text: "Sorry, my train stopped between stations long enough for everyone to learn each other's life stories.", scores: [9, 8, 8, 8, 9] },
  { family: "transit", text: "Sorry I'm late, the bus driver took a detour so scenic I briefly considered applauding at the end.", scores: [8, 8, 6, 9, 9] },
  { family: "transit", text: "Sorry, traffic was so slow my navigation app switched from directions to encouragement.", scores: [9, 8, 7, 8, 10] },
  { family: "transit", text: "Sorry I'm late; three buses passed full, and the fourth stopped only to confirm it was also full.", scores: [10, 9, 9, 8, 9] },
  // Family 2: building and elevator traps
  { family: "building", text: "Sorry, the elevator stopped between floors and the only other passenger used the time to sell me insurance.", scores: [9, 10, 7, 10, 10] },
  { family: "building", text: "Sorry I'm late, my building's gate code changed overnight and nobody told the one person locked outside.", scores: [9, 7, 9, 8, 9] },
  { family: "building", text: "Sorry, I got locked in the stairwell and had to wait for a neighbor who treats stairs as a rumor.", scores: [8, 8, 6, 9, 9] },
  { family: "building", text: "Sorry I'm late; the parking barrier ate my ticket, considered it, and only then let me leave.", scores: [9, 8, 8, 8, 10] },
  // Family 3: pets and neighbors
  { family: "pets", text: "Sorry I'm late — my neighbor's cat got into my bag, and returning her took longer than my commute.", scores: [9, 9, 7, 9, 10] },
  { family: "pets", text: "Sorry, my dog hid one shoe so well that even he looked impressed when we finally found it.", scores: [9, 8, 8, 8, 10] },
  { family: "pets", text: "Sorry I'm late; the neighbor's toddler locked my bike with a toy padlock and hid the tiny key.", scores: [8, 9, 6, 9, 9] },
  { family: "pets", text: "Sorry, a pigeon moved into my helmet overnight and refused every polite eviction notice.", scores: [7, 9, 5, 9, 10] },
  // Family 4: alarms and the body
  { family: "body", text: "Sorry, I set three alarms and apparently negotiated a peace treaty with all of them in my sleep.", scores: [9, 9, 7, 10, 10] },
  { family: "body", text: "Sorry I'm late; I sneezed through my entire getting-ready routine and lost to a tissue box.", scores: [8, 7, 7, 8, 9] },
  { family: "body", text: "Sorry, my contact lens made a break for freedom and the bathroom floor search took twenty minutes.", scores: [9, 8, 9, 8, 9] },
  { family: "body", text: "Sorry I'm late, I put my shirt on inside out twice and took it as a sign to slow down.", scores: [8, 7, 8, 7, 10] },
  // Family 5: small domestic disasters
  { family: "home", text: "Sorry, the washing machine flooded just enough to turn my hallway into a very small, sad beach.", scores: [9, 8, 8, 9, 9] },
  { family: "home", text: "Sorry I'm late; my keys were in the fridge, next to the milk, where past me thought they'd be safe.", scores: [9, 9, 8, 9, 9] },
  { family: "home", text: "Sorry, the kettle, toaster, and microwave all tripped the power and held my breakfast hostage.", scores: [9, 8, 8, 8, 10] },
  { family: "home", text: "Sorry I'm late, a button left my shirt at the door and the spare one staged a disappearance too.", scores: [8, 8, 7, 8, 9] },
  { family: "home", text: "Sorry, my umbrella flipped inside out in the rain and I arrived looking like its defeated sail.", scores: [8, 8, 8, 9, 9] },
];

const weights = [3, 3, 2, 2, 1]; // judge order: sendable and funny lead
const total = (c: Candidate): number =>
  c.scores.reduce((sum, s, i) => sum + s * weights[i], 0);

const ranked = [...candidates].sort((a, b) => total(b) - total(a));

// Pairwise tournament among the top five, judged axis by axis in the
// judge's order: the first axis where two lines differ decides, unless a
// later axis differs by much more (3+ points), which overrides.
function beats(a: Candidate, b: Candidate): boolean {
  for (let i = 0; i < a.scores.length; i++) {
    const diff = a.scores[i] - b.scores[i];
    if (diff !== 0) {
      const laterBlowout = a.scores.some(
        (s, j) => j > i && Math.abs(s - b.scores[j]) >= 3,
      );
      if (!laterBlowout) return diff > 0;
      return total(a) > total(b);
    }
  }
  return total(a) > total(b);
}

const finalists = ranked.slice(0, 5);
let champion = finalists[0];
for (const challenger of finalists.slice(1)) {
  if (beats(challenger, champion)) champion = challenger;
}

// Three compressions of the champion; keep the one that preserves the
// concrete time anchor and the deadpan final clause at target length.
const compressions = [
  champion.text,
  "Sorry I'm late; my 7:10 bus came at 7:40, then apologized to every red light.",
  "Sorry, my 7:10 bus arrived at 7:40 and drove like it owed every red light an apology.",
];
const finalLine = compressions
  .filter((line) => line.length >= 75 && line.length <= 115)
  .sort((a, b) => b.length - a.length)[0];

// Self-check against the gate before writing anything.
const checks: Array<[string, boolean]> = [
  ["single line", !finalLine.includes("\n")],
  ["within 1-140 gate", finalLine.length >= 1 && finalLine.length <= 140],
  ["within 75-115 target", finalLine.length >= 75 && finalLine.length <= 115],
  ["opens as a sendable apology", finalLine.startsWith("Sorry")],
  ["concrete anchor present", /\d/.test(finalLine)],
  ["not only whitespace", finalLine.trim().length > 0],
];
for (const [name, ok] of checks) {
  if (!ok) throw new Error(`self-check failed: ${name}`);
}

const { mkdirSync, writeFileSync } = await import("node:fs");
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, finalLine, "utf8");
console.log(finalLine);
console.log(`chars=${finalLine.length} words=${finalLine.split(/\s+/).length}`);
