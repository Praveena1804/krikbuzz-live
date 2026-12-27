import cors from "cors";
import express from "express";
import helmet from "helmet";
import { isDatabaseReady } from "./database/connection";

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
}));
app.use(express.json());

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.get("/health/ready", (_request, response) => {
  const database = isDatabaseReady() ? "connected" : "disconnected";

  if (database === "disconnected") {
    response.status(503).json({ status: "not_ready", database });
    return;
  }

  response.status(200).json({ status: "ready", database });
});

app.get("/matches", (_request, response) => {
  response.status(200).json([
    {
      id: "1",
      series: "ICC CHAMPIONS TROPHY",
      status: "LIVE",
      venue: "Dubai International Stadium",
      teamA: { name: "India", code: "IND", score: "205/3", overs: "32.4" },
      teamB: { name: "New Zealand", code: "NZ", score: "Yet to bat", overs: "" },
      result: "India elected to bat",
      winProbability: 68,
      batters: [
        { name: "Virat Kohli", runs: 84, balls: 91, fours: 7, sixes: 1, onStrike: true },
        { name: "KL Rahul", runs: 32, balls: 28, fours: 3, sixes: 0, onStrike: false },
      ],
      bowler: { name: "Matt Henry", overs: "7.4", runs: 42, wickets: 1 },
      recentOvers: ["1", "4", "0", "W", "2", "6"],
    },
    {
      id: "2",
      series: "THE ASHES",
      status: "LIVE",
      venue: "Lord's Cricket Ground",
      teamA: { name: "Australia", code: "AUS", score: "146/5", overs: "38.2" },
      teamB: { name: "England", code: "ENG", score: "Yet to bat", overs: "" },
      result: "Australia elected to bat",
      winProbability: 54,
      batters: [
        { name: "Alex Carey", runs: 41, balls: 52, fours: 4, sixes: 0, onStrike: true },
        { name: "Mitchell Starc", runs: 8, balls: 11, fours: 1, sixes: 0, onStrike: false },
      ],
      bowler: { name: "Mark Wood", overs: "8.0", runs: 31, wickets: 2 },
      recentOvers: ["0", "1", "1", "4", "0", "2"],
    },
    {
      id: "3",
      series: "SRI LANKA TOUR",
      status: "RESULT",
      venue: "Galle International Stadium",
      teamA: { name: "Sri Lanka", code: "SL", score: "312", overs: "50.0" },
      teamB: { name: "South Africa", code: "SA", score: "306/8", overs: "50.0" },
      result: "Sri Lanka won by 6 runs",
      winProbability: 100,
      batters: [],
      bowler: null,
      recentOvers: [],
    },
  ]);
});

export default app;

