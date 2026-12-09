import { useState } from 'react';
import { FEATURES, LEADERBOARD, MODES, STATS } from './content.js';

const REGIONS = ['All', 'ME', 'EU', 'NA', 'APAC'];

export default function App() {
  const [mode, setMode] = useState(MODES[0].id);
  const [queued, setQueued] = useState(false);
  const [region, setRegion] = useState('All');

  const active = MODES.find((item) => item.id === mode);
  const board = LEADERBOARD.filter((player) => (region === 'All' ? true : player.region === region));

  function joinQueue() {
    setQueued(true);
    setTimeout(() => setQueued(false), 3200);
  }

  return (
    <div className="app">
      <header className="nav">
        <div className="shell nav__inner">
          <a className="brand" href="#top">
            <span className="brand__mark" aria-hidden="true">R</span>
            Redifin
          </a>
          <nav className="nav__links">
            <span className="is-active">Play</span>
            <span>Modes</span>
            <span>Ranks</span>
            <span>News</span>
          </nav>
          <button type="button" className="nav__cta">Download</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="shell hero__inner">
          <div className="hero__copy">
            <span className="pill">Season 4 · live now</span>
            <h1>
              Play <em>louder</em>.
            </h1>
            <p>
              Four modes, twelve regions, and a clock that does not care how good you were last season.
              Redifin is a competitive shooter built for short rounds and long grudges.
            </p>
            <div className="hero__actions">
              <button type="button" className="btn btn--primary" onClick={joinQueue}>
                {queued ? 'Finding a match…' : 'Play now'}
              </button>
              <a className="btn btn--ghost" href="#modes">See the modes</a>
            </div>
            <ul className="stats">
              {STATS.map((stat) => (
                <li key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__card" style={{ '--mode': active.accent }}>
            <span className="eyebrow">Selected mode</span>
            <h2>{active.name}</h2>
            <span className="hero__tag">{active.tag}</span>
            <p>{active.blurb}</p>
            <div className="queue">
              <span className="queue__dot" aria-hidden="true" />
              {queued ? 'Queued — estimating wait' : active.players}
            </div>
          </div>
        </div>
      </section>

      <main className="shell">
        <section id="modes" className="section">
          <div className="section__head">
            <h2>Pick a mode</h2>
            <span>Every mode is unlocked. No season pass, no gate.</span>
          </div>
          <div className="modes">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`mode ${mode === item.id ? 'is-active' : ''}`}
                style={{ '--mode': item.accent }}
                onClick={() => setMode(item.id)}
              >
                <span className="mode__name">{item.name}</span>
                <span className="mode__tag">{item.tag}</span>
                <span className="mode__blurb">{item.blurb}</span>
                <span className="mode__players">{item.players}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section__head">
            <h2>Leaderboard</h2>
            <div className="regions">
              {REGIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`chip ${region === item ? 'is-active' : ''}`}
                  onClick={() => setRegion(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="board">
            <div className="board__row board__row--head">
              <span>#</span>
              <span>Player</span>
              <span>Region</span>
              <span>Points</span>
              <span>Win rate</span>
            </div>
            {board.map((player) => (
              <div key={player.name} className="board__row">
                <span className="board__rank">{player.rank}</span>
                <span className="board__player">
                  <span className="avatar" aria-hidden="true">{player.name.slice(0, 2).toUpperCase()}</span>
                  {player.name}
                  <span className="board__tag">{player.tag}</span>
                </span>
                <span className="board__muted">{player.region}</span>
                <span>{player.points.toLocaleString()}</span>
                <span className="board__rate">
                  <span className="board__bar"><span style={{ width: `${player.winRate}%` }} /></span>
                  {player.winRate}%
                </span>
              </div>
            ))}
            {board.length === 0 ? <p className="empty">No ranked player in that region yet.</p> : null}
          </div>
        </section>

        <section className="features">
          {FEATURES.map((feature) => (
            <article key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </section>

        <section className="cta">
          <div>
            <h2>Season 4 ends in 19 days.</h2>
            <p>Climb now and the placement badge is yours for good.</p>
          </div>
          <button type="button" className="btn btn--primary" onClick={joinQueue}>
            {queued ? 'Finding a match…' : 'Enter the queue'}
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer__inner">
          <span>Redifin — a landing page built in React. Modes, ranks and players here are sample data.</span>
          <a href="https://github.com/abdo-alhadad/redifin">Source on GitHub</a>
        </div>
      </footer>
    </div>
  );
}
