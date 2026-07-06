import { useState } from 'react';

const initialTasks = [
  { name: 'Review OS concepts', time: '09:00', reminder: true },
  { name: 'Submit assignment', time: '13:00', reminder: true },
  { name: 'Gym session', time: '18:30', reminder: false },
];

function PlannerPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState({ name: '', time: '' });

  const addTask = (event) => {
    event.preventDefault();
    if (!newTask.name.trim() || !newTask.time.trim()) return;
    setTasks([...tasks, { name: newTask.name.trim(), time: newTask.time.trim(), reminder: true }]);
    setNewTask({ name: '', time: '' });
  };

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Productivity center</p>
          <h1>Plan your day and stay on track</h1>
        </div>
      </header>

      <section className="module-grid">
        <article className="module-card">
          <h3>Add a plan</h3>
          <form className="form-card compact" onSubmit={addTask}>
            <input
              value={newTask.name}
              onChange={(event) => setNewTask({ ...newTask, name: event.target.value })}
              placeholder="Study goal"
            />
            <input
              value={newTask.time}
              onChange={(event) => setNewTask({ ...newTask, time: event.target.value })}
              placeholder="Time"
            />
            <button type="submit" className="btn btn-primary">Add task</button>
          </form>
        </article>
        <article className="module-card">
          <h3>Today’s schedule</h3>
          {tasks.map((task) => (
            <div key={`${task.name}-${task.time}`} className="task-row">
              <span>{task.name}</span>
              <strong>{task.time}</strong>
            </div>
          ))}
          <p className="muted">Reminders are enabled for all scheduled tasks.</p>
        </article>
      </section>
    </div>
  );
}

export default PlannerPage;
