const modules = [
  {
    title: 'Social & Collaboration',
    description: 'A LinkedIn-style student network with posts, followings, and project communities.',
  },
  {
    title: 'Notes & Resources',
    description: 'Centralized notes, PYQs, labs, assignments, and smart recommendations.',
  },
  {
    title: 'Productivity & AI Assistant',
    description: 'Planner, reminders, focus mode, and AI help for roadmaps and interview prep.',
  },
  {
    title: 'Career & Fun Zone',
    description: 'Placement prep, portfolio tools, coding games, streaks, and a vibrant student community.',
  },
];

const stats = [
  { value: '10+', label: 'student-focused modules' },
  { value: '24/7', label: 'AI support for study help' },
  { value: '1', label: 'unified ecosystem for growth' },
];

function HomePage() {
  return (
    <div className="page-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Scholr • The Complete Student Ecosystem</p>
          <h1>Learn, connect, collaborate, and grow in one place.</h1>
          <p className="lead">
            Scholr brings networking, notes, productivity, AI guidance, career prep, and play into a single experience built for students.
          </p>
          <div className="actions">
            <a href="#modules" className="btn btn-primary">
              Explore the platform
            </a>
            <a href="#highlights" className="btn btn-secondary">
              See what makes it special
            </a>
          </div>
        </div>
        <div className="hero-card" aria-label="Scholr highlights">
          <h2>Why students love Scholr</h2>
          <ul>
            <li>Smart study planner and reminders</li>
            <li>Real-time collaboration and communities</li>
            <li>Career-ready resumes and placement tools</li>
            <li>Games, streaks, and healthy engagement</li>
          </ul>
        </div>
      </header>

      <main>
        <section className="stats" id="highlights">
          {stats.map((stat) => (
            <article key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </section>

        <section id="modules" className="modules">
          <div className="section-heading">
            <p className="eyebrow">Core modules</p>
            <h2>Everything a student needs to thrive</h2>
          </div>
          <div className="module-grid">
            {modules.map((module) => (
              <article key={module.title} className="module-card">
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
