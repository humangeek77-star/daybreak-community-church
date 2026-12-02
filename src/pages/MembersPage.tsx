import React, { useState, useMemo } from 'react';
import {
  Users,
  HeartHandshake,
  MapPin,
  ExternalLink,
  Lock,
  CheckCircle2,
  X,
  Bell,
} from 'lucide-react';
import { membersData, SmallGroup, ServingTeam } from '../data/membersData';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';
import './MembersPage.css';

export const MembersPage: React.FC = () => {
  usePageMeta({
    title: 'Members, Classes & Getting Involved | Daybreak Community Church',
    description:
      'Get involved at Daybreak Community Church in Lapel, IN: Sunday Small Groups (9:00 AM), Wednesday Kids Club & Amped Teens (6:00 PM), sports ministry, and serving.',
    canonicalPath: '/members',
  });
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [dayFilter, setDayFilter] = useState<string>('All Schedules');

  const [portalSignedIn, setPortalSignedIn] = useState(false);
  const [portalEmail, setPortalEmail] = useState('');

  const [selectedGroup, setSelectedGroup] = useState<SmallGroup | null>(null);
  const [groupJoined, setGroupJoined] = useState(false);

  const [selectedTeam, setSelectedTeam] = useState<ServingTeam | null>(null);
  const [teamJoined, setTeamJoined] = useState(false);

  const [prayerOpen, setPrayerOpen] = useState(false);
  const [prayerDone, setPrayerDone] = useState(false);

  const categories = [
    'All',
    'Wednesday Classes',
    'Sports Ministry',
    'Outreach & Care',
    'Fellowship',
  ];
  const schedules = ['All Schedules', 'Wednesday', 'Weekly', 'Seasonal'];

  const filteredGroups = useMemo(() => {
    return membersData.smallGroups.filter((g) => {
      const matchCat = categoryFilter === 'All' || g.category === categoryFilter;
      const matchDay = dayFilter === 'All Schedules' || g.day === dayFilter;
      return matchCat && matchDay;
    });
  }, [categoryFilter, dayFilter]);

  const countFor = (cat: string) =>
    cat === 'All'
      ? membersData.smallGroups.length
      : membersData.smallGroups.filter((g) => g.category === cat).length;

  return (
    <div className="members-page">
      {/* 1. Clean Top Portal Strip */}
      <section className="members-topbar">
        <div className="container members-topbar-grid">
          <div style={{ maxWidth: 660 }}>
            <span className="eyebrow">
              <Users size={13} /> Daybreak Members & Community Portal
            </span>
            <h1 className="members-display-h1">Classes, Sports & Life Together.</h1>
            <p style={{ color: 'var(--ink-soft)', marginTop: 10 }}>
              Find your place in Wednesday 6:00 PM classes, join 30+ young adults in sports
              ministry, serve Lapel families, or access the Daybreak member portal.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setPrayerDone(false);
                setPrayerOpen(true);
              }}
            >
              <HeartHandshake size={16} /> Submit Prayer Request
            </button>
            <a
              href="https://www.lapeldaybreak.com/members"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Existing Wix Login <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Two-Pane Workspace: Sticky Left Rail + Clean Right Directory */}
      <section className="members-workspace">
        <div className="container members-workspace-grid">
          {/* Left Sticky Sidebar Rail */}
          <aside className="members-rail">
            <div className="members-rail-block">
              <div className="members-rail-title">Browse by Ministry</div>
              <div className="members-nav-stack" role="tablist" aria-label="Filter ministries">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`members-nav-item${categoryFilter === cat ? ' active' : ''}`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    <span>{cat === 'All' ? 'All Ministries' : cat}</span>
                    <span className="members-count-pill">{countFor(cat)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="members-rail-block">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}
              >
                <span className="members-rail-title" style={{ marginBottom: 0 }}>
                  Member Sign-In
                </span>
                <Lock size={14} style={{ color: 'var(--accent)' }} />
              </div>

              {portalSignedIn ? (
                <div style={{ fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                  <strong style={{ color: 'var(--navy)', display: 'block', marginBottom: 4 }}>
                    Request Received
                  </strong>
                  We noted <strong>{portalEmail}</strong>. You can also sign in directly at{' '}
                  <a
                    href="https://www.lapeldaybreak.com/members"
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: 'underline', color: 'var(--accent)' }}
                  >
                    lapeldaybreak.com/members
                  </a>
                  .
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setPortalSignedIn(true);
                  }}
                >
                  <input
                    type="email"
                    required
                    className="form-input"
                    style={{ marginBottom: 10 }}
                    placeholder="Member email address..."
                    value={portalEmail}
                    onChange={(e) => setPortalEmail(e.target.value)}
                  />
                  <button type="submit" className="btn btn-ink btn-sm" style={{ width: '100%' }}>
                    New / Returning Member Login
                  </button>
                </form>
              )}
            </div>

            <div className="members-rail-block">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  marginBottom: 8,
                }}
              >
                <Bell size={14} style={{ color: 'var(--accent)' }} />
                <span className="members-rail-title" style={{ marginBottom: 0 }}>
                  Family Bulletins
                </span>
              </div>
              {membersData.announcements.map((ann) => (
                <div className="members-bulletin-row" key={ann.id}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: 'var(--accent)',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                    }}
                  >
                    {ann.tag} • {ann.date}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', margin: '2px 0' }}>
                    {ann.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{ann.detail}</div>
                </div>
              ))}
            </div>
          </aside>

          {/* Right Main Directory Stream */}
          <div>
            <div className="members-pane-head">
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                  {categoryFilter === 'All' ? 'All Daybreak Ministries' : categoryFilter}
                </h2>
                <span style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                  Showing {filteredGroups.length} active opportunities in Lapel
                </span>
              </div>

              <select
                className="form-input"
                style={{ width: 'auto', minWidth: 160 }}
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value)}
                aria-label="Filter by schedule"
              >
                {schedules.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              {filteredGroups.map((group) => (
                <article className="members-list-row" key={group.id}>
                  <div className="members-schedule-col">
                    <span className="members-tag">{group.day}</span>
                    <div style={{ fontWeight: 600 }}>{group.time}</div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--muted)', marginTop: 2 }}>
                      {group.highlight || group.category}
                    </div>
                  </div>

                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.35rem',
                        color: 'var(--navy-deep)',
                        marginBottom: 4,
                      }}
                    >
                      {group.name}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--ink-soft)', marginBottom: 8 }}>
                      {group.description}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 14,
                        fontSize: '0.8rem',
                        color: 'var(--muted)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <MapPin size={13} /> {group.location}
                      </span>
                      <span>
                        Led by <strong>{group.leaders}</strong>
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setGroupJoined(false);
                      setSelectedGroup(group);
                    }}
                  >
                    Connect
                  </button>
                </article>
              ))}
            </div>

            {/* Connected 4-Step Mission Stepper */}
            <div className="members-stepper-section">
              <span className="eyebrow">Our Four-Step Pathway</span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  marginTop: 6,
                  color: 'var(--navy-deep)',
                }}
              >
                Know • Grow • Discover • Go
              </h2>

              <div className="members-stepper">
                {membersData.growthTrack.map((item) => (
                  <div className="members-step-node" key={item.step}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: 'var(--accent)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        marginBottom: 6,
                      }}
                    >
                      {item.step}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: 4 }}>
                      {item.title}
                    </h3>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: 8 }}>
                      {item.when}
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Serving Teams Ledger */}
            <div className="members-serve-ledger">
              <span className="eyebrow">Go Make a Difference</span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  margin: '6px 0 18px',
                  color: 'var(--navy-deep)',
                }}
              >
                Volunteer & Serving Teams
              </h2>

              <div style={{ borderTop: '1px solid var(--border)' }}>
                {membersData.servingTeams.map((team) => (
                  <div className="members-serve-row" key={team.id}>
                    <div style={{ maxWidth: 560 }}>
                      <strong style={{ fontSize: '1.02rem', color: 'var(--ink)' }}>
                        {team.name}
                      </strong>
                      <span
                        style={{
                          marginLeft: 10,
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: 'var(--accent)',
                        }}
                      >
                        {team.cadence}
                      </span>
                      <p style={{ fontSize: '0.88rem', color: 'var(--ink-soft)', marginTop: 3 }}>
                        {team.summary}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ink btn-sm"
                      onClick={() => {
                        setTeamJoined(false);
                        setSelectedTeam(team);
                      }}
                    >
                      Join Team
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Connect Modal */}
      {selectedGroup && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedGroup(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedGroup(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {groupJoined ? (
              <div style={{ textAlign: 'center', padding: '18px 0' }}>
                <CheckCircle2 size={48} style={{ color: 'var(--accent)', margin: '0 auto 12px' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', marginBottom: 8 }}>
                  Request Sent to {selectedGroup.leaders}!
                </h3>
                <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>
                  Thank you for connecting with <strong>{selectedGroup.name}</strong>. You can also
                  call{' '}
                  <a
                    href={siteConfig.contact.phoneHref}
                    style={{ color: 'var(--navy)', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    {siteConfig.contact.phone}
                  </a>{' '}
                  for immediate schedule info.
                </p>
                <button type="button" className="btn btn-primary" onClick={() => setSelectedGroup(null)}>
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setGroupJoined(true);
                }}
              >
                <span className="eyebrow">Get Connected at Daybreak</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', margin: '8px 0' }}>
                  {selectedGroup.name}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', marginBottom: 18 }}>
                  {selectedGroup.day} • {selectedGroup.time} • {selectedGroup.location}
                </p>
                <div className="form-group">
                  <label>Your Name</label>
                  <input className="form-input" required placeholder="Alex Morgan" />
                </div>
                <div className="form-group">
                  <label>Email or Phone</label>
                  <input className="form-input" required placeholder="(765) 555-0199" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Send Connection Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Serving Modal */}
      {selectedTeam && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedTeam(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelectedTeam(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {teamJoined ? (
              <div style={{ textAlign: 'center', padding: '18px 0' }}>
                <CheckCircle2 size={48} style={{ color: 'var(--accent)', margin: '0 auto 12px' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', marginBottom: 8 }}>
                  Thank You for Serving Lapel!
                </h3>
                <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>
                  {selectedTeam.lead} will follow up soon about <strong>{selectedTeam.name}</strong>.
                </p>
                <button type="button" className="btn btn-primary" onClick={() => setSelectedTeam(null)}>
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setTeamJoined(true);
                }}
              >
                <span className="eyebrow">Serve With Daybreak</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', margin: '8px 0' }}>
                  {selectedTeam.name}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', marginBottom: 18 }}>
                  {selectedTeam.summary}
                </p>
                <div className="form-group">
                  <label>Full Name</label>
                  <input className="form-input" required placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label>Email or Phone</label>
                  <input className="form-input" required placeholder="you@example.com" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Send Volunteer Interest
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Prayer Request Modal */}
      {prayerOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setPrayerOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setPrayerOpen(false)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {prayerDone ? (
              <div style={{ textAlign: 'center', padding: '18px 0' }}>
                <CheckCircle2 size={48} style={{ color: 'var(--accent)', margin: '0 auto 12px' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', marginBottom: 8 }}>
                  We Are Praying With You
                </h3>
                <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>
                  Pastor Andrew Cole and the Daybreak prayer group lift up every request submitted
                  here.
                </p>
                <button type="button" className="btn btn-primary" onClick={() => setPrayerOpen(false)}>
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPrayerDone(true);
                }}
              >
                <span className="eyebrow">Daybreak Prayer Group</span>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', margin: '8px 0' }}>
                  How can we pray for you?
                </h3>
                <div className="form-group">
                  <label>Your Name (Optional)</label>
                  <input className="form-input" placeholder="First & Last Name" />
                </div>
                <div className="form-group">
                  <label>Prayer Request</label>
                  <textarea
                    className="form-input"
                    rows={4}
                    required
                    placeholder="Share your prayer request with our pastoral team..."
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Prayer Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
