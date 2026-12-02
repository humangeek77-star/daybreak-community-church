import React from 'react';
import { Mail, Compass, Clock, Phone } from 'lucide-react';
import { teamData } from '../data/teamData';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';
import './MeetTheTeamPage.css';

export const MeetTheTeamPage: React.FC = () => {
  usePageMeta({
    title: 'Meet the Team | Daybreak Community Church — Lapel, IN',
    description:
      'Meet the pastors of Daybreak Community Church in Lapel, Indiana: Lead Pastor Andrew Cole, Youth Pastor Alex Small, and Children’s Ministries Pastor Naomi Small.',
    canonicalPath: '/team',
  });

  return (
    <div className="team-page">
      {/* 1. Magazine Editorial Masthead + Quick-Jump Directory */}
      <section className="team-masthead">
        <div className="container">
          <div className="team-masthead-grid">
            <div>
              <span className="eyebrow">{teamData.eyebrow}</span>
              <h1 className="team-display-h1">{teamData.headline}</h1>
            </div>
            <p className="team-masthead-sub">{teamData.subheadline}</p>
          </div>

          <nav className="team-jump-bar" aria-label="Jump to pastoral team member">
            {teamData.members.map((m, idx) => (
              <a href={`#${m.id}`} className="team-jump-link" key={m.id}>
                <span className="team-jump-num">0{idx + 1}</span>
                <span>{m.name}</span>
                <span style={{ fontWeight: 400, fontSize: '0.84rem', color: 'var(--muted)' }}>
                  — {m.role}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. Three Alternating Full-Width Magazine Portrait Spreads (Zero Duplicate Cards!) */}
      <section className="team-profiles-section">
        <div className="container">
          {teamData.members.map((member, idx) => (
            <article
              id={member.id}
              key={member.id}
              className={`team-profile-spread${idx % 2 === 1 ? ' reverse' : ''}`}
            >
              <div className="team-profile-photo">
                <img
                  src={member.photo}
                  alt={`${member.name}, ${member.role} at Daybreak Community Church in Lapel, Indiana`}
                />
              </div>

              <div>
                <div className="team-profile-index">
                  0{idx + 1} / {member.department}
                </div>
                <h2 className="team-profile-name">{member.name}</h2>
                <div className="team-profile-role">{member.role}</div>

                {member.featuredLead && (
                  <blockquote className="team-profile-quote">
                    “{teamData.leadLetter.quote}”
                  </blockquote>
                )}

                {member.fullBio.map((para, i) => (
                  <p className="team-profile-bio" key={i}>
                    {para}
                  </p>
                ))}

                <div className="team-profile-meta">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                    <Compass size={15} style={{ color: 'var(--accent)' }} />
                    <strong>Focus:</strong> {member.focusArea}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                    <Clock size={15} style={{ color: 'var(--accent)' }} />
                    {member.scheduleNote}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a href={`mailto:${member.email}`} className="btn btn-primary btn-sm">
                    <Mail size={15} /> Email {member.name.split(' ')[0]} ({member.email})
                  </a>
                  {member.featuredLead && (
                    <a href={siteConfig.contact.phoneHref} className="btn btn-outline btn-sm">
                      <Phone size={14} /> {siteConfig.contact.phone}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Leadership Ethos Band */}
      <section className="team-values-band">
        <div className="container">
          <span className="eyebrow">How We Serve Lapel</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.8vw, 3rem)',
              fontWeight: 500,
              marginTop: 8,
              color: 'var(--navy-deep)',
            }}
          >
            Values that shape Daybreak Community Church.
          </h2>

          <div className="team-values-grid">
            {teamData.leadershipValues.map((val) => (
              <article className="team-value-item" key={val.number}>
                <div className="team-value-num">{val.number}</div>
                <h3>{val.title}</h3>
                <p style={{ color: 'var(--ink-soft)', fontSize: '0.95rem' }}>{val.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
