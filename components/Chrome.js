import Logo from './Logo';
import { site } from '../lib/supabase';

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="/" aria-label="Wakt home">
          <Logo />
          <span>Wakt</span>
        </a>
        <nav className="nav-links" aria-label="Main">
          <a href="/#features">Reminders</a>
          <a href="/#ai">AI coach</a>
          <a href="/#share">Sharing</a>
          <a href="/#faq">FAQ</a>
        </nav>
        {site.play ? (
          <a className="btn sm" href={site.play}>
            Get the app
          </a>
        ) : (
          <span className="btn sm soon">Coming soon</span>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div className="brand">
          <Logo size={24} />
          <span>Wakt</span>
        </div>
        <p className="dim foot-tag">AI planner and alarm clock for people who sleep through things.</p>
        <nav className="foot-links" aria-label="Footer">
          <a href="/privacy">Privacy policy</a>
          <a href="/delete-account">Delete your account</a>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        </nav>
        <p className="fine">&copy; {new Date().getFullYear()} Wakt</p>
      </div>
    </footer>
  );
}

export function PlayButton({ big }) {
  const cls = `btn play${big ? ' lg' : ''}`;
  const icon = (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3.2v17.6c0 .8.9 1.3 1.6.9l14.6-8.8c.7-.4.7-1.4 0-1.8L6.6 2.3C5.9 1.9 5 2.4 5 3.2z" fill="currentColor" />
    </svg>
  );
  return site.play ? (
    <a className={cls} href={site.play}>
      {icon}
      Get it on Google Play
    </a>
  ) : (
    <span className={`${cls} soon`}>
      {icon}
      Coming soon to Google Play
    </span>
  );
}
