const opportunities = [
  'Resume builder with ATS feedback',
  'Internship recommendations based on skills',
  'Mock interviews and coding challenge suggestions',
];

const highlights = [
  'Share your project portfolio with recruiters',
  'Follow curated placement opportunities for your branch',
  'Practice with company-style interview prompts',
];

function CareerPage() {
  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Career hub</p>
          <h1>Build momentum for your next opportunity</h1>
        </div>
      </header>

      <section className="module-grid">
        <article className="module-card">
          <h3>Placement toolkit</h3>
          <ul>
            {opportunities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="module-card">
          <h3>What recruiters see</h3>
          <ul>
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}

export default CareerPage;
