import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, CheckCircle2, MapPin, Phone, Clock, Star, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { DaybreakLogo } from './DaybreakLogo';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newsletterDone, setNewsletterDone] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  useEffect(() => {
    scrollToTop();
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="app-shell">
      <header className="site-nav">
        <div className="container site-nav-inner">
          <Link to="/" className="nav-brand" aria-label={siteConfig.name}>
            <DaybreakLogo size={48} className="nav-brand-logo-svg" />
            <span className="nav-brand-text">
              <span className="nav-brand-name">{siteConfig.shortName}</span>
              <span className="nav-brand-sub">{siteConfig.subName}</span>
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            {siteConfig.navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/watch" className="nav-live-btn">
              <span className="nav-live-ping" />
              <span>Watch Live</span>
            </Link>

            <Link to="/visit" className="btn btn-primary btn-sm nav-cta-desktop">
              Plan Your Visit
            </Link>

            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div className="mobile-drawer-backdrop" onClick={() => setMobileOpen(false)} />
          <aside className="mobile-drawer" aria-label="Mobile Navigation">
            <div className="mobile-drawer-header">
              <span className="nav-brand-name">{siteConfig.shortName}</span>
              <button
                type="button"
                className="nav-mobile-toggle"
                style={{ display: 'inline-flex' }}
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              {siteConfig.navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `mobile-drawer-link${isActive ? ' active' : ''}`
                  }
                >
                  <strong>{item.label}</strong>
                  <span>{item.description}</span>
                </NavLink>
              ))}
              {siteConfig.visitorLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `mobile-drawer-link${isActive ? ' active' : ''}`
                  }
                >
                  <strong>{item.label}</strong>
                  <span>{item.description}</span>
                </NavLink>
              ))}
            </div>

            <div style={{ marginTop: 'auto', display: 'grid', gap: 10 }}>
              <Link
                to="/visit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => setMobileOpen(false)}
              >
                Plan Your Visit
              </Link>
              <a
                href={siteConfig.contact.phoneHref}
                className="btn btn-outline btn-sm"
                style={{ width: '100%' }}
              >
                <Phone size={14} /> Call {siteConfig.contact.phone}
              </a>
            </div>
          </aside>
        </>
      )}

      <main className="app-main">{children}</main>

      <footer className="site-footer">
        <div className="container">
          {/* Global Service Schedule + Directions + Tap-to-Call Strip on EVERY Page */}
          <div className="footer-schedule-bar" aria-label="Weekly service times and church directions">
            <div className="footer-schedule-times">
              <div className="footer-schedule-item">
                <span className="footer-schedule-label">
                  <Clock size={13} /> Sunday Small Groups
                </span>
                <strong>9:00 – 9:55 AM</strong>
              </div>
              <div className="footer-schedule-item">
                <span className="footer-schedule-label">
                  <Clock size={13} /> Sunday Worship
                </span>
                <strong>10:45 AM – 12:00 PM</strong>
              </div>
              <div className="footer-schedule-item">
                <span className="footer-schedule-label">
                  <Clock size={13} /> Wednesday Classes & Kids Club
                </span>
                <strong>6:00 – 7:30 PM</strong>
              </div>
            </div>

            <div className="footer-schedule-actions">
              <a
                href={siteConfig.location.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-action-btn"
              >
                <MapPin size={14} />
                Get Directions · {siteConfig.location.street}
                <ArrowUpRight size={13} />
              </a>
              <a href={siteConfig.contact.phoneHref} className="footer-action-btn">
                <Phone size={14} />
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>

          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <DaybreakLogo size={46} />
                <div className="footer-brand-name" style={{ marginBottom: 0 }}>
                  {siteConfig.name}
                </div>
              </div>
              <p className="footer-tagline">{siteConfig.tagline}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginBottom: 12 }}>
                <a
                  href={siteConfig.googleReviews.url}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-rating-pill"
                >
                  <Star size={13} fill="currentColor" style={{ color: '#f3c178' }} />
                  <span>
                    {siteConfig.googleReviews.rating} ★ ({siteConfig.googleReviews.count} Google
                    Reviews)
                  </span>
                </a>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.84rem',
                  color: '#f3c178',
                  fontWeight: 500,
                }}
              >
                {siteConfig.location.fullAddress} ·{' '}
                <a
                  href={siteConfig.contact.phoneHref}
                  style={{ color: '#ffffff', textDecoration: 'underline' }}
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>

            <div>
              <div className="footer-col-title">First-Time Visitors</div>
              <ul className="footer-link-list">
                <li>
                  <Link to="/visit" onClick={scrollToTop}>
                    Plan Your Visit / What to Expect
                  </Link>
                </li>
                <li>
                  <Link to="/beliefs" onClick={scrollToTop}>
                    What We Believe & Story
                  </Link>
                </li>
                <li>
                  <Link to="/prayer" onClick={scrollToTop}>
                    Submit a Prayer Request
                  </Link>
                </li>
                <li>
                  <Link to="/team" onClick={scrollToTop}>
                    Meet Our Pastoral Team
                  </Link>
                </li>
                <li>
                  <Link to="/watch" onClick={scrollToTop}>
                    Watch Online Services
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">Church Life & Outreach</div>
              <ul className="footer-link-list">
                <li>
                  <Link to="/members" onClick={scrollToTop}>
                    Classes, Sports & Getting Involved
                  </Link>
                </li>
                <li>
                  <Link to="/events" onClick={scrollToTop}>
                    Upcoming Events Calendar
                  </Link>
                </li>
                <li>
                  <Link to="/donations" onClick={scrollToTop}>
                    Online Giving (PayPal)
                  </Link>
                </li>
                <li>
                  <a href={siteConfig.partners.foodPantryUrl} target="_blank" rel="noreferrer">
                    LapelFoodPantry.com
                  </a>
                </li>
                <li>
                  <a href={siteConfig.socials.facebook} target="_blank" rel="noreferrer">
                    Facebook (@lapeldaybreak)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="footer-col-title">The Daybreak Weekly</div>
              <p style={{ fontSize: '0.88rem', color: 'var(--footer-muted)', marginBottom: 8 }}>
                Receive weekly encouragement, Wednesday meal updates, and upcoming Lapel gatherings.
              </p>
              {newsletterDone ? (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    color: '#f3c178',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    marginTop: 8,
                  }}
                >
                  <CheckCircle2 size={16} /> Subscribed to weekly updates
                </div>
              ) : (
                <form
                  className="footer-newsletter-row"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setNewsletterDone(true);
                  }}
                >
                  <input
                    type="email"
                    required
                    className="footer-newsletter-input"
                    placeholder="Your email address"
                    aria-label="Email address for weekly church updates"
                  />
                  <button type="submit" className="footer-newsletter-btn">
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location.fullAddress}{' '}
              (Est. {siteConfig.established})
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
              <span>{siteConfig.motto}</span>
              <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phone}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
