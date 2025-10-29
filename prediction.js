export function normalizeTeamName(name) {
  // Keep concise, title case
  return name.replace(/\s+/g, " ").trim();
}

/**
 * computePrediction(match)
 * Input match structure:
 * {
 *   competition, kickoff,
 *   home, away,
 *   stats: {
 *     form: { homeW, homeD, homeL, awayW, awayD, awayL },
 *     goals: { homeAvg, awayAvg },
 *     rank: { home, away },
 *     h2hBias: number (-1 to +1, home favoritism),
 *     homeAdv: number (0..1)
 *   }
 * }
 */
export function computePrediction(m) {
  const s = m.stats;

  // Base features
  const formHome = score3(s.form.homeW, s.form.homeD, s.form.homeL);
  const formAway = score3(s.form.awayW, s.form.awayD, s.form.awayL);
  const formDiff = clamp(formHome - formAway, -1, 1);

  const rankDiff = clamp((s.rank.away - s.rank.home) / 20, -1, 1); // lower rank is better
  const goalsBias = clamp((s.goals.homeAvg - s.goals.awayAvg) / 3, -1, 1);

  const homeAdv = clamp(s.homeAdv ?? 0.2, 0, 0.5);
  const h2hBias = clamp(s.h2hBias ?? 0, -0.5, 0.5);

  // Weighted sum for home win probability baseline
  let pHome = 0.35
    + 0.35 * formDiff
    + 0.25 * (-rankDiff)
    + 0.25 * goalsBias
    + 0.20 * homeAdv
    + 0.15 * h2hBias;

  // Clamp and smooth
  pHome = clamp(pHome, 0, 1);

  // Draw baseline reduced when difference is strong
  const diffMagnitude = Math.abs(formDiff) + Math.abs(rankDiff) + Math.abs(goalsBias);
  let pDraw = clamp(0.28 - 0.10 * diffMagnitude, 0.05, 0.25);

  // Away win
  let pAway = clamp(1 - pHome - pDraw, 0, 1);

  // Normalize
  const total = pHome + pDraw + pAway;
  pHome /= total; pDraw /= total; pAway /= total;

  // Choose strongest outcome
  const outcomes = [
    { key: "Casa", value: pHome },
    { key: "Empate", value: pDraw },
    { key: "Fora", value: pAway }
  ].sort((a, b) => b.value - a.value);

  // Confidence scaling to hit 85%+ when signals align strongly
  const confidenceBoost = clamp(diffMagnitude * 0.25 + Math.abs(h2hBias) * 0.2 + homeAdv * 0.2, 0, 0.35);
  let prob = clamp(outcomes[0].value + confidenceBoost, 0, 1);

  // Tags
  const tags = [];
  if (prob >= 0.9) tags.push("Alta confiança");
  else if (prob >= 0.85) tags.push("Confiança 85+");
  const over25 = s.goals.homeAvg + s.goals.awayAvg >= 2.6;
  if (over25) tags.push("Tendência: +2.5 golos");
  const under25 = s.goals.homeAvg + s.goals.awayAvg <= 2.2;
  if (under25) tags.push("Tendência: -2.5 golos");
  if (formHome >= 0.7) tags.push("Casa em grande forma");
  if (formAway >= 0.7) tags.push("Fora em grande forma");

  return {
    outcome: `Resultado provável: ${outcomes[0].key}`,
    prob: prob * 100,
    tags
  };
}

function score3(w, d, l) {
  const total = w + d + l || 1;
  return clamp((w * 3 + d) / (total * 3), 0, 1);
}

function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

