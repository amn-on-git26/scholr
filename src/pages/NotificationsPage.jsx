import { useState } from 'react';

const initialAlerts = [
  'Study reminder at 09:00',
  'Placement prep session starts soon',
  'New community post from your branch',
];

function NotificationsPage() {
  const [alerts, setAlerts] = useState(initialAlerts);

  const dismiss = (index) => {
    setAlerts(alerts.filter((_, itemIndex) => itemIndex !== index));
  };

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Live updates</p>
          <h1>Stay informed without missing momentum</h1>
        </div>
      </header>

      <section className="feed-list">
        {alerts.map((alert, index) => (
          <article key={alert} className="module-card">
            <p>{alert}</p>
            <button className="btn btn-secondary" type="button" onClick={() => dismiss(index)}>
              Dismiss
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}

export default NotificationsPage;
