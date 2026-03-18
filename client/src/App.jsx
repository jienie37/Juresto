import { useState } from 'react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Menu from './pages/Menu';
import RecentOrders from './pages/RecentOrders';

export default function App() {
  const [authPage, setAuthPage] = useState('login'); // 'login' | 'signup'
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('juresto_token');
    const stored = localStorage.getItem('juresto_user');
    if (token && stored) {
      try { return JSON.parse(stored); } catch { return null; }
    }
    return null;
  });
  const [page, setPage] = useState('home'); // 'home' | 'menu' | 'recent'

  const handleAuthSuccess = (userData) => {
    localStorage.setItem('juresto_user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('juresto_token');
    localStorage.removeItem('juresto_user');
    setUser(null);
    setPage('home');
  };

  if (!user) {
    return authPage === 'login'
      ? <Login onSuccess={handleAuthSuccess} onGoSignup={() => setAuthPage('signup')} />
      : <Signup onSuccess={handleAuthSuccess} onGoLogin={() => setAuthPage('login')} />;
  }

  return (
    <>
      {page === 'home' && (
        <Home
          user={user}
          onOrder={() => setPage('menu')}
          onRecent={() => setPage('recent')}
          onLogout={handleLogout}
        />
      )}
      {page === 'menu' && <Menu onBack={() => setPage('home')} />}
      {page === 'recent' && <RecentOrders onBack={() => setPage('home')} />}
    </>
  );
}

