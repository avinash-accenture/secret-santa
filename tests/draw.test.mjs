// Tests the draw and link code straight out of index.html.
// Run with: npm test   (Node 18+)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const grab = name => {
  const m = html.match(new RegExp(`function ${name}\\([\\s\\S]*?\\n}`));
  if (!m) throw new Error(`function ${name} not found in index.html`);
  return m[0];
};
const KEY = html.match(/const KEY = ("[^"]*");/)[1];
const { enc, dec, solve } = new Function(
  `const KEY = ${KEY};\n${grab("enc")}\n${grab("dec")}\n${grab("shuffle")}\n${grab("solve")}\nreturn { enc, dec, solve };`
)();

const group = fams => fams.flatMap((f, fi) => f.map(n => ({ n, f: fi })));

function check(ps, asg, noSwap) {
  const taken = new Set();
  ps.forEach((p, i) => {
    const r = asg[i];
    assert.notEqual(r, undefined, `${p.n} got nobody`);
    assert.notEqual(r, i, `${p.n} drew themselves`);
    assert.notEqual(ps[r].f, p.f, `${p.n} drew family member ${ps[r].n}`);
    assert.ok(!taken.has(r), `${ps[r].n} was drawn twice`);
    if (noSwap) assert.notEqual(asg[r], i, `${p.n} and ${ps[r].n} drew each other`);
    taken.add(r);
  });
}

test("adults: nobody draws themselves, their family, or a swap", () => {
  const ps = group([["Raj", "Priya"], ["Imran", "Sara"], ["Mark", "Lisa"], ["Maya"]]);
  for (let t = 0; t < 500; t++) check(ps, solve(ps, true), true);
});

test("kids: siblings never draw each other", () => {
  const ps = group([["Aarav", "Anaya"], ["Zayn"], ["Ella", "Noah"]]);
  for (let t = 0; t < 500; t++) check(ps, solve(ps, true), true);
});

test("impossible draw returns null", () => {
  const ps = group([["A", "B", "C"], ["D"]]);
  assert.equal(solve(ps, false), null);
});

test("links round-trip and use only letters and digits", () => {
  const fields = ["Aarav", "Zoë Müller", "₹1,000", "25 December", "Family Secret Santa"];
  const h = enc(fields);
  assert.match(h, /^[0-9a-f]+$/);
  assert.deepEqual(dec(h), fields);
});

test("damaged links are rejected", () => {
  const h = enc(["A", "B", "", "", ""]);
  assert.equal(dec(h.slice(0, -2) + (h.endsWith("00") ? "11" : "00")), null);
  assert.equal(dec("nothex"), null);
});
