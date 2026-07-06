import { useState } from 'react';

function CreatePostPage({ user, onAddPost }) {
  const [content, setContent] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!content.trim()) {
      setStatus('Please write something before publishing.');
      return;
    }

    const newPost = {
      id: Date.now(),
      author: user?.name || 'Student',
      role: `${user?.branch || 'Student'} • ${user?.semester || 'Unknown'}`,
      content: content.trim(),
      likes: 0,
    };

    onAddPost(newPost);
    setContent('');
    setStatus('Your post is now live in the community feed.');
  };

  return (
    <div className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">Create post</p>
          <h1>Share an update with your community</h1>
        </div>
      </header>

      <form className="form-card" onSubmit={handleSubmit}>
        <label htmlFor="post">What do you want to share?</label>
        <textarea
          id="post"
          rows="5"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write about your milestone, study plan, or question..."
        />
        <button type="submit" className="btn btn-primary">Publish post</button>
        {status && <p className="muted">{status}</p>}
      </form>
    </div>
  );
}

export default CreatePostPage;
