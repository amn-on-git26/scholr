import { useState } from 'react';

function FocusPage() {
  const [minutes, setMinutes] = useState(25);
  const [running, setRunning] = useState(false);

  const toggleTimer = () => {
    setRunning((value) => !value);
  };

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Deep focus</p>
          <h1>Train your attention like a pro</h1>
        </div>
      </header>

      <section className="module-grid">
        <article className="module-card">
          <h3>Focus sprint</h3>
          <p className="hero-metric">{minutes}:00</p>
          <div className="actions">
            <button className="btn btn-primary" onClick={toggleTimer} type="button">
              {running ? 'Pause' : 'Start'}
            </button>
            <button className="btn btn-secondary" onClick={() => setMinutes(25)} type="button">
              Reset
            </button>
          </div>
          <p className="muted">Built for coding blocks, revision sprints, and calm study sessions.</p>
        </article>
        <article className="module-card">
          <h3>Focus rituals</h3>
          <ul>
            <li>One task only for 25 minutes</li>
            <li>Phone away and no noise</li>
            <li>Reward yourself after each sprint</li>
          </ul>
        </article>
      </section>
    </div>
  );
}

export default FocusPage;
