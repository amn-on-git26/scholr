const studyModes = [
  { title: 'Sprint mode', detail: 'Fast revision and problem solving' },
  { title: 'Flow mode', detail: 'Deep work with zero distractions' },
  { title: 'Review mode', detail: 'Summaries and concept recall' },
];

function StudySpacePage() {
  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Study space</p>
          <h1>Switch into the mode that fits your energy</h1>
        </div>
      </header>

      <section className="module-grid">
        {studyModes.map((mode) => (
          <article key={mode.title} className="module-card">
            <h3>{mode.title}</h3>
            <p>{mode.detail}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default StudySpacePage;
