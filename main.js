import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import tz from "dayjs/plugin/timezone";
import { getSampleData } from "./sample-data.js";
import { computePrediction, normalizeTeamName } from "./prediction.js";

dayjs.extend(utc);
dayjs.extend(tz);

const state = {
  date: dayjs().format("YYYY-MM-DD"),
  league: "",
  minProb: 85,
  search: "",
  matches: []
};

const els = {
  date: document.getElementById("date"),
  league: document.getElementById("league"),
  minProb: document.getElementById("minProb"),
  minProbValue: document.getElementById("minProbValue"),
  search: document.getElementById("search"),
  matches: document.getElementById("matches"),
  empty: document.getElementById("empty"),
  countToday: document.getElementById("countToday"),
  avgProb: document.getElementById("avgProb"),
  maxProb: document.getElementById("maxProb")
};

init();

async function init() {
  els.date.value = state.date;
  els.minProb.value = String(state.minProb);
  els.minProbValue.textContent = `${state.minProb}%`;

  // Load initial data (could be replaced with API fetch)
  const seed = await getSampleData();
  state.matches = seed;

  // Populate league filter
  const leagues = Array.from(new Set(seed.map(m => m.competition))).sort();
  for (const l of leagues) {
    const opt = document.createElement("option");
    opt.value = l;
    opt.textContent = l;
    els.league.appendChild(opt);
  }

  bind();
  render();
}

function bind() {
  els.date.addEventListener("change", () => {
    state.date = els.date.value || dayjs().format("YYYY-MM-DD");
    render();
  });
  els.league.addEventListener("change", () => {
    state.league = els.league.value;
    render();
  });
  els.minProb.addEventListener("input", () => {
    state.minProb = Number(els.minProb.value);
    els.minProbValue.textContent = `${state.minProb}%`;
    render();
  });
  els.search.addEventListener("input", () => {
    state.search = els.search.value.trim().toLowerCase();
    render();
  });
}

function render() {
  const todayStart = dayjs(state.date).startOf("day");
  const todayEnd = dayjs(state.date).endOf("day");

  const filtered = state.matches
    .filter(m => {
      const k = dayjs(m.kickoff);
      if (!(k.isAfter(todayStart) && k.isBefore(todayEnd))) return false;
      if (state.league && m.competition !== state.league) return false;
      if (state.search) {
        const text = `${m.home} ${m.away} ${m.competition}`.toLowerCase();
        if (!text.includes(state.search)) return false;
      }
      return true;
    })
    .map(m => {
      const p = computePrediction(m);
      return { ...m, prediction: p };
    })
    .filter(m => m.prediction.prob >= state.minProb)
    .sort((a, b) => b.prediction.prob - a.prediction.prob);

  els.matches.replaceChildren();
  if (filtered.length === 0) {
    els.empty.hidden = false;
  } else {
    els.empty.hidden = true;
    for (const m of filtered) {
      els.matches.appendChild(renderCard(m));
    }
  }

  // Summary
  els.countToday.textContent = String(filtered.length);
  const avg = filtered.length
    ? (filtered.reduce((s, m) => s + m.prediction.prob, 0) / filtered.length)
    : 0;
  els.avgProb.textContent = filtered.length ? `${avg.toFixed(1)}%` : "—";
  const max = filtered.length ? Math.max(...filtered.map(m => m.prediction.prob)) : 0;
  els.maxProb.textContent = filtered.length ? `${max.toFixed(0)}%` : "—";
}

function renderCard(m) {
  const card = document.createElement("article");
  card.className = "card";
  const ko = dayjs(m.kickoff).format("DD/MM/YYYY HH:mm");

  const row = document.createElement("div");
  row.className = "row";

  const teams = document.createElement("div");
  teams.className = "teams";
  teams.innerHTML = `
    <div class="league">${m.competition}</div>
    <div class="names">${normalizeTeamName(m.home)} vs ${normalizeTeamName(m.away)}</div>
    <div class="kickoff">Início: ${ko}</div>
  `;

  const pred = document.createElement("div");
  pred.className = "pred";
  const fillWidth = `${Math.min(100, Math.max(0, m.prediction.prob))}%`;
  pred.innerHTML = `
    <div class="value">${m.prediction.prob.toFixed(0)}%</div>
    <div class="bar"><div class="fill" style="width:${fillWidth}"></div></div>
    <div class="tag">${m.prediction.outcome}</div>
  `;

  row.appendChild(teams);
  row.appendChild(pred);

  const metrics = document.createElement("div");
  metrics.className = "metrics";
  metrics.appendChild(metric("Forma (5 jogos)", `${m.stats.form.homeW}-${m.stats.form.homeD}-${m.stats.form.homeL} / ${m.stats.form.awayW}-${m.stats.form.awayD}-${m.stats.form.awayL}`));
  metrics.appendChild(metric("Golos/média", `${m.stats.goals.homeAvg.toFixed(2)} • ${m.stats.goals.awayAvg.toFixed(2)}`));
  metrics.appendChild(metric("Posição Liga", `H:${m.stats.rank.home} • A:${m.stats.rank.away}`));

  const badges = document.createElement("div");
  badges.className = "badges";
  for (const tag of m.prediction.tags) {
    const b = document.createElement("span");
    b.className = "badge";
    b.textContent = tag;
    badges.appendChild(b);
  }

  card.appendChild(row);
  card.appendChild(metrics);
  card.appendChild(badges);

  return card;
}

function metric(label, value) {
  const el = document.createElement("div");
  el.className = "metric";
  el.innerHTML = `<div class="label">${label}</div><div class="value">${value}</div>`;
  return el;
}

