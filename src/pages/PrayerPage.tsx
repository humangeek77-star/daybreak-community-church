import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Lock,
  Users,
  Phone,
  CheckCircle2,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';
import './VisitorPages.css';

export const PrayerPage: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [scope, setScope] = useState<'pastors' | 'team'>('pastors');
  const [wantFollowUp, setWantFollowUp] = useState(false);
  const [requestText, setRequestText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  usePageMeta({
    title: 'Prayer Requests | Daybreak Community Church — Lapel, IN',
    description:
      'Submit a confidential prayer request to Pastor Andrew Cole and the Daybreak Community Church prayer team in Lapel, Indiana, or call (765) 534-4555.',
    canonicalPath: '/prayer',
  });

  return (
    <div className="visitor-page">
      {/* Hero */}
      <section className="visitor-hero">
        <div className="container">
          <div className="visitor-hero-inner">
            <span className="eyebrow" style={{ color: '#f3c178' }}>
              Confidential Prayer & Pastoral Care
            </span>
            <h1 className="visitor-hero-h1">How Can We Pray for You Today?</h1>
            <p className="visitor-hero-lead">
              You do not have to carry heavy burdens alone—whether or not you have ever visited
              Daybreak. Share a request confidentially with Pastor Andrew Cole and our prayer
              family, and we will stand with you in prayer this week.
            </p>
          </div>
        </div>
      </section>

      {/* Unified Two-Pane Prayer Console */}
      <section className="visitor-sec">
        <div className="container">
          <div className="visitor-two-pane">
            <div className="visitor-form-pane">
              {submitted ? (
                <div style={{ padding: '24px 8px', textAlign: 'center' }}>
                  <CheckCircle2
                    size={48}
                    style={{ color: 'var(--accent)', margin: '0 auto 14px' }}
                  />
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.7rem',
                      color: 'var(--navy-deep)',
                      marginBottom: 10,
                    }}
                  >
                    We are praying with you.
                  </h2>
                  <p
                    style={{
                      color: 'var(--ink-soft)',
                      fontSize: '0.96rem',
                      maxWidth: 460,
                      margin: '0 auto 22px',
                      lineHeight: 1.65,
                    }}
                  >
                    Your request has been received for{' '}
                    <strong>
                      {scope === 'pastors'
                        ? 'Pastor Andrew Cole & Pastoral Team Only (Confidential)'
                        : 'the Daybreak Prayer Team'}
                    </strong>
                    . If you need immediate pastoral support, please call us at{' '}
                    <a
                      href={siteConfig.contact.phoneHref}
                      style={{ color: 'var(--navy)', fontWeight: 700 }}
                    >
                      {siteConfig.contact.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setSubmitted(false);
                      setRequestText('');
                      setWantFollowUp(false);
                    }}
                  >
                    Share Another Prayer Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <span className="eyebrow">Share Your Request</span>
                  <h2 className="visitor-h2" style={{ fontSize: 'clamp(1.55rem, 2.4vw, 1.95rem)', marginBottom: 18 }}>
                    Send a Prayer Note
                  </h2>

                  <div className="form-group">
                    <label>Who should see this request?</label>
                    <div className="prayer-scope-row" role="radiogroup" aria-label="Prayer privacy">
                      <button
                        type="button"
                        className={`prayer-scope-btn${scope === 'pastors' ? ' active' : ''}`}
                        onClick={() => setScope('pastors')}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            color: 'var(--navy-deep)',
                          }}
                        >
                          <Lock size={14} /> Pastors Only
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 3 }}>
                          Kept strictly confidential with Pastor Andrew Cole
                        </div>
                      </button>

                      <button
                        type="button"
                        className={`prayer-scope-btn${scope === 'team' ? ' active' : ''}`}
                        onClick={() => setScope('team')}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 6,
                            fontWeight: 700,
                            fontSize: '0.9rem',
                            color: 'var(--navy-deep)',
                          }}
                        >
                          <Users size={14} /> Daybreak Prayer Team
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 3 }}>
                          Shared with our trusted Wednesday prayer group
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="pr-name">Your Name (or leave blank for Anonymous)</label>
                      <input
                        id="pr-name"
                        className="form-input"
                        placeholder="First name or Anonymous"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="pr-contact">Email or Phone (Optional)</label>
                      <input
                        id="pr-contact"
                        className="form-input"
                        placeholder="Only if you'd like follow-up"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="pr-text">Prayer Request</label>
                    <textarea
                      id="pr-text"
                      rows={5}
                      required
                      className="form-input"
                      placeholder="Share as much or as little as you feel comfortable sharing..."
                      value={requestText}
                      onChange={(e) => setRequestText(e.target.value)}
                    />
                  </div>

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: '0.91rem',
                      marginBottom: 22,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={wantFollowUp}
                      onChange={(e) => setWantFollowUp(e.target.checked)}
                    />
                    <span>I would appreciate a confidential call or email from a pastor</span>
                  </label>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    <HeartHandshake size={16} />
                    Submit Prayer Request
                  </button>
                </form>
              )}
            </div>

            <aside className="visitor-aside-pane" aria-label="Pastoral care and prayer groups">
              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    marginBottom: 10,
                  }}
                >
                  You Are Never Alone
                </div>
                <blockquote
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.08rem',
                    fontWeight: 600,
                    color: 'var(--navy-deep)',
                    lineHeight: 1.55,
                    margin: '0 0 8px',
                  }}
                >
                  “Do not be anxious about anything, but in every situation, by prayer and petition,
                  with thanksgiving, present your requests to God.”
                </blockquote>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent)' }}>
                  — Philippians 4:6
                </div>

                <div
                  style={{
                    marginTop: 24,
                    paddingTop: 20,
                    borderTop: '1px solid var(--border)',
                    display: 'grid',
                    gap: 14,
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--navy-deep)', fontSize: '0.94rem' }}>
                      <Clock size={15} style={{ color: 'var(--accent)' }} />
                      Wednesday Prayer & Recovery Support
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.58 }}>
                      Join prayer groups and encouraging community every Wednesday from 6:00 – 7:30
                      PM at {siteConfig.location.fullAddress}.
                    </p>
                  </div>

                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--navy-deep)', fontSize: '0.94rem' }}>
                      Need to Speak With a Pastor Right Away?
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.58 }}>
                      Call Daybreak Community Church directly or email{' '}
                      <a href={`mailto:${siteConfig.contact.email}`} style={{ color: 'var(--navy)', fontWeight: 600 }}>
                        {siteConfig.contact.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <a href={siteConfig.contact.phoneHref} className="btn btn-navy btn-sm" style={{ width: '100%' }}>
                  <Phone size={15} /> Tap to Call {siteConfig.contact.phone}
                </a>
                <Link to="/visit" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                  Plan Your Visit <ArrowRight size={14} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
