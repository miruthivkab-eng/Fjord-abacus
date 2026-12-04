// 2D HTML5 Canvas Renderer for Fjord Abacus
window.FjordRenderer = (() => {
  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function computeLayout(width, height, level) {
    const padX = Math.max(48, width * 0.08);
    const padTop = level.splitRow !== null ? 88 : 76;
    const padBottom = level.splitRow !== null ? 92 : 76;

    const availW = Math.max(240, width - padX * 2);
    const availH = Math.max(180, height - padTop - padBottom);

    const splitGap = level.splitRow !== null ? 26 : 0;
    const cellW = Math.min(96, Math.floor(availW / level.cols));
    const cellH = Math.min(82, Math.floor((availH - splitGap) / level.rows));
    const cell = Math.max(44, Math.min(cellW, cellH));

    const boardW = cell * level.cols;
    const boardH = cell * level.rows + splitGap;
    const originX = Math.floor((width - boardW) / 2);
    const originY = Math.floor((height - boardH) / 2) - 6;

    function rowY(r) {
      const extra = level.splitRow !== null && r >= level.splitRow ? splitGap : 0;
      return originY + r * cell + extra;
    }

    function colX(c) {
      return originX + c * cell;
    }

    return {
      width,
      height,
      cell,
      splitGap,
      boardW,
      boardH,
      originX,
      originY,
      rowY,
      colX
    };
  }

  function drawWaterAndFjord(ctx, layout, state, time) {
    const { width, height, originX, originY, boardW, boardH } = layout;
    const isZero = state.frictionState === "zero";

    // Base glacial water gradient
    const bg = ctx.createLinearGradient(0, 0, 0, height);
    if (isZero) {
      bg.addColorStop(0, "#072033");
      bg.addColorStop(0.5, "#0a2d47");
      bg.addColorStop(1, "#061826");
    } else {
      bg.addColorStop(0, "#081826");
      bg.addColorStop(0.5, "#0e2233");
      bg.addColorStop(1, "#07131f");
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Animated fjord water currents
    ctx.save();
    ctx.strokeStyle = isZero ? "rgba(56, 189, 248, 0.12)" : "rgba(186, 230, 253, 0.07)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) {
      const baseY = ((i * 73 + time * 18) % (height + 40)) - 20;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 40) {
        const wy = baseY + Math.sin(x * 0.015 + time * 1.6 + i) * 5;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Left and Right snowy fjord cliff banks
    const cliffMargin = Math.max(18, originX - 24);
    ctx.save();
    ctx.fillStyle = "#0f1e2c";
    ctx.fillRect(0, 0, cliffMargin * 0.45, height);
    ctx.fillRect(width - cliffMargin * 0.45, 0, cliffMargin * 0.45, height);

    // Calving blockade encroachment on left/right fjord mouth if calvingEnabled
    if (state.level.calvingEnabled) {
      const ratio = 1 - Math.max(0, state.calvingTimer / state.level.calvingSeconds);
      const blockW = Math.min(originX - 18, ratio * (originX * 0.55));
      if (blockW > 2) {
        ctx.fillStyle = "rgba(186, 230, 253, 0.22)";
        ctx.strokeStyle = "rgba(125, 211, 252, 0.55)";
        ctx.lineWidth = 1.5;
        // Left creeping ice shelf
        ctx.beginPath();
        ctx.moveTo(0, originY - 20);
        ctx.lineTo(blockW, originY + boardH * 0.25);
        ctx.lineTo(blockW * 0.75, originY + boardH * 0.65);
        ctx.lineTo(blockW * 1.05, originY + boardH + 20);
        ctx.lineTo(0, originY + boardH + 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Right creeping ice shelf
        ctx.beginPath();
        ctx.moveTo(width, originY - 20);
        ctx.lineTo(width - blockW, originY + boardH * 0.3);
        ctx.lineTo(width - blockW * 0.8, originY + boardH * 0.7);
        ctx.lineTo(width - blockW * 1.05, originY + boardH + 20);
        ctx.lineTo(width, originY + boardH + 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawRigAndChannels(ctx, layout, state, time) {
    const { level } = state;
    const { cell, originX, originY, boardW, boardH, rowY, colX } = layout;
    const isZero = state.frictionState === "zero";

    // Outer glacier-floe abacus rig shadow & frame
    ctx.save();
    roundRect(ctx, originX - 14, originY - 12, boardW + 28, boardH + 24, 16);
    ctx.fillStyle = isZero ? "rgba(12, 46, 72, 0.78)" : "rgba(18, 34, 49, 0.86)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = isZero ? "rgba(56, 189, 248, 0.65)" : "rgba(251, 191, 36, 0.48)";
    ctx.stroke();

    // Subtle sheen when Zero-Friction
    if (isZero) {
      const sheenX = ((time * 90) % (boardW + 160)) - 80;
      const grad = ctx.createLinearGradient(originX + sheenX, originY, originX + sheenX + 70, originY + boardH);
      grad.addColorStop(0, "rgba(125, 211, 252, 0)");
      grad.addColorStop(0.5, "rgba(125, 211, 252, 0.09)");
      grad.addColorStop(1, "rgba(125, 211, 252, 0)");
      ctx.fillStyle = grad;
      roundRect(ctx, originX - 12, originY - 10, boardW + 24, boardH + 20, 14);
      ctx.fill();
    }

    // Iceberg patrol column trenches
    for (const berg of state.icebergs) {
      const bx = colX(berg.col);
      ctx.fillStyle = "rgba(56, 189, 248, 0.08)";
      ctx.fillRect(bx + 4, originY - 8, cell - 8, boardH + 16);
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
      ctx.lineWidth = 1;
      ctx.strokeRect(bx + 5, originY - 6, cell - 10, boardH + 12);
      ctx.restore();
    }

    // Split-lane basalt divider if splitRow !== null
    if (level.splitRow !== null) {
      const divY = originY + level.splitRow * cell + 3;
      const divH = layout.splitGap - 6;
      roundRect(ctx, originX - 8, divY, boardW + 16, divH, 6);
      ctx.fillStyle = "#1e293b";
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "700 10px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("BASALT SPLIT-LANE DIVIDER", originX + boardW / 2, divY + divH / 2);
    }

    // Draw each horizontal abacus rail & column slots
    const rockSet = new Set(level.rocks.map(([r, c]) => `${r},${c}`));
    for (let r = 0; r < level.rows; r++) {
      const ry = rowY(r);
      // Abacus rail bar
      roundRect(ctx, originX + 4, ry + cell * 0.42, boardW - 8, cell * 0.16, 6);
      ctx.fillStyle = isZero ? "#0ea5e9" : "#78553a";
      ctx.globalAlpha = isZero ? 0.35 : 0.72;
      ctx.fill();
      ctx.globalAlpha = 1;

      for (let c = 0; c < level.cols; c++) {
        const cx = colX(c);
        const pad = 5;
        roundRect(ctx, cx + pad, ry + pad, cell - pad * 2, cell - pad * 2, 9);
        if (rockSet.has(`${r},${c}`)) {
          // Basalt fjord rock reef
          ctx.fillStyle = "#334155";
          ctx.fill();
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Rock snow cap polygon
          ctx.beginPath();
          ctx.moveTo(cx + 12, ry + cell * 0.46);
          ctx.lineTo(cx + cell * 0.36, ry + 12);
          ctx.lineTo(cx + cell * 0.68, ry + 14);
          ctx.lineTo(cx + cell - 12, ry + cell * 0.48);
          ctx.closePath();
          ctx.fillStyle = "#cbd5e1";
          ctx.fill();
        } else {
          ctx.fillStyle = isZero ? "rgba(14, 116, 144, 0.22)" : "rgba(15, 23, 42, 0.48)";
          ctx.fill();
          ctx.strokeStyle = isZero ? "rgba(56, 189, 248, 0.28)" : "rgba(251, 191, 36, 0.16)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawColumnLedgers(ctx, layout, state) {
    const { level, colSums } = state;
    const { cell, originY, boardH, colX } = layout;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (level.splitRow !== null) {
      // Top: UPPER LANE LEDGER
      for (let c = 0; c < level.cols; c++) {
        const cx = colX(c) + cell / 2;
        const cur = colSums.upper[c];
        const tgt = level.upperTargets[c];
        const matched = cur === tgt;

        roundRect(ctx, colX(c) + 5, originY - 52, cell - 10, 34, 8);
        ctx.fillStyle = matched ? "rgba(16, 185, 129, 0.22)" : "rgba(15, 23, 42, 0.85)";
        ctx.fill();
        ctx.strokeStyle = matched ? "#34d399" : "rgba(125, 211, 252, 0.35)";
        ctx.lineWidth = matched ? 2 : 1;
        ctx.stroke();

        ctx.fillStyle = matched ? "#6ee7b7" : "#94a3b8";
        ctx.font = "700 9px 'Segoe UI', sans-serif";
        ctx.fillText("UPPER", cx, originY - 43);
        ctx.fillStyle = matched ? "#ecfdf5" : "#f8fafc";
        ctx.font = "800 13px 'Segoe UI', sans-serif";
        ctx.fillText(`${cur} / ${tgt}`, cx, originY - 27);
      }

      // Bottom: LOWER LANE LEDGER
      const botY = originY + boardH + 16;
      for (let c = 0; c < level.cols; c++) {
        const cx = colX(c) + cell / 2;
        const cur = colSums.lower[c];
        const tgt = level.lowerTargets[c];
        const matched = cur === tgt;

        roundRect(ctx, colX(c) + 5, botY, cell - 10, 34, 8);
        ctx.fillStyle = matched ? "rgba(16, 185, 129, 0.22)" : "rgba(15, 23, 42, 0.85)";
        ctx.fill();
        ctx.strokeStyle = matched ? "#34d399" : "rgba(125, 211, 252, 0.35)";
        ctx.lineWidth = matched ? 2 : 1;
        ctx.stroke();

        ctx.fillStyle = matched ? "#6ee7b7" : "#94a3b8";
        ctx.font = "700 9px 'Segoe UI', sans-serif";
        ctx.fillText("LOWER", cx, botY + 9);
        ctx.fillStyle = matched ? "#ecfdf5" : "#f8fafc";
        ctx.font = "800 13px 'Segoe UI', sans-serif";
        ctx.fillText(`${cur} / ${tgt}`, cx, botY + 24);
      }
    } else {
      // Standard single-ledger columns at bottom + compact target badge at top
      for (let c = 0; c < level.cols; c++) {
        const cx = colX(c) + cell / 2;
        const cur = colSums.all[c];
        const tgt = level.targets[c];
        const matched = cur === tgt;

        // Top column index label
        ctx.fillStyle = "#7dd3fc";
        ctx.font = "700 10px 'Segoe UI', sans-serif";
        ctx.fillText(`COL ${c + 1}`, cx, originY - 26);

        // Bottom ledger sum pill
        const botY = originY + boardH + 16;
        roundRect(ctx, colX(c) + 5, botY, cell - 10, 34, 8);
        ctx.fillStyle = matched ? "rgba(16, 185, 129, 0.24)" : "rgba(15, 23, 42, 0.86)";
        ctx.fill();
        ctx.strokeStyle = matched ? "#34d399" : "rgba(251, 191, 36, 0.35)";
        ctx.lineWidth = matched ? 2 : 1;
        ctx.stroke();

        ctx.fillStyle = matched ? "#6ee7b7" : "#cbd5e1";
        ctx.font = "700 9px 'Segoe UI', sans-serif";
        ctx.fillText(matched ? "BALANCED" : "SUM / TGT", cx, botY + 9);
        ctx.fillStyle = matched ? "#ecfdf5" : "#ffffff";
        ctx.font = "800 13px 'Segoe UI', sans-serif";
        ctx.fillText(`${cur} / ${tgt}`, cx, botY + 24);
      }
    }
    ctx.restore();
  }

  function drawSlidePreviews(ctx, layout, state) {
    if (state.status !== "playing" || state.selectedBeadId === null) return;
    const bead = state.beads.find(b => b.id === state.selectedBeadId);
    if (!bead || bead.moving) return;

    const previews = state.getSlidePreviews(bead);
    const { cell, rowY, colX } = layout;
    const cy = rowY(bead.row) + cell / 2;
    const startX = colX(bead.col) + cell / 2;

    ctx.save();
    for (const dir of [-1, 1]) {
      const targetCol = dir === -1 ? previews.left : previews.right;
      if (targetCol === null || targetCol === bead.col) continue;

      const endX = colX(targetCol) + cell / 2;
      ctx.strokeStyle = state.frictionState === "zero" ? "rgba(56, 189, 248, 0.7)" : "rgba(251, 191, 36, 0.75)";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(startX, cy);
      ctx.lineTo(endX, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Target ghost circle
      ctx.beginPath();
      ctx.arc(endX, cy, cell * 0.24, 0, Math.PI * 2);
      ctx.fillStyle = state.frictionState === "zero" ? "rgba(56, 189, 248, 0.18)" : "rgba(251, 191, 36, 0.18)";
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawIcebergs(ctx, layout, state, time) {
    const { cell, colX, originY, rowY } = layout;
    ctx.save();

    for (const berg of state.icebergs) {
      const bx = colX(berg.col) + cell / 2;
      // berg.rowPos spans [-1.1, level.rows + 0.9]
      const clampedRow = Math.max(0, Math.min(state.level.rows - 1, Math.floor(berg.rowPos)));
      const frac = berg.rowPos - Math.floor(berg.rowPos);
      const baseRowY = berg.rowPos < 0
        ? originY + berg.rowPos * cell
        : berg.rowPos >= state.level.rows
          ? rowY(state.level.rows - 1) + (berg.rowPos - (state.level.rows - 1)) * cell
          : rowY(clampedRow) + frac * cell;
      const by = baseRowY + cell / 2;

      const r = cell * 0.36;

      // Warning pulse ahead of iceberg
      ctx.beginPath();
      ctx.arc(bx, by + r * 0.65, r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(186, 230, 253, ${0.15 + Math.sin(time * 8) * 0.08})`;
      ctx.fill();

      // Jagged iceberg polygon
      ctx.beginPath();
      ctx.moveTo(bx, by - r);
      ctx.lineTo(bx + r * 0.85, by - r * 0.35);
      ctx.lineTo(bx + r * 0.95, by + r * 0.45);
      ctx.lineTo(bx + r * 0.3, by + r * 0.95);
      ctx.lineTo(bx - r * 0.6, by + r * 0.85);
      ctx.lineTo(bx - r * 0.95, by + r * 0.15);
      ctx.lineTo(bx - r * 0.65, by - r * 0.65);
      ctx.closePath();

      const grad = ctx.createLinearGradient(bx - r, by - r, bx + r, by + r);
      grad.addColorStop(0, "#f0f9ff");
      grad.addColorStop(0.55, "#7dd3fc");
      grad.addColorStop(1, "#0284c7");
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner crystal facet line
      ctx.beginPath();
      ctx.moveTo(bx, by - r * 0.85);
      ctx.lineTo(bx + r * 0.15, by + r * 0.1);
      ctx.lineTo(bx - r * 0.5, by + r * 0.65);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBeads(ctx, layout, state, time) {
    const { cell, rowY, colX } = layout;
    ctx.save();

    for (const bead of state.beads) {
      const bx = colX(bead.animCol) + cell / 2;
      const by = rowY(bead.row) + cell / 2;
      const r = cell * 0.33;
      const selected = bead.id === state.selectedBeadId;

      // Danger indicator if an iceberg is approaching this column within 1.4 rows
      const inDanger = state.isBeadInIcebergDanger(bead);
      if (inDanger) {
        const pulse = 0.55 + Math.sin(time * 14) * 0.45;
        ctx.beginPath();
        ctx.arc(bx, by, r + 7, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(251, 113, 133, ${pulse})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // Selection ring
      if (selected) {
        ctx.beginPath();
        ctx.arc(bx, by, r + 5, 0, Math.PI * 2);
        ctx.strokeStyle = state.frictionState === "zero" ? "#38bdf8" : "#fbbf24";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      // Drop shadow
      ctx.beginPath();
      ctx.arc(bx, by + 3, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
      ctx.fill();

      // Bead body colored by value (1..5)
      const palettes = {
        1: ["#38bdf8", "#0369a1"],
        2: ["#34d399", "#047857"],
        3: ["#fbbf24", "#b45309"],
        4: ["#a78bfa", "#6d28d9"],
        5: ["#fb7185", "#be123c"]
      };
      const [cTop, cBot] = palettes[bead.val] || ["#e2e8f0", "#475569"];
      const grad = ctx.createRadialGradient(bx - r * 0.3, by - r * 0.3, r * 0.15, bx, by, r);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.28, cTop);
      grad.addColorStop(1, cBot);

      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = selected ? "#ffffff" : "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = selected ? 2.2 : 1.3;
      ctx.stroke();

      // Value numeral
      ctx.fillStyle = "#ffffff";
      ctx.font = `800 ${Math.round(cell * 0.32)}px 'Segoe UI', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0,0,0,0.65)";
      ctx.shadowBlur = 4;
      ctx.fillText(String(bead.val), bx, by + 1);
      ctx.shadowBlur = 0;

      // On-canvas directional click buttons around selected bead
      if (selected && state.status === "playing" && !bead.moving) {
        const previews = state.getSlidePreviews(bead);
        if (previews.left !== null && previews.left !== bead.col) {
          drawDirChip(ctx, bx - r - 12, by, "◀", state.frictionState);
        }
        if (previews.right !== null && previews.right !== bead.col) {
          drawDirChip(ctx, bx + r + 12, by, "▶", state.frictionState);
        }
      }
    }
    ctx.restore();
  }

  function drawDirChip(ctx, x, y, symbol, frictionState) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(7, 19, 29, 0.9)";
    ctx.fill();
    ctx.strokeStyle = frictionState === "zero" ? "#38bdf8" : "#fbbf24";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 10px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(symbol, x, y + 0.5);
    ctx.restore();
  }

  function drawParticlesAndPopups(ctx, layout, state) {
    ctx.save();
    for (const p of state.particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const pop of state.popups) {
      ctx.globalAlpha = Math.max(0, Math.min(1, pop.life / 0.5));
      ctx.font = "800 14px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = pop.color;
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 6;
      ctx.fillText(pop.text, pop.x, pop.y);
      ctx.shadowBlur = 0;
    }
    ctx.restore();
  }

  function render(ctx, width, height, state, time) {
    const layout = computeLayout(width, height, state.level);
    drawWaterAndFjord(ctx, layout, state, time);
    drawRigAndChannels(ctx, layout, state, time);
    drawColumnLedgers(ctx, layout, state);
    drawSlidePreviews(ctx, layout, state);
    drawIcebergs(ctx, layout, state, time);
    drawBeads(ctx, layout, state, time);
    drawParticlesAndPopups(ctx, layout, state);
    return layout;
  }

  return { render, computeLayout };
})();
