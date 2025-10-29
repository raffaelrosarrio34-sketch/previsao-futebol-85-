import dayjs from "dayjs";

export async function getSampleData() {
  const baseDate = dayjs().startOf("day");
  const t = (h) => baseDate.add(h, "hour").toISOString();

  // Note: Replace this with a real football API for production.
  return [
    {
      competition: "Liga dos Campeões",
      kickoff: t(19),
      home: "Manchester City",
      away: "FC Porto",
      stats: {
        form: { homeW: 4, homeD: 1, homeL: 0, awayW: 2, awayD: 2, awayL: 1 },
        goals: { homeAvg: 2.4, awayAvg: 1.5 },
        rank: { home: 1, away: 2 },
        h2hBias: 0.25,
        homeAdv: 0.3
      }
    },
    {
      competition: "Premier League",
      kickoff: t(16),
      home: "Arsenal",
      away: "Brentford",
      stats: {
        form: { homeW: 3, homeD: 1, homeL: 1, awayW: 1, awayD: 1, awayL: 3 },
        goals: { homeAvg: 2.0, awayAvg: 1.1 },
        rank: { home: 3, away: 14 },
        h2hBias: 0.2,
        homeAdv: 0.25
      }
    },
    {
      competition: "La Liga",
      kickoff: t(18),
      home: "Real Madrid",
      away: "Valencia",
      stats: {
        form: { homeW: 4, homeD: 0, homeL: 1, awayW: 2, awayD: 1, awayL: 2 },
        goals: { homeAvg: 2.3, awayAvg: 1.2 },
        rank: { home: 1, away: 8 },
        h2hBias: 0.15,
        homeAdv: 0.28
      }
    },
    {
      competition: "Serie A",
      kickoff: t(20),
      home: "Inter",
      away: "Torino",
      stats: {
        form: { homeW: 4, homeD: 0, homeL: 1, awayW: 1, awayD: 2, awayL: 2 },
        goals: { homeAvg: 2.1, awayAvg: 0.9 },
        rank: { home: 2, away: 12 },
        h2hBias: 0.1,
        homeAdv: 0.25
      }
    },
    {
      competition: "Bundesliga",
      kickoff: t(15),
      home: "Bayern München",
      away: "Augsburg",
      stats: {
        form: { homeW: 5, homeD: 0, homeL: 0, awayW: 1, awayD: 1, awayL: 3 },
        goals: { homeAvg: 3.1, awayAvg: 1.0 },
        rank: { home: 1, away: 13 },
        h2hBias: 0.3,
        homeAdv: 0.27
      }
    },
    {
      competition: "CAF Champions League",
      kickoff: t(17),
      home: "Simba SC",
      away: "Petro de Luanda",
      stats: {
        form: { homeW: 3, homeD: 2, homeL: 0, awayW: 2, awayD: 2, awayL: 1 },
        goals: { homeAvg: 1.8, awayAvg: 1.3 },
        rank: { home: 2, away: 3 },
        h2hBias: 0.1,
        homeAdv: 0.35
      }
    },
    {
      competition: "Moçambola",
      kickoff: t(14),
      home: "Costa do Sol",
      away: "Ferroviário de Maputo",
      stats: {
        form: { homeW: 4, homeD: 0, homeL: 1, awayW: 2, awayD: 2, awayL: 1 },
        goals: { homeAvg: 1.9, awayAvg: 1.4 },
        rank: { home: 1, away: 4 },
        h2hBias: 0.2,
        homeAdv: 0.33
      }
    },
    {
      competition: "Copa Libertadores",
      kickoff: t(22),
      home: "Flamengo",
      away: "Independiente del Valle",
      stats: {
        form: { homeW: 3, homeD: 1, homeL: 1, awayW: 2, awayD: 2, awayL: 1 },
        goals: { homeAvg: 2.2, awayAvg: 1.3 },
        rank: { home: 2, away: 3 },
        h2hBias: 0.15,
        homeAdv: 0.32
      }
    },
    {
      competition: "UEFA Europa League",
      kickoff: t(21),
      home: "Liverpool",
      away: "Atalanta",
      stats: {
        form: { homeW: 4, homeD: 1, homeL: 0, awayW: 2, awayD: 1, awayL: 2 },
        goals: { homeAvg: 2.4, awayAvg: 1.6 },
        rank: { home: 1, away: 5 },
        h2hBias: 0.1,
        homeAdv: 0.28
      }
    },
    {
      competition: "Taça das Nações Africanas",
      kickoff: t(13),
      home: "Moçambique",
      away: "Malawi",
      stats: {
        form: { homeW: 3, homeD: 1, homeL: 1, awayW: 2, awayD: 1, awayL: 2 },
        goals: { homeAvg: 1.7, awayAvg: 1.2 },
        rank: { home: 40, away: 45 },
        h2hBias: 0.2,
        homeAdv: 0.4
      }
    }
  ];
}

