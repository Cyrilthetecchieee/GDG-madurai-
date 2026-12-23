import { useEffect, useState } from 'react';
import { initSmooth, ScrollTrigger } from './lib/smooth';
import { getSession, signOut } from './lib/auth';
import Rail from './components/Rail';
import Header from './components/Header';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import Mosaic from './components/Mosaic';
import Sessions from './components/Sessions';
import Regulars from './components/Regulars';
import Club from './components/Club';
import Fifty from './components/Fifty';
import Contact from './components/Contact';
import Seam from './components/Seam';
import Login from './pages/Login';

type Route = 'home' | 'login';

function readRoute(): Route {
  if (typeof window === 'undefined') return 'home';
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  const hash = window.location.hash;
  if (cleanPath.endsWith('/login') || hash === '#/login') return 'login';
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => readRoute());
  const [session, setSession] = useState(() => getSession());

  useEffect(() => {
    const sync = () => {
      setSession(getSession());
      setRoute(readRoute());
    };
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const navigate = (path: string) => {
    if (window.location.pathname !== path || window.location.hash) {
      window.history.pushState({}, '', path);
    }
    const next: Route = path.endsWith('/login') ? 'login' : 'home';
    setRoute(next);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    if (route !== 'home') {
      document.body.classList.remove('on-green');
      return;
    }
    const stop = initSmooth();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return stop;
  }, [route]);

  if (route === 'login') {
    return (
      <>
        <Rail />
        <Login
          session={session}
          onBack={() => navigate('/')}
          onSuccess={() => {
            setSession(getSession());
            navigate('/');
          }}
          onSignOut={() => {
            signOut();
            setSession(null);
          }}
        />
      </>
    );
  }

  return (
    <>
      <Rail />
      <Header
        onNavigate={navigate}
        isAuthenticated={Boolean(session)}
        onSignOut={() => {
          signOut();
          setSession(null);
        }}
      />
      <main className="page">
        <Hero />
        <Manifesto />
        <Mosaic />
        <Sessions />
        <Seam color="#202124" variant="boil" seed={3} />
        <Regulars />
        <Seam color="#ffffff" variant="boil" seed={11} />
        <Club />
        <Fifty />
        <Contact />
      </main>
    </>
  );
}
