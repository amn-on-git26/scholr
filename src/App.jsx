import { useEffect, useMemo, useState } from 'react';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import FeedPage from './pages/FeedPage';
import PlannerPage from './pages/PlannerPage';
import CareerPage from './pages/CareerPage';
import DashboardPage from './pages/DashboardPage';
import CommunityPage from './pages/CommunityPage';
import CreatePostPage from './pages/CreatePostPage';
import FocusPage from './pages/FocusPage';
import StudySpacePage from './pages/StudySpacePage';
import NotificationsPage from './pages/NotificationsPage';
import { communityPosts as initialPosts } from './data/mockData';

const navItems = [
  { id: 'home', label: 'Home', component: HomePage },
  { id: 'dashboard', label: 'Dashboard', component: DashboardPage },
  { id: 'community', label: 'Community', component: CommunityPage },
  { id: 'create-post', label: 'Create Post', component: CreatePostPage },
  { id: 'feed', label: 'Feed', component: FeedPage },
  { id: 'planner', label: 'Planner', component: PlannerPage },
  { id: 'focus', label: 'Focus', component: FocusPage },
  { id: 'study-space', label: 'Study Space', component: StudySpacePage },
  { id: 'notifications', label: 'Alerts', component: NotificationsPage },
  { id: 'career', label: 'Career', component: CareerPage },
];

function App() {
  const [activePage, setActivePage] = useState('home');
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('scholr-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem('scholr-posts');
    return savedPosts ? JSON.parse(savedPosts) : initialPosts;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('scholr-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('scholr-user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('scholr-posts', JSON.stringify(posts));
  }, [posts]);

  const ActiveComponent = useMemo(() => {
    if (!user) {
      return () => <AuthPage onLogin={setUser} />;
    }

    return navItems.find((item) => item.id === activePage)?.component ?? DashboardPage;
  }, [activePage, user]);

  const renderPage = () => {
    if (!user) {
      return <AuthPage onLogin={setUser} />;
    }

    if (activePage === 'dashboard') {
      return <DashboardPage user={user} postCount={posts.filter((post) => post.author === user?.name).length} />;
    }

    if (activePage === 'community') {
      return <CommunityPage posts={posts} user={user} />;
    }

    if (activePage === 'create-post') {
      return <CreatePostPage user={user} onAddPost={(newPost) => setPosts([newPost, ...posts])} />;
    }

    if (activePage === 'feed') {
      return <FeedPage />;
    }

    if (activePage === 'planner') {
      return <PlannerPage />;
    }

    if (activePage === 'focus') {
      return <FocusPage />;
    }

    if (activePage === 'study-space') {
      return <StudySpacePage />;
    }

    if (activePage === 'notifications') {
      return <NotificationsPage />;
    }

    if (activePage === 'career') {
      return <CareerPage />;
    }

    return <HomePage />;
  };

  return (
    <div className="app-shell">
      {user && (
        <nav className="top-nav" aria-label="Primary navigation">
          <a
            className="brand"
            href="#"
            onClick={(event) => {
              event.preventDefault();
              setActivePage('home');
            }}
          >
            Scholr
          </a>
          <div className="nav-links">
            {navItems.map((item) => (
              <a
                key={item.id}
                href="#"
                className={item.id === activePage ? 'nav-link active' : 'nav-link'}
                onClick={(event) => {
                  event.preventDefault();
                  setActivePage(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
      {renderPage()}
    </div>
  );
}

export default App;
