const algorithmPosts = [
  {
    author: 'Aarav',
    role: 'Computer Science • 3rd year',
    text: 'Today I solved a sliding window problem using two pointers and it felt so much cleaner than brute force.',
  },
  {
    author: 'Meera',
    role: 'Electronics • 2nd year',
    text: 'I am revising graph concepts and building a mini DFS visualizer for better understanding.',
  },
  {
    author: 'Riya',
    role: 'IT • 4th year',
    text: 'Recursion is finally making sense after practicing backtracking patterns daily.',
  },
];

function FeedPage() {
  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Algorithm feed</p>
          <h1>Learn from the best in your community</h1>
        </div>
      </header>

      <section className="feed-list">
        {algorithmPosts.map((post) => (
          <article key={post.author} className="module-card">
            <h3>{post.author}</h3>
            <p className="muted">{post.role}</p>
            <p>{post.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default FeedPage;
