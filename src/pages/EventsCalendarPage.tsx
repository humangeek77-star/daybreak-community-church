import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Download,
  CheckCircle2,
  X,
  Sparkles,
} from 'lucide-react';
import { eventsData, EventCategory, ChurchEvent } from '../data/eventsData';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';
import './EventsCalendarPage.css';

const categories: EventCategory[] = [
  'All',
  'Worship',
  'Community',
  'Youth & Kids',
  'Sports & Fellowship',
  'Outreach',
];

const categoryColors: Record<
  Exclude<EventCategory, 'All'>,
  { bg: string; fg: string; dot: string }
> = {
  Worship: { bg: 'rgba(196, 122, 44, 0.14)', fg: '#9a5a14', dot: '#c47a2c' },
  Community: { bg: 'rgba(26, 54, 104, 0.12)', fg: '#1a3668', dot: '#1a3668' },
  'Youth & Kids': { bg: 'rgba(14, 116, 144, 0.12)', fg: '#0e627a', dot: '#0e7490' },
  'Sports & Fellowship': { bg: 'rgba(79, 70, 229, 0.11)', fg: '#3f36b8', dot: '#4f46e5' },
  Outreach: { bg: 'rgba(153, 86, 40, 0.13)', fg: '#85461b', dot: '#995628' },
};

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatDateReadable(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${monthNames[m - 1]} ${d}, ${y}`;
}

function downloadIcs(evt: ChurchEvent) {
  const cleanDate = evt.date.replace(/-/g, '');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Daybreak Community Church//Events Calendar//EN',
    'BEGIN:VEVENT',
    `UID:${evt.id}@lapeldaybreak.com`,
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `SUMMARY:${evt.title}`,
    `LOCATION:${evt.location}`,
    `DESCRIPTION:${evt.description} (${evt.startTime} - ${evt.endTime})`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${evt.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

export const EventsCalendarPage: React.FC = () => {
  usePageMeta({
    title: 'Events Calendar | Daybreak Community Church — Lapel, IN',
    description:
      'Upcoming gatherings at Daybreak Community Church in Lapel, IN: Sunday Small Groups (9:00 AM), Worship (10:45 AM), Wednesday Kids Club (6:00 PM), and community events.',
    canonicalPath: '/events',
  });

  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All');
  const [timelineScope, setTimelineScope] = useState<'all' | 'day'>('all');
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(11); // December 2026
  const [selectedDayIso, setSelectedDayIso] = useState<string>('2026-12-02');

  const [rsvpEvent, setRsvpEvent] = useState<ChurchEvent | null>(null);
  const [rsvpDone, setRsvpDone] = useState(false);

  const featuredEvent = eventsData.find((e) => e.featured) || eventsData[0];

  const filteredEvents = useMemo(() => {
    return eventsData
      .filter((e) => selectedCategory === 'All' || e.category === selectedCategory)
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [selectedCategory]);

  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; iso: string | null }> = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null, iso: null });
    }
    for (let d = 1; d <= totalDays; d++) {
      const mm = String(currentMonth + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      cells.push({ day: d, iso: `${currentYear}-${mm}-${dd}` });
    }
    return cells;
  }, [currentYear, currentMonth]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, ChurchEvent[]> = {};
    filteredEvents.forEach((evt) => {
      if (!map[evt.date]) map[evt.date] = [];
      map[evt.date].push(evt);
    });
    return map;
  }, [filteredEvents]);

  const displayedEvents =
    timelineScope === 'day' ? eventsByDate[selectedDayIso] || [] : filteredEvents;

  const shiftMonth = (delta: number) => {
    let nextM = currentMonth + delta;
    let nextY = currentYear;
    if (nextM > 11) {
      nextM = 0;
      nextY += 1;
    } else if (nextM < 0) {
      nextM = 11;
      nextY -= 1;
    }
    setCurrentMonth(nextM);
    setCurrentYear(nextY);
  };

  const jumpToFeaturedDate = () => {
    const [y, m] = featuredEvent.date.split('-').map(Number);
    setCurrentYear(y);
    setCurrentMonth(m - 1);
    setSelectedDayIso(featuredEvent.date);
    setTimelineScope('day');
  };

  return (
    <div className="events-page">
      {/* 1. Crisp Header + Compact Inline Town-Event Ribbon */}
      <section className="events-header-band">
        <div className="container">
          <div className="events-header-top">
            <div>
              <span className="eyebrow">
                <CalendarIcon size={13} /> Daybreak Community Church • 1219 N Main St
              </span>
              <h1 className="events-display-h1">Events Calendar</h1>
            </div>
            <p style={{ color: 'var(--ink-soft)', maxWidth: 440, fontSize: '0.96rem' }}>
              Sunday Small Groups (9:00 AM), Worship (10:45 AM), Wednesday Classes & Kids Club
              (6:00 PM with student hot meals), sports ministry, and Lapel gatherings.
            </p>
          </div>

          <div className="events-flagship-ribbon">
            <div style={{ maxWidth: 680 }}>
              <span className="eyebrow" style={{ marginBottom: 4 }}>
                <Sparkles size={13} /> Upcoming Featured Gathering •{' '}
                {formatDateReadable(featuredEvent.date)}
              </span>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy-deep)' }}>
                {featuredEvent.title}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                {featuredEvent.startTime} – {featuredEvent.endTime} • {featuredEvent.location}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setRsvpDone(false);
                  setRsvpEvent(featuredEvent);
                }}
              >
                RSVP / Volunteer
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={jumpToFeaturedDate}>
                View Dec 24
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => downloadIcs(featuredEvent)}
              >
                <Download size={14} /> .ICS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Split Calendar & Chronological Vertical Timeline Planner */}
      <section className="events-planner-section">
        <div className="container events-planner-grid">
          {/* Sticky Left Calendar + Category Legend */}
          <aside className="events-cal-sticky">
            <div className="events-cal-card">
              <div className="events-cal-header">
                <div className="events-cal-month">
                  {monthNames[currentMonth]} {currentYear}
                </div>
                <div className="events-cal-nav">
                  <button
                    type="button"
                    onClick={() => shiftMonth(-1)}
                    aria-label="Previous month"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              <div className="events-weekdays">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((w) => (
                  <div key={w}>{w}</div>
                ))}
              </div>

              <div className="events-days-grid">
                {calendarDays.map((cell, idx) => {
                  if (!cell.day || !cell.iso) {
                    return <div key={`empty-${idx}`} className="events-day-cell empty" />;
                  }
                  const dayEvts = eventsByDate[cell.iso] || [];
                  const isSelected = timelineScope === 'day' && selectedDayIso === cell.iso;
                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      className={`events-day-cell${dayEvts.length > 0 ? ' has-event' : ''}${
                        isSelected ? ' selected' : ''
                      }`}
                      onClick={() => {
                        setSelectedDayIso(cell.iso!);
                        setTimelineScope('day');
                      }}
                    >
                      <span>{cell.day}</span>
                      <span className="events-day-dots">
                        {dayEvts.slice(0, 3).map((ev) => (
                          <span
                            key={ev.id}
                            className="events-dot"
                            style={{
                              background: isSelected
                                ? '#ffffff'
                                : categoryColors[ev.category].dot,
                            }}
                          />
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="events-legend-card">
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: 'var(--muted)',
                }}
              >
                Filter by Category
              </div>
              <div className="events-legend-list" role="tablist">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`events-legend-btn${selectedCategory === cat ? ' active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                      {cat !== 'All' && (
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background:
                              selectedCategory === cat ? '#ffffff' : categoryColors[cat].dot,
                          }}
                        />
                      )}
                      {cat === 'All' ? 'All Categories' : cat}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', opacity: 0.75 }}>
                      {cat === 'All'
                        ? eventsData.length
                        : eventsData.filter((e) => e.category === cat).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Vertical Chronological Timeline */}
          <div>
            <div className="events-timeline-head">
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--navy-deep)' }}>
                  {timelineScope === 'day'
                    ? formatDateReadable(selectedDayIso)
                    : 'Full Upcoming Schedule'}
                </h2>
                <span style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>
                  {displayedEvents.length} gathering{displayedEvents.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="events-scope-switch" role="group">
                <button
                  type="button"
                  className={`events-scope-btn${timelineScope === 'all' ? ' active' : ''}`}
                  onClick={() => setTimelineScope('all')}
                >
                  All Upcoming
                </button>
                <button
                  type="button"
                  className={`events-scope-btn${timelineScope === 'day' ? ' active' : ''}`}
                  onClick={() => setTimelineScope('day')}
                >
                  Selected Day
                </button>
              </div>
            </div>

            {displayedEvents.length === 0 ? (
              <div
                style={{
                  padding: '36px 24px',
                  borderRadius: 16,
                  border: '1px dashed var(--border)',
                  textAlign: 'center',
                }}
              >
                <p style={{ color: 'var(--muted)', marginBottom: 14 }}>
                  No church-wide events scheduled for {formatDateReadable(selectedDayIso)}.
                </p>
                <button
                  type="button"
                  className="btn btn-ink btn-sm"
                  onClick={() => setTimelineScope('all')}
                >
                  Show All {filteredEvents.length} Upcoming Events
                </button>
              </div>
            ) : (
              <div className="events-timeline-rail">
                {displayedEvents.map((evt) => {
                  const col = categoryColors[evt.category];
                  return (
                    <article className="events-timeline-item" key={evt.id}>
                      <span
                        className="events-timeline-marker"
                        style={{ background: col.dot }}
                        aria-hidden="true"
                      />

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: 10,
                          marginBottom: 8,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: 'var(--navy)',
                          }}
                        >
                          {formatDateReadable(evt.date)}
                        </span>
                        <span
                          className="events-cat-chip"
                          style={{ background: col.bg, color: col.fg }}
                        >
                          {evt.category}
                        </span>
                        {evt.spotsLabel && (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.72rem',
                              color: 'var(--muted)',
                            }}
                          >
                            • {evt.spotsLabel}
                          </span>
                        )}
                      </div>

                      <h3
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.45rem',
                          color: 'var(--navy-deep)',
                          marginBottom: 6,
                        }}
                      >
                        {evt.title}
                      </h3>

                      <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem', marginBottom: 12 }}>
                        {evt.description}
                      </p>

                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 16,
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.76rem',
                            color: 'var(--muted)',
                          }}
                        >
                          <span>
                            <Clock size={12} style={{ display: 'inline', marginRight: 5 }} />
                            {evt.startTime} – {evt.endTime}
                          </span>
                          <span>
                            <MapPin size={12} style={{ display: 'inline', marginRight: 5 }} />
                            {evt.location}
                          </span>
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              setRsvpDone(false);
                              setRsvpEvent(evt);
                            }}
                          >
                            RSVP
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => downloadIcs(evt)}
                          >
                            <Download size={14} /> .ICS
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Event RSVP Modal */}
      {rsvpEvent && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          onClick={() => setRsvpEvent(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setRsvpEvent(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            {rsvpDone ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <CheckCircle2 size={50} style={{ color: 'var(--accent)', margin: '0 auto 12px' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: 8 }}>
                  You’re on the List!
                </h3>
                <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>
                  We saved your RSVP for <strong>{rsvpEvent.title}</strong> at{' '}
                  <strong>{rsvpEvent.location}</strong>. Call{' '}
                  <a
                    href={siteConfig.contact.phoneHref}
                    style={{ color: 'var(--navy)', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    {siteConfig.contact.phone}
                  </a>{' '}
                  with any questions!
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => downloadIcs(rsvpEvent)}
                  >
                    <Download size={15} /> Download .ICS
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setRsvpEvent(null)}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setRsvpDone(true);
                }}
              >
                <span className="eyebrow">Daybreak Event RSVP</span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    lineHeight: 1.15,
                    margin: '8px 0 8px',
                  }}
                >
                  {rsvpEvent.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    color: 'var(--muted)',
                    marginBottom: 18,
                  }}
                >
                  {formatDateReadable(rsvpEvent.date)} • {rsvpEvent.startTime} – {rsvpEvent.endTime}{' '}
                  • {rsvpEvent.location}
                </p>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input className="form-input" required placeholder="Your name" />
                  </div>
                  <div className="form-group">
                    <label>Email or Phone</label>
                    <input className="form-input" required placeholder="you@example.com" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Number Attending</label>
                  <select className="form-input" defaultValue="2">
                    <option value="1">1 person</option>
                    <option value="2">2 people</option>
                    <option value="3">3 people</option>
                    <option value="4">4+ family</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Confirm RSVP
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
