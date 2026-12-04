const fs = require("fs");
const path = require("path");
const vm = require("vm");

const levelsCode = fs.readFileSync(path.join(__dirname, "..", "js", "levels.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(levelsCode, sandbox);
const levels = sandbox.window.FJORD_LEVELS;

if (!Array.isArray(levels) || levels.length !== 20) {
  console.error(`Expected 20 levels, got ${levels ? levels.length : 0}`);
  process.exit(1);
}

function isGoal(level, positions) {
  const cols = level.cols;
  if (level.splitRow !== null) {
    const up = new Array(cols).fill(0);
    const low = new Array(cols).fill(0);
    for (let i = 0; i < level.beads.length; i++) {
      const r = level.beads[i].row;
      const c = positions[i];
      const v = level.beads[i].val;
      if (r < level.splitRow) up[c] += v;
      else low[c] += v;
    }
    return up.every((s, c) => s === level.upperTargets[c]) &&
           low.every((s, c) => s === level.lowerTargets[c]);
  } else {
    const sum = new Array(cols).fill(0);
    for (let i = 0; i < level.beads.length; i++) {
      sum[positions[i]] += level.beads[i].val;
    }
    return sum.every((s, c) => s === level.targets[c]);
  }
}

function stepBead(level, positions, beadIdx, dir, mode) {
  const row = level.beads[beadIdx].row;
  const col = positions[beadIdx];
  const rockSet = new Set(level.rocks.filter(([r]) => r === row).map(([, c]) => c));
  const occSet = new Set();
  for (let i = 0; i < positions.length; i++) {
    if (i !== beadIdx && level.beads[i].row === row) occSet.add(positions[i]);
  }

  if (mode === "high") {
    const nc = col + dir;
    if (nc < 0 || nc >= level.cols || rockSet.has(nc) || occSet.has(nc)) return null;
    const next = positions.slice();
    next[beadIdx] = nc;
    return next;
  } else {
    let nc = col;
    while (true) {
      const candidate = nc + dir;
      if (candidate < 0 || candidate >= level.cols || rockSet.has(candidate) || occSet.has(candidate)) {
        break;
      }
      nc = candidate;
    }
    if (nc === col) return null;
    const next = positions.slice();
    next[beadIdx] = nc;
    return next;
  }
}

function solveLevel(level) {
  const init = level.beads.map(b => b.col);
  // Check structural validity first
  const totalBeadVal = level.beads.reduce((a, b) => a + b.val, 0);
  if (level.splitRow !== null) {
    const upVal = level.beads.filter(b => b.row < level.splitRow).reduce((a, b) => a + b.val, 0);
    const lowVal = level.beads.filter(b => b.row >= level.splitRow).reduce((a, b) => a + b.val, 0);
    const upTarget = level.upperTargets.reduce((a, b) => a + b, 0);
    const lowTarget = level.lowerTargets.reduce((a, b) => a + b, 0);
    if (upVal !== upTarget || lowVal !== lowTarget) {
      return { ok: false, reason: `Sum mismatch: upper ${upVal}!=${upTarget} or lower ${lowVal}!=${lowTarget}` };
    }
  } else {
    const targetSum = level.targets.reduce((a, b) => a + b, 0);
    if (totalBeadVal !== targetSum) {
      return { ok: false, reason: `Sum mismatch: beads ${totalBeadVal} != targets ${targetSum}` };
    }
  }

  for (const [r, c] of level.rocks) {
    if (r < 0 || r >= level.rows || c < 0 || c >= level.cols) {
      return { ok: false, reason: `Rock out of bounds (${r},${c})` };
    }
    if (level.beads.some(b => b.row === r && b.col === c)) {
      return { ok: false, reason: `Bead overlaps rock at (${r},${c})` };
    }
  }

  const seenCells = new Set();
  for (const b of level.beads) {
    const key = `${b.row},${b.col}`;
    if (seenCells.has(key)) return { ok: false, reason: `Duplicate bead at (${key})` };
    seenCells.add(key);
  }

  if (isGoal(level, init)) {
    return { ok: false, reason: "Level starts already solved!" };
  }

  // BFS in allowed friction modes
  const modes = level.frictionMode === "alternating"
    ? ["high", "zero"]
    : [level.frictionMode];

  const queue = [{ pos: init, dist: 0, path: [] }];
  const visited = new Set([init.join(",")]);

  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.dist > 25) continue;

    for (let i = 0; i < level.beads.length; i++) {
      for (const dir of [-1, 1]) {
        for (const mode of modes) {
          const next = stepBead(level, cur.pos, i, dir, mode);
          if (!next) continue;
          const k = next.join(",");
          if (visited.has(k)) continue;
          const nextPath = cur.path.concat([`b${i}${dir > 0 ? "R" : "L"}(${mode[0]})`]);
          if (isGoal(level, next)) {
            return { ok: true, minMoves: cur.dist + 1, samplePath: nextPath, solvedPos: next };
          }
          visited.add(k);
          queue.push({ pos: next, dist: cur.dist + 1, path: nextPath });
        }
      }
    }
  }

  return { ok: false, reason: `Unreachable target in mode=${level.frictionMode}` };
}

let failures = 0;
for (const lvl of levels) {
  const res = solveLevel(lvl);
  if (!res.ok) {
    failures++;
    console.error(`[FAIL] Phase ${lvl.id} (${lvl.name}): ${res.reason}`);
  } else {
    console.log(`[PASS] Phase ${String(lvl.id).padStart(2, "0")} | ${lvl.name.padEnd(26)} | minMoves=${res.minMoves} (par=${lvl.parMoves}) | path: ${res.samplePath.join(" -> ")}`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} phase(s) failed verification!`);
  process.exit(1);
} else {
  console.log("\nAll 20 phases passed verification!");
}
