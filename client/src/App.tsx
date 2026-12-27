import { useEffect, useState } from "react";

type Team = { name: string; code: string; score: string; overs: string };
type Match = {
  id: string;
  series: string;
  status: "LIVE" | "RESULT";
  venue: string;
  teamA: Team;
  teamB: Team;
  result: string;
  winProbability: number;
  batters: Array<{ name: string; runs: number; balls: number; fours: number; sixes: number; onStrike: boolean }>;
  bowler: { name: string; overs: string; runs: number; wickets: number } | null;
  recentOvers: string[];
};

const tabs = ["Live", "Matches", "Series", "News"] as const;
type Tab = (typeof tabs)[number];

function App() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("Live");
  const [selectedMatch, setSelectedMatch] = useState("1");

  useEffect(() => {
    const syncTabFromHash = () => {
      const requestedTab = window.location.hash.replace("#/", "");
      const tab = tabs.find((candidate) => candidate === requestedTab);
      if (tab) {
        setActiveTab(tab);
      } else {
        setActiveTab("Live");
        window.history.replaceState(null, "", "#/Live");
      }
    };

    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  const navigate = (tab: Tab) => {
    setActiveTab(tab);
    window.history.pushState(null, "", `#/${tab}`);
  };

  useEffect(() => {
    fetch("/matches")
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data: Match[]) => setMatches(data))
      .catch(() => setMatches([
        { id: "1", series: "ICC CHAMPIONS TROPHY", status: "LIVE", venue: "Dubai International Stadium", teamA: { name: "India", code: "IND", score: "205/3", overs: "32.4" }, teamB: { name: "New Zealand", code: "NZ", score: "Yet to bat", overs: "" }, result: "India elected to bat", winProbability: 68, batters: [{ name: "Virat Kohli", runs: 84, balls: 91, fours: 7, sixes: 1, onStrike: true }, { name: "KL Rahul", runs: 32, balls: 28, fours: 3, sixes: 0, onStrike: false }], bowler: { name: "Matt Henry", overs: "7.4", runs: 42, wickets: 1 }, recentOvers: ["1", "4", "0", "W", "2", "6"] },
      ]));
  }, []);

  const match = matches.find((item) => item.id === selectedMatch) ?? matches[0];

  return (
    <div className="dashboard">
      <header className="topbar">
        <button className="brand" type="button" onClick={() => navigate("Live")}>
          <span className="brand-mark">K</span>
          <span>Krikbuzz <b>Live</b></span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          {tabs.map((tab) => (
            <button key={tab} className={activeTab === tab ? "active" : ""} type="button" onClick={() => navigate(tab)}>{tab}</button>
          ))}
        </nav>
        <button className="profile" type="button" aria-label="Open profile">AK</button>
      </header>

      <main className="content">
        {activeTab === "Matches" && (
          <section className="page-view">
            <div className="page-heading"><p>ALL FIXTURES</p><h1>Matches</h1></div>
            <div className="route-grid">
              {matches.map((item) => (
                <button className="route-card" key={item.id} type="button" onClick={() => { setSelectedMatch(item.id); navigate("Live"); }}>
                  <span className="route-card-status">{item.status}</span>
                  <h2>{item.teamA.name} <small>vs</small> {item.teamB.name}</h2>
                  <p>{item.venue}</p>
                  <div><b>{item.teamA.code} {item.teamA.score}</b><b>{item.teamB.code} {item.teamB.score}</b></div>
                </button>
              ))}
            </div>
          </section>
        )}

        {activeTab === "Series" && (
          <section className="page-view">
            <div className="page-heading"><p>TOURNAMENTS</p><h1>Series</h1></div>
            <div className="series-grid">
              {Array.from(new Set(matches.map((item) => item.series))).map((series) => (
                <article className="series-card" key={series}>
                  <span>CRICKET</span>
                  <h2>{series}</h2>
                  <p>{matches.filter((item) => item.series === series).length} match available</p>
                  <button type="button" onClick={() => navigate("Live")}>View matches</button>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === "News" && (
          <section className="page-view">
            <div className="page-heading"><p>LATEST STORIES</p><h1>Cricket News</h1></div>
            <div className="news-grid">
              {[
                ["Match Preview", "Kohli and Rahul anchor India's powerful batting total"],
                ["Analysis", "How the middle overs will shape tonight's result"],
                ["Injury Update", "Key fast bowlers ready for the final stages"],
              ].map(([category, title]) => (
                <article className="news-card" key={title}>
                  <div className="news-art"><span>KL</span></div>
                  <span>{category}</span>
                  <h2>{title}</h2>
                  <p>Read the latest updates, analysis and insight from the match centre.</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === "Live" && (
          <>
        <section className="live-intro" aria-label="Live match centre">
          <div>
            <p className="section-kicker"><span>01</span> / MATCH CENTRE</p>
            <h2>Live cricket, <em>in focus.</em></h2>
            <p className="live-intro-copy">Scores and match context from around the game.</p>
          </div>
          <div className="live-intro-meta">
            <span className="live-intro-dot" />
            <div><span>ON THE BOARD</span><strong>{String(matches.length).padStart(2, "0")} fixtures</strong></div>
          </div>
        </section>

        <section className="matches-strip" aria-label="Match selector">
          {matches.map((item) => (
            <button key={item.id} className={`match-chip ${item.id === selectedMatch ? "selected" : ""} ${item.status === "LIVE" ? "live" : "result"}`} type="button" onClick={() => setSelectedMatch(item.id)}>
              <span className="chip-meta"><b>{item.status}</b><span>{item.venue.split(" ")[0]}</span></span>
              <span className="chip-teams">
                <span><b>{item.teamA.code}</b> {item.teamA.score}</span>
                <span><b>{item.teamB.code}</b> {item.teamB.score}</span>
              </span>
            </button>
          ))}
        </section>

        {match && (
          <>
            <div className="breadcrumb"><span>{match.series}</span><b>/</b><span>{match.teamA.code} vs {match.teamB.code}</span></div>
            <section className="score-card">
              <div className="score-header">
                <div>
                  <span className="live-label"><i /> {match.status}</span>
                  <h1>{match.teamA.name} vs {match.teamB.name}</h1>
                  <p>{match.venue}</p>
                </div>
                <button className="follow-button" type="button">★ Follow</button>
              </div>
              <div className="score-grid">
                <div className="team-score batting">
                  <div className="team-name"><span className="flag">{match.teamA.code}</span><b>{match.teamA.name}</b></div>
                  <strong>{match.teamA.score}<small>{match.teamA.overs && ` / ${match.teamA.overs} OV`}</small></strong>
                </div>
                <div className="versus">vs</div>
                <div className="team-score">
                  <div className="team-name"><span className="flag neutral">{match.teamB.code}</span><b>{match.teamB.name}</b></div>
                  <strong>{match.teamB.score}<small>{match.teamB.overs && ` / ${match.teamB.overs} OV`}</small></strong>
                </div>
              </div>
              <p className="match-status">{match.result}</p>
            </section>

            {match.status === "LIVE" && (
              <section className="match-details">
                <article className="batting-panel">
                  <div className="panel-heading"><h2>Batting</h2><div><span>R</span><span>B</span><span>4s</span><span>6s</span></div></div>
                  {match.batters.map((batter) => (
                    <div className="batter-row" key={batter.name}>
                      <div className="batter-name">{batter.onStrike && <span className="strike">*</span>} {batter.name}</div>
                      <div className="batter-stats"><b>{batter.runs}</b><span>{batter.balls}</span><span>{batter.fours}</span><span>{batter.sixes}</span></div>
                    </div>
                  ))}
                </article>
                <article className="bowling-panel">
                  <div className="panel-heading"><h2>Bowling</h2></div>
                  {match.bowler && <div className="bowler-row"><span>{match.bowler.name}</span><b>{match.bowler.wickets}/{match.bowler.runs}</b><small>{match.bowler.overs} OV</small></div>}
                  <div className="recent-over"><span>This over</span><div>{match.recentOvers.map((ball, index) => <i className={ball === "W" ? "wicket" : ""} key={`${ball}-${index}`}>{ball}</i>)}</div></div>
                </article>
                <article className="probability-panel">
                  <div className="panel-heading"><h2>Win probability</h2></div>
                  <div className="probability-row"><span>{match.teamA.code}</span><b>{match.winProbability}%</b></div>
                  <div className="probability-bar"><i style={{ width: `${match.winProbability}%` }} /></div>
                  <div className="probability-row muted"><span>{match.teamB.code}</span><b>{100 - match.winProbability}%</b></div>
                </article>
              </section>
            )}
          </>
        )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;

