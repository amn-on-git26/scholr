import { dashboardCards } from '../data/mockData';

function DashboardPage({ user, postCount }) {
  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Personal dashboard</p>
          <h1>Welcome back, {user?.name || 'student'}!</h1>
        </div>
      </header>

      <section className="stats">
        {dashboardCards.map((card) => (
          <article key={card.label}>
            <strong>{card.value}</strong>
            <span>{card.label}</span>
          </article>
        ))}
        <article>
          <strong>{postCount}</strong>
          <span>Your posts</span>
        </article>
      </section>

      <section className="module-grid">
        <article className="module-card">
          <h3>Your profile</h3>
          <p>Branch: {user?.branch || 'Not added yet'}</p>
          <p>Semester: {user?.semester || 'Not added yet'}</p>
          <p>Interests: {user?.interests || 'Not added yet'}</p>
          <p>Email: {user?.email || 'Not added yet'}</p>
        </article>
        <article className="module-card">
          <h3>Community pulse</h3>
          <p>Explore trending posts, share milestones, and stay connected with your college circle.</p>
        </article>
      </section>
    </div>
  );
}

export default DashboardPage;
