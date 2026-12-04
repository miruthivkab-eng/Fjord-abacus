// Core Game Loop, Custom State Machine, Sprite Collisions & Input Controller
(() => {
  const LEVELS = window.FJORD_LEVELS;
  const AudioFX = window.FjordAudio;
  const Renderer = window.FjordRenderer;

  const STORAGE_KEY = "fjord_abacus_progress_v1";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  // HUD Elements
  const phaseSubtitle = document.getElementById("phase-subtitle");
  const chapterBadge = document.getElementById("chapter-badge");
  const objectiveText = document.getElementById("objective-text");
  const frictionPill = document.getElementById("friction-pill");
  const frictionLabel = document.getElementById("friction-label");
  const frictionBar = document.getElementById("friction-bar");
  const timerPill = document.getElementById("timer-pill");
  const timerLabel = document.getElementById("timer-label");
  const timerBar = document.getElementById("timer-bar");
  const calvingPill = document.getElementById("calving-pill");
  const calvingLabel = document.getElementById("calving-label");
  const calvingBar = document.getElementById("calving-bar");
  const movesLabel = document.getElementById("moves-label");

  // Buttons & Overlays
  const btnPhases = document.getElementById("btn-phases");
  const btnUndo = document.getElementById("btn-undo");
  const btnRestart = document.getElementById("btn-restart");
  const btnSound = document.getElementById("btn-sound");

  const overlayMenu = document.getElementById("overlay-menu");
  const overlayWin = document.getElementById("overlay-win");
  const overlayLose = document.getElementById("overlay-lose");
  const overlayPhases = document.getElementById("overlay-phases");

  const btnStart = document.getElementById("btn-start");
  const btnMenuPhases = document.getElementById("btn-menu-phases");
  const btnNextPhase = document.getElementById("btn-next-phase");
  const btnWinReplay = document.getElementById("btn-win-replay");
  const btnLoseRetry = document.getElementById("btn-lose-retry");
  const btnLosePhases = document.getElementById("btn-lose-phases");
  const btnClosePhases = document.getElementById("btn-close-phases");
  const phasesGrid = document.getElementById("phases-grid");

  const winKicker = document.getElementById("win-kicker");
  const winTitle = document.getElementById("win-title");
  const winStars = document.getElementById("win-stars");
  const winSummary = document.getElementById("win-summary");
  const winStats = document.getElementById("win-stats");
  const loseTitle = document.getElementById("lose-title");
  const loseReason = document.getElementById("lose-reason");

  let progress = loadProgress();
  let lastLayout = null;
  let canvasW = 900;
  let canvasH = 520;
  let dragState = null;

  const state = {
    status: "menu", // "menu" | "playing" | "won" | "lost"
    levelIdx: 0,
    level: LEVELS[0],
    frictionState: "high",
    frictionTimer: 0,
    ledgerTimer: 75,
    calvingTimer: 999,
    moves: 0,
    frictionFlips: 0,
    beads: [],
    icebergs: [],
    selectedBeadId: 0,
    undoStack: [],
    particles: [],
    popups: [],
    colSums: { all: [], upper: [], lower: [] },
    matchedColsPrev: new Set(),

    getSlidePreviews(bead) {
      return {
        left: computeTargetCol(bead, -1),
        right: computeTargetCol(bead, 1)
      };
    },

    isBeadInIcebergDanger(bead) {
      if (state.status !== "playing") return false;
      for (const berg of state.icebergs) {
        if (berg.col !== bead.col) continue;
        const dist = bead.row - berg.rowPos;
        if (dist >= -0.45 && dist <= 1.35) {
          return true;
        }
      }
      return false;
    }
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { stars: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function resizeCanvas() {
    const wrap = document.getElementById("stage-wrap");
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = Math.max(320, Math.floor(rect.width));
    canvasH = Math.max(240, Math.floor(rect.height));
    canvas.width = canvasW * dpr;
    canvas.height = canvasH * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function loadPhase(idx, startImmediately = true) {
    state.levelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
    const lvl = LEVELS[state.levelIdx];
    state.level = lvl;
    state.frictionState = lvl.startFriction;
    state.frictionTimer = lvl.frictionMode === "alternating" ? lvl.frictionInterval : 0;
    state.ledgerTimer = lvl.timerSeconds;
    state.calvingTimer = lvl.calvingEnabled ? lvl.calvingSeconds : 999;
    state.moves = 0;
    state.frictionFlips = 0;
    state.undoStack = [];
    state.particles = [];
    state.popups = [];
    state.matchedColsPrev = new Set();

    state.beads = lvl.beads.map((b, i) => ({
      id: i,
      row: b.row,
      col: b.col,
      animCol: b.col,
      targetCol: b.col,
      val: b.val,
      moving: false
    }));

    state.icebergs = lvl.icebergs.map((ib, idx) => ({
      id: idx,
      col: ib.col,
      speed: ib.speed,
      rowPos: -1.1 + ib.startOffset * (lvl.rows + 2.0)
    }));

    state.selectedBeadId = state.beads.length > 0 ? state.beads[0].id : null;
    recomputeSums(false);

    state.status = startImmediately ? "playing" : "menu";
    hideAllOverlays();
    if (!startImmediately) overlayMenu.classList.add("active");
    syncHUD();
  }

  function isRock(r, c) {
    return state.level.rocks.some(([rr, cc]) => rr === r && cc === c);
  }

  function isIcebergBlocking(r, c) {
    for (const berg of state.icebergs) {
      if (berg.col !== c) continue;
      if (Math.abs(berg.rowPos - r) < 0.58) return true;
    }
    return false;
  }

  function hasOtherBead(r, c, ignoreId) {
    return state.beads.some(b => b.id !== ignoreId && b.row === r && b.col === c);
  }

  function computeTargetCol(bead, dir) {
    const cols = state.level.cols;
    if (state.frictionState === "high") {
      const nc = bead.col + dir;
      if (nc < 0 || nc >= cols) return null;
      if (isRock(bead.row, nc) || hasOtherBead(bead.row, nc, bead.id) || isIcebergBlocking(bead.row, nc)) {
        return null;
      }
      return nc;
    } else {
      let nc = bead.col;
      while (true) {
        const cand = nc + dir;
        if (cand < 0 || cand >= cols) break;
        if (isRock(bead.row, cand) || hasOtherBead(bead.row, cand, bead.id) || isIcebergBlocking(bead.row, cand)) {
          break;
        }
        nc = cand;
      }
      return nc === bead.col ? null : nc;
    }
  }

  function spawnParticles(x, y, color, count = 12) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 45 + Math.random() * 110;
      state.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2 + Math.random() * 3,
        color,
        life: 0.45,
        maxLife: 0.45
      });
    }
  }

  function addPopup(text, x, y, color = "#7dd3fc") {
    state.popups.push({ text, x, y, color, life: 1.1 });
  }

  function slideSelectedBead(dir, beadOverride = null) {
    if (state.status !== "playing") return false;
    const bead = beadOverride || state.beads.find(b => b.id === state.selectedBeadId);
    if (!bead || bead.moving) return false;

    const targetCol = computeTargetCol(bead, dir);
    if (targetCol === null) {
      AudioFX.playBump();
      if (lastLayout) {
        const bx = lastLayout.colX(bead.col) + lastLayout.cell / 2;
        const by = lastLayout.rowY(bead.row) + lastLayout.cell / 2;
        spawnParticles(bx + dir * 16, by, "#fb7185", 6);
      }
      return false;
    }

    // Save undo snapshot before moving
    state.undoStack.push({
      positions: state.beads.map(b => b.col),
      moves: state.moves,
      selectedBeadId: state.selectedBeadId
    });

    bead.col = targetCol;
    bead.targetCol = targetCol;
    bead.moving = true;
    state.moves++;
    AudioFX.playSlide(state.frictionState === "zero");
    syncHUD();
    return true;
  }

  function undoMove() {
    if (state.status !== "playing" || state.undoStack.length === 0) return;
    const snap = state.undoStack.pop();
    state.beads.forEach((b, i) => {
      b.col = snap.positions[i];
      b.targetCol = snap.positions[i];
      b.animCol = snap.positions[i];
      b.moving = false;
    });
    state.moves = snap.moves;
    state.selectedBeadId = snap.selectedBeadId;
    recomputeSums(false);
    AudioFX.playSelect();
    syncHUD();
  }

  function recomputeSums(playSound = true) {
    const lvl = state.level;
    const all = new Array(lvl.cols).fill(0);
    const upper = new Array(lvl.cols).fill(0);
    const lower = new Array(lvl.cols).fill(0);

    for (const b of state.beads) {
      all[b.col] += b.val;
      if (lvl.splitRow !== null) {
        if (b.row < lvl.splitRow) upper[b.col] += b.val;
        else lower[b.col] += b.val;
      }
    }

    state.colSums = { all, upper, lower };

    // Detect newly balanced columns for audio/visual celebration
    let allBalanced = true;
    for (let c = 0; c < lvl.cols; c++) {
      const matched = lvl.splitRow !== null
        ? upper[c] === lvl.upperTargets[c] && lower[c] === lvl.lowerTargets[c]
        : all[c] === lvl.targets[c];
      if (!matched) {
        allBalanced = false;
        state.matchedColsPrev.delete(c);
      } else if (!state.matchedColsPrev.has(c)) {
        state.matchedColsPrev.add(c);
        if (playSound && state.status === "playing") {
          AudioFX.playColumnMatch();
        }
      }
    }

    if (allBalanced && state.status === "playing" && state.beads.every(b => !b.moving)) {
      triggerWin();
    }
  }

  function triggerWin() {
    state.status = "won";
    AudioFX.playWin();

    const lvl = state.level;
    let stars = 1;
    if (state.moves <= lvl.parMoves + 2 && state.ledgerTimer >= lvl.timerSeconds * 0.25) stars = 2;
    if (state.moves <= lvl.parMoves && state.ledgerTimer >= lvl.timerSeconds * 0.35) stars = 3;

    const prev = progress.stars[lvl.id] || 0;
    if (stars > prev) {
      progress.stars[lvl.id] = stars;
      saveProgress();
    }

    const isFinal = state.levelIdx === LEVELS.length - 1;
    winKicker.textContent = isFinal ? "ALL 20 PHASES CONQUERED" : `PHASE ${lvl.id} / 20 CLEARED`;
    winTitle.textContent = isFinal ? "Elder Fjord Ledger Balanced!" : `${lvl.name} Balanced!`;
    winStars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
    winSummary.textContent = isFinal
      ? "You mastered High-Friction grip, Zero-Friction black ice, split lanes, and calving iceberg surges across all 20 phases!"
      : "Column sums balanced before the ledger locked and before calving icebergs blocked the channel.";

    winStats.innerHTML = `
      <div class="res-stat"><span>MOVES</span><strong>${state.moves} (Par ${lvl.parMoves})</strong></div>
      <div class="res-stat"><span>TIME LEFT</span><strong>${state.ledgerTimer.toFixed(1)}s</strong></div>
      <div class="res-stat"><span>FRICTION SHIFTS</span><strong>${state.frictionFlips}</strong></div>
    `;

    btnNextPhase.textContent = isFinal ? "Play Again from Phase 1" : "Next Phase (Space)";
    overlayWin.classList.add("active");
    syncHUD();
  }

  function triggerLose(title, reason) {
    if (state.status !== "playing" || overlayPhases.classList.contains("active")) return;
    state.status = "lost";
    AudioFX.playLose();
    loseTitle.textContent = title;
    loseReason.textContent = reason;
    overlayLose.classList.add("active");
    syncHUD();
  }

  function hideAllOverlays() {
    overlayMenu.classList.remove("active");
    overlayWin.classList.remove("active");
    overlayLose.classList.remove("active");
    overlayPhases.classList.remove("active");
  }

  function renderPhasesDrawer() {
    phasesGrid.innerHTML = "";
    LEVELS.forEach((lvl, i) => {
      const tile = document.createElement("button");
      tile.className = "phase-tile";
      if (i === state.levelIdx) tile.classList.add("current");
      const earned = progress.stars[lvl.id] || 0;
      if (earned > 0) tile.classList.add("cleared");

      const modeTag = lvl.frictionMode === "alternating"
        ? "ALT"
        : lvl.frictionMode === "zero" ? "ZERO" : "HIGH";
      const splitTag = lvl.splitRow !== null ? " • SPLIT" : "";
      const bergTag = lvl.icebergs.length > 0 ? ` • ${lvl.icebergs.length} BERG` : "";

      tile.innerHTML = `
        <div class="phase-tile-top">
          <span>PHASE ${lvl.id}</span>
          <span class="phase-tile-stars">${"★".repeat(earned)}${"☆".repeat(3 - earned)}</span>
        </div>
        <div class="phase-tile-name">${lvl.name}</div>
        <div class="phase-tile-meta">${lvl.rows}x${lvl.cols} • ${modeTag}${splitTag}${bergTag}</div>
      `;
      tile.addEventListener("click", () => {
        loadPhase(i, true);
      });
      phasesGrid.appendChild(tile);
    });
  }

  function openPhasesDrawer() {
    renderPhasesDrawer();
    overlayPhases.classList.add("active");
  }

  function syncHUD() {
    const lvl = state.level;
    phaseSubtitle.textContent = `Phase ${lvl.id} / ${LEVELS.length} • ${lvl.name}`;
    chapterBadge.textContent = lvl.chapter.toUpperCase();
    objectiveText.textContent = lvl.description;

    frictionPill.setAttribute("data-state", state.frictionState);
    if (state.frictionState === "high") {
      frictionLabel.textContent = "HIGH FRICTION (1-Step)";
    } else {
      frictionLabel.textContent = "ZERO FRICTION (Glide)";
    }

    if (lvl.frictionMode === "alternating") {
      const pct = Math.max(0, Math.min(100, (state.frictionTimer / lvl.frictionInterval) * 100));
      frictionBar.style.width = `${pct}%`;
    } else {
      frictionBar.style.width = "100%";
    }

    timerLabel.textContent = `${Math.max(0, state.ledgerTimer).toFixed(1)}s`;
    timerBar.style.width = `${Math.max(0, (state.ledgerTimer / lvl.timerSeconds) * 100)}%`;
    timerPill.classList.toggle("danger", state.ledgerTimer <= 10);

    if (!lvl.calvingEnabled) {
      calvingLabel.textContent = "SAFE (Tutorial)";
      calvingBar.style.width = "100%";
      calvingPill.classList.remove("warning", "danger");
    } else {
      const ratio = Math.max(0, state.calvingTimer / lvl.calvingSeconds);
      calvingBar.style.width = `${ratio * 100}%`;
      if (ratio < 0.25) {
        calvingLabel.textContent = "CRITICAL JAM";
        calvingPill.classList.add("danger");
        calvingPill.classList.remove("warning");
      } else if (ratio < 0.55) {
        calvingLabel.textContent = "CLOSING IN";
        calvingPill.classList.add("warning");
        calvingPill.classList.remove("danger");
      } else {
        calvingLabel.textContent = "OPEN CHANNEL";
        calvingPill.classList.remove("warning", "danger");
      }
    }

    movesLabel.textContent = String(state.moves);
    btnUndo.disabled = state.status !== "playing" || state.undoStack.length === 0;
  }

  function update(dt, time) {
    // Update particles & popups even during end overlays
    state.particles = state.particles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      return p.life > 0;
    });
    state.popups = state.popups.filter(pop => {
      pop.y -= 26 * dt;
      pop.life -= dt;
      return pop.life > 0;
    });

    if (state.status !== "playing" || overlayPhases.classList.contains("active")) return;

    const lvl = state.level;

    // Ledger Lock timer
    state.ledgerTimer -= dt;
    if (state.ledgerTimer <= 0) {
      state.ledgerTimer = 0;
      triggerLose("Ledger Locked!", "Time expired before all fjord column sums balanced.");
      return;
    }

    // Calving Tide timer
    if (lvl.calvingEnabled) {
      state.calvingTimer -= dt;
      if (state.calvingTimer <= 0) {
        state.calvingTimer = 0;
        triggerLose("Route Blocked!", "Calving icebergs jammed the fjord channel before the ledger balanced.");
        return;
      }
    }

    // Alternating room friction
    if (lvl.frictionMode === "alternating") {
      state.frictionTimer -= dt;
      if (state.frictionTimer <= 0) {
        state.frictionTimer += lvl.frictionInterval;
        state.frictionState = state.frictionState === "high" ? "zero" : "high";
        state.frictionFlips++;
        AudioFX.playFrictionFlip(state.frictionState === "zero");
        if (lastLayout) {
          addPopup(
            state.frictionState === "zero" ? "ZERO FRICTION (GLIDE)" : "HIGH FRICTION (1-STEP)",
            canvasW / 2,
            lastLayout.originY - 62,
            state.frictionState === "zero" ? "#38bdf8" : "#fbbf24"
          );
        }
      }
    }

    // Update sliding beads + mid-slide dynamic sprite collision against drifting icebergs
    let anySettled = false;
    for (const bead of state.beads) {
      if (!bead.moving) continue;
      const dir = Math.sign(bead.targetCol - bead.animCol);
      const speed = state.frictionState === "zero" ? 13 : 9;
      const nextAnim = bead.animCol + dir * speed * dt;

      // Dynamic collision check if an iceberg enters the next cell mid-glide
      const checkCol = dir > 0 ? Math.ceil(nextAnim - 0.15) : Math.floor(nextAnim + 0.15);
      if (checkCol !== Math.round(bead.animCol) && isIcebergBlocking(bead.row, checkCol)) {
        const stopCol = checkCol - dir;
        bead.col = stopCol;
        bead.targetCol = stopCol;
        bead.animCol = stopCol;
        bead.moving = false;
        anySettled = true;
        AudioFX.playBump();
        if (lastLayout) {
          const bx = lastLayout.colX(stopCol) + lastLayout.cell / 2;
          const by = lastLayout.rowY(bead.row) + lastLayout.cell / 2;
          spawnParticles(bx + dir * 18, by, "#7dd3fc", 14);
          addPopup("ICEBERG COLLISION!", bx, by - 24, "#bae6fd");
        }
        continue;
      }

      if ((dir > 0 && nextAnim >= bead.targetCol) || (dir < 0 && nextAnim <= bead.targetCol)) {
        bead.animCol = bead.targetCol;
        bead.moving = false;
        anySettled = true;
      } else {
        bead.animCol = nextAnim;
      }
    }

    // Update calving icebergs + check stationary bead crush collisions
    const wrapMax = lvl.rows + 0.9;
    const wrapMin = -1.1;
    for (const berg of state.icebergs) {
      berg.rowPos += berg.speed * dt;
      if (berg.rowPos > wrapMax) {
        berg.rowPos = wrapMin;
      }

      // Check sprite collision with beads
      for (const bead of state.beads) {
        if (bead.row >= 0 && Math.abs(bead.animCol - berg.col) < 0.42 && Math.abs(berg.rowPos - bead.row) < 0.42) {
          if (lastLayout) {
            const bx = lastLayout.colX(berg.col) + lastLayout.cell / 2;
            const by = lastLayout.rowY(bead.row) + lastLayout.cell / 2;
            spawnParticles(bx, by, "#fb7185", 18);
          }
          triggerLose(
            "Route Blocked by Iceberg!",
            `A calving iceberg collided with counter [${bead.val}] in Column ${berg.col + 1} and blocked the channel.`
          );
          return;
        }
      }
    }

    if (anySettled) {
      recomputeSums(true);
    }

    syncHUD();
  }

  let prevTs = performance.now();
  function frame(ts) {
    const dt = Math.min(0.05, (ts - prevTs) / 1000);
    prevTs = ts;
    const timeSec = ts / 1000;

    update(dt, timeSec);
    lastLayout = Renderer.render(ctx, canvasW, canvasH, state, timeSec);
    requestAnimationFrame(frame);
  }

  // Pointer / Mouse / Touch Input
  function getCanvasCoords(evt) {
    const rect = canvas.getBoundingClientRect();
    const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  canvas.addEventListener("pointerdown", (evt) => {
    if (state.status !== "playing" || !lastLayout) return;
    const { x, y } = getCanvasCoords(evt);
    const { cell, rowY, colX } = lastLayout;

    // Check directional chips on selected bead first
    const selBead = state.beads.find(b => b.id === state.selectedBeadId);
    if (selBead && !selBead.moving) {
      const bx = colX(selBead.col) + cell / 2;
      const by = rowY(selBead.row) + cell / 2;
      const r = cell * 0.33;
      if (Math.hypot(x - (bx - r - 12), y - by) <= 15) {
        slideSelectedBead(-1, selBead);
        return;
      }
      if (Math.hypot(x - (bx + r + 12), y - by) <= 15) {
        slideSelectedBead(1, selBead);
        return;
      }
    }

    // Check click on any bead
    for (const bead of state.beads) {
      const bx = colX(bead.animCol) + cell / 2;
      const by = rowY(bead.row) + cell / 2;
      if (Math.hypot(x - bx, y - by) <= cell * 0.42) {
        state.selectedBeadId = bead.id;
        AudioFX.playSelect();
        dragState = { beadId: bead.id, startX: x, handled: false };
        return;
      }
    }

    // Check click on same row as selected bead to slide toward clicked column
    if (selBead && !selBead.moving) {
      const ry = rowY(selBead.row);
      if (y >= ry && y <= ry + cell) {
        const clickedCol = Math.floor((x - lastLayout.originX) / cell);
        if (clickedCol >= 0 && clickedCol < state.level.cols && clickedCol !== selBead.col) {
          slideSelectedBead(clickedCol < selBead.col ? -1 : 1, selBead);
        }
      }
    }
  });

  window.addEventListener("pointermove", (evt) => {
    if (!dragState || dragState.handled || state.status !== "playing") return;
    const { x } = getCanvasCoords(evt);
    const dx = x - dragState.startX;
    if (Math.abs(dx) >= 22) {
      dragState.handled = true;
      const bead = state.beads.find(b => b.id === dragState.beadId);
      if (bead) slideSelectedBead(dx > 0 ? 1 : -1, bead);
    }
  });

  window.addEventListener("pointerup", () => {
    dragState = null;
  });

  // Keyboard Controls
  function cycleBead(delta) {
    if (state.beads.length === 0) return;
    const idx = state.beads.findIndex(b => b.id === state.selectedBeadId);
    const nextIdx = (idx + delta + state.beads.length) % state.beads.length;
    state.selectedBeadId = state.beads[nextIdx].id;
    AudioFX.playSelect();
  }

  window.addEventListener("keydown", (evt) => {
    if (overlayPhases.classList.contains("active")) {
      if (evt.key === "Escape") overlayPhases.classList.remove("active");
      return;
    }

    if (evt.key === "m" || evt.key === "M") {
      toggleSound();
      return;
    }

    if (state.status === "menu") {
      if (evt.key === "Enter" || evt.key === " ") {
        evt.preventDefault();
        loadPhase(0, true);
      }
      return;
    }

    if (state.status === "won") {
      if (evt.key === "Enter" || evt.key === " ") {
        evt.preventDefault();
        goNextPhase();
      } else if (evt.key === "r" || evt.key === "R") {
        loadPhase(state.levelIdx, true);
      }
      return;
    }

    if (state.status === "lost") {
      if (evt.key === "r" || evt.key === "R" || evt.key === "Enter" || evt.key === " ") {
        evt.preventDefault();
        loadPhase(state.levelIdx, true);
      }
      return;
    }

    if (state.status !== "playing" || overlayPhases.classList.contains("active")) return;

    switch (evt.key) {
      case "ArrowLeft":
      case "a":
      case "A":
        evt.preventDefault();
        slideSelectedBead(-1);
        break;
      case "ArrowRight":
      case "d":
      case "D":
        evt.preventDefault();
        slideSelectedBead(1);
        break;
      case "ArrowUp":
      case "w":
      case "W":
        evt.preventDefault();
        cycleBead(-1);
        break;
      case "ArrowDown":
      case "s":
      case "S":
      case "Tab":
        evt.preventDefault();
        cycleBead(1);
        break;
      case "z":
      case "Z":
        evt.preventDefault();
        undoMove();
        break;
      case "r":
      case "R":
        evt.preventDefault();
        loadPhase(state.levelIdx, true);
        break;
    }
  });

  function goNextPhase() {
    if (state.levelIdx < LEVELS.length - 1) {
      loadPhase(state.levelIdx + 1, true);
    } else {
      loadPhase(0, true);
    }
  }

  function toggleSound() {
    const next = !AudioFX.isMuted();
    AudioFX.setMuted(next);
    btnSound.innerHTML = next ? "&#128263;" : "&#128266;";
  }

  // Button Bindings
  btnStart.addEventListener("click", () => loadPhase(0, true));
  btnMenuPhases.addEventListener("click", openPhasesDrawer);
  btnPhases.addEventListener("click", openPhasesDrawer);
  btnClosePhases.addEventListener("click", () => overlayPhases.classList.remove("active"));
  btnUndo.addEventListener("click", undoMove);
  btnRestart.addEventListener("click", () => loadPhase(state.levelIdx, true));
  btnSound.addEventListener("click", toggleSound);
  btnNextPhase.addEventListener("click", goNextPhase);
  btnWinReplay.addEventListener("click", () => loadPhase(state.levelIdx, true));
  btnLoseRetry.addEventListener("click", () => loadPhase(state.levelIdx, true));
  btnLosePhases.addEventListener("click", openPhasesDrawer);

  window.addEventListener("resize", resizeCanvas);

  // Boot
  resizeCanvas();
  loadPhase(0, false);
  requestAnimationFrame(frame);
})();
