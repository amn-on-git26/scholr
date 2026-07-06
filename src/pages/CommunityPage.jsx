import { useMemo } from 'react';

function CommunityPage({ posts, user }) {
  const orderedPosts = useMemo(() => [...posts].reverse(), [posts]);
  const myPosts = orderedPosts.filter((post) => post.author === user?.name);

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Community</p>
          <h1>See what your peers are sharing</h1>
        </div>
      </header>

      <section className="module-card" style={{ marginBottom: '16px' }}>
        <h3>Your posts</h3>
        {myPosts.length > 0 ? (
          myPosts.map((post) => <p key={post.id}>• {post.content}</p>)
        ) : (
          <p>No posts yet. Share your first milestone.</p>
        )}
      </section>

      <section className="feed-list">
        {orderedPosts.map((post) => (
          <article key={post.id} className="module-card">
            <h3>{post.author}</h3>
            <p className="muted">{post.role}</p>
            <p>{post.content}</p>
            <p className="muted">❤️ {post.likes} likes</p>
          </article>
        ))}
      </section>
    </div>
  );
}

export default CommunityPage;
