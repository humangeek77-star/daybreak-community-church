import React, { useState, useMemo } from 'react';
import {
  Play,
  Headphones,
  Video,
  BookOpen,
  FileText,
  HeartHandshake,
  Search,
  Radio,
  CheckCircle2,
  ExternalLink,
  MapPin,
} from 'lucide-react';
import { liveStreamConfig, sermons, sermonSeries, Sermon } from '../data/sermonsData';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../utils/seo';
import './WatchOnlinePage.css';

export const WatchOnlinePage: React.FC = () => {
  const [activeSermon, setActiveSermon] = useState<Sermon>(sermons[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mediaMode, setMediaMode] = useState<'video' | 'audio'>('video');
  const [activeTab, setActiveTab] = useState<'notes' | 'announcements' | 'prayer'>('notes');
  const [selectedSeries, setSelectedSeries] = useState('All Series');
  const [searchQuery, setSearchQuery] = useState('');

  const [prayerName, setPrayerName] = useState('');
  const [prayerText, setPrayerText] = useState('');
  const [prayerSent, setPrayerSent] = useState(false);

  usePageMeta({
    title: 'Watch Online | Daybreak Community Church — Lapel, IN',
    description:
      'Watch Daybreak Community Church online live every Sunday at 10:45 AM EDT, replay the Easter Online Service, browse sermon notes, and submit prayer requests.',
    canonicalPath: '/watch',
  });

  const filteredSermons = useMemo(() => {
    return sermons.filter((s) => {
      const matchSeries = selectedSeries === 'All Series' || s.series === selectedSeries;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.speaker.toLowerCase().includes(q) ||
        s.scripture.toLowerCase().includes(q) ||
        s.series.toLowerCase().includes(q);
      return matchSeries && matchQuery;
    });
  }, [selectedSeries, searchQuery]);

  const selectSermon = (sermon: Sermon) => {
    setActiveSermon(sermon);
    setIsPlaying(Boolean(sermon.isDirectMp4));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="watch-page">
      {/* 1. Widescreen Theater + Vertical "Up Next" Playlist Queue */}
      <section className="watch-theater-band">
        <div className="container">
          <div style={{ marginBottom: 18 }}>
            <span className="eyebrow">Live Broadcast & On-Demand Sermons · Lapel, Indiana</span>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
                fontWeight: 800,
                color: 'var(--navy-deep)',
                lineHeight: 1.12,
                letterSpacing: '-0.02em',
                marginTop: 4,
              }}
            >
              Watch Daybreak Community Church Online
            </h1>
            <p style={{ color: 'var(--ink-soft)', fontSize: '0.96rem', marginTop: 6, maxWidth: 740 }}>
              Worship live every Sunday <strong>10:45 AM – 12:00 PM EDT</strong> on Facebook Live,
              or join us in person at <strong>{siteConfig.location.fullAddress}</strong> (Sunday
              Small Groups 9:00 AM · Worship 10:45 AM).
            </p>
          </div>

          <div className="watch-top-strip">
            <div className="watch-live-indicator">
              <span className="watch-live-dot" />
              <span>
                Live Services: <strong>{liveStreamConfig.nextBroadcastTime}</strong> · Pastor
                Andrew Cole
              </span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={siteConfig.location.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm"
              >
                <MapPin size={14} style={{ color: 'var(--accent)' }} /> Get Directions
              </a>
              <a
                href={liveStreamConfig.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm"
              >
                <Radio size={14} style={{ color: 'var(--accent)' }} /> Facebook Live{' '}
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

          <div className="watch-theater-grid">
            {/* Widescreen Media Frame */}
            <div className="watch-screen-box">
              {mediaMode === 'audio' ? (
                <div className="watch-audio-deck">
                  <span className="eyebrow" style={{ color: '#f3b86b' }}>
                    <Headphones size={14} /> Audio Listening Mode
                  </span>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.65rem',
                      maxWidth: 460,
                      textAlign: 'center',
                    }}
                  >
                    {activeSermon.title}
                  </h2>
                  <div className="watch-waveform" aria-hidden="true">
                    {[28, 46, 34, 48, 24, 44, 38, 48, 30, 42, 36, 46, 26, 40, 32].map(
                      (height, idx) => (
                        <span
                          key={idx}
                          className="watch-wave-bar"
                          style={{
                            height: `${height}px`,
                            animationPlayState: isPlaying ? 'running' : 'paused',
                            animationDelay: `${idx * 0.08}s`,
                          }}
                        />
                      )
                    )}
                  </div>
                  {activeSermon.isDirectMp4 ? (
                    <audio
                      controls
                      src={activeSermon.audioUrl}
                      style={{ width: 'min(420px, 90%)' }}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    />
                  ) : (
                    <a
                      href={activeSermon.audioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      Listen on Facebook Live <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              ) : activeSermon.isDirectMp4 && isPlaying ? (
                <video
                  controls
                  autoPlay
                  poster={activeSermon.thumbnail}
                  src={activeSermon.videoUrl}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#000' }}
                />
              ) : (
                <>
                  <img src={activeSermon.thumbnail} alt={activeSermon.thumbnailAlt} />
                  <div className="watch-video-overlay">
                    {activeSermon.isDirectMp4 ? (
                      <button
                        type="button"
                        className="watch-play-circle"
                        onClick={() => setIsPlaying(true)}
                        aria-label="Play Easter Online Service"
                      >
                        <Play size={30} fill="currentColor" style={{ marginLeft: 3 }} />
                      </button>
                    ) : (
                      <a
                        href={activeSermon.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="watch-play-circle"
                        aria-label="Watch on Daybreak channel"
                      >
                        <Play size={30} fill="currentColor" style={{ marginLeft: 3 }} />
                      </a>
                    )}
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        color: 'rgba(245,248,252,0.92)',
                      }}
                    >
                      {activeSermon.isDirectMp4
                        ? 'Play Daybreak Hosted Video • Easter Online Service'
                        : `Open on Daybreak Channel • ${activeSermon.duration}`}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Vertical Playlist Queue Rail */}
            <aside className="watch-queue-rail" aria-label="Message playlist">
              <div className="watch-queue-head">
                <strong style={{ fontSize: '0.92rem', color: 'var(--navy)' }}>
                  Watch Playlist
                </strong>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.73rem',
                    color: 'var(--muted)',
                  }}
                >
                  {sermons.length} videos
                </span>
              </div>
              <div className="watch-queue-list">
                {sermons.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`watch-queue-item${activeSermon.id === s.id ? ' active' : ''}`}
                    onClick={() => selectSermon(s)}
                  >
                    <div className="watch-queue-thumb">
                      <img src={s.thumbnail} alt={s.thumbnailAlt} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          color: 'var(--accent)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {s.series}
                      </div>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '0.86rem',
                          lineHeight: 1.3,
                          color: 'var(--ink)',
                          margin: '2px 0',
                        }}
                      >
                        {s.title}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{s.speaker}</div>
                    </div>
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Under-Player Details, Tabbed Study Strip & Clean Archive Ledger */}
      <section className="watch-details-section">
        <div className="container">
          <div className="watch-active-header">
            <div style={{ maxWidth: 740 }}>
              <span className="eyebrow">
                {activeSermon.series} • {activeSermon.scripture}
              </span>
              <h2 className="watch-active-title">{activeSermon.title}</h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1rem' }}>{activeSermon.summary}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
              <div className="watch-mode-toggle" role="group" aria-label="Playback format">
                <button
                  type="button"
                  className={`watch-mode-btn${mediaMode === 'video' ? ' active' : ''}`}
                  onClick={() => setMediaMode('video')}
                >
                  <Video size={14} /> Video
                </button>
                <button
                  type="button"
                  className={`watch-mode-btn${mediaMode === 'audio' ? ' active' : ''}`}
                  onClick={() => setMediaMode('audio')}
                >
                  <Headphones size={14} /> Audio
                </button>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--muted)',
                }}
              >
                {activeSermon.speaker} • {activeSermon.date}
              </span>
            </div>
          </div>

          {/* Horizontal Underline Tabs */}
          <div className="watch-tabs-bar" role="tablist">
            <button
              type="button"
              className={`watch-underline-tab${activeTab === 'notes' ? ' active' : ''}`}
              onClick={() => setActiveTab('notes')}
            >
              <FileText size={16} /> Message Notes
            </button>
            <button
              type="button"
              className={`watch-underline-tab${activeTab === 'announcements' ? ' active' : ''}`}
              onClick={() => setActiveTab('announcements')}
            >
              <BookOpen size={16} /> Announcements (“We Are Open!”)
            </button>
            <button
              type="button"
              className={`watch-underline-tab${activeTab === 'prayer' ? ' active' : ''}`}
              onClick={() => setActiveTab('prayer')}
            >
              <HeartHandshake size={16} /> Online Prayer Request
            </button>
          </div>

          {activeTab === 'notes' && (
            <div className="watch-notes-ledger">
              {activeSermon.notes.map((note, idx) => (
                <div className="watch-note-col" key={idx}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--accent)',
                      fontWeight: 600,
                      marginBottom: 8,
                    }}
                  >
                    TAKEAWAY 0{idx + 1}
                  </div>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                    {note}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'announcements' && (
            <div style={{ maxWidth: 740 }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.9rem',
                  marginBottom: 10,
                }}
              >
                {liveStreamConfig.welcomeHeading}
              </h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '1rem', marginBottom: 20 }}>
                {liveStreamConfig.welcomeNote}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href={liveStreamConfig.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ink btn-sm"
                >
                  Follow on Facebook <ExternalLink size={14} />
                </a>
                <a
                  href={liveStreamConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Instagram <ExternalLink size={14} />
                </a>
              </div>
            </div>
          )}

          {activeTab === 'prayer' && (
            <div style={{ maxWidth: 620 }}>
              {prayerSent ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 0' }}>
                  <CheckCircle2 size={34} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: 4 }}>
                      Our Prayer Team Has Your Request
                    </strong>
                    <span style={{ fontSize: '0.92rem', color: 'var(--ink-soft)' }}>
                      Pastor Andrew Cole and the Daybreak prayer group pray over every online note.
                    </span>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setPrayerSent(true);
                    setPrayerName('');
                    setPrayerText('');
                  }}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="watch-prayer-name">Your Name (Optional)</label>
                      <input
                        id="watch-prayer-name"
                        className="form-input"
                        placeholder="First name"
                        value={prayerName}
                        onChange={(e) => setPrayerName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="watch-prayer-text">How can we pray for you?</label>
                      <input
                        id="watch-prayer-text"
                        className="form-input"
                        required
                        placeholder="Share your prayer request..."
                        value={prayerText}
                        onChange={(e) => setPrayerText(e.target.value)}
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary btn-sm">
                    Send Confidential Prayer Request
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Clean Full-Width Message Ledger (Table Style, Not Cards) */}
          <div className="watch-archive-ledger">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
                marginBottom: 22,
              }}
            >
              <div>
                <span className="eyebrow">Full Message Index</span>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    marginTop: 4,
                  }}
                >
                  Browse by Series or Scripture
                </h2>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                <select
                  className="form-input"
                  style={{ width: 'auto', minWidth: 185 }}
                  value={selectedSeries}
                  onChange={(e) => setSelectedSeries(e.target.value)}
                  aria-label="Filter by series"
                >
                  {sermonSeries.map((series) => (
                    <option key={series} value={series}>
                      {series}
                    </option>
                  ))}
                </select>
                <div style={{ position: 'relative', minWidth: 230 }}>
                  <Search
                    size={15}
                    style={{
                      position: 'absolute',
                      left: 13,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--muted)',
                    }}
                  />
                  <input
                    type="search"
                    className="form-input"
                    style={{ paddingLeft: 38 }}
                    placeholder="Search messages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)' }}>
              {filteredSermons.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="watch-ledger-row"
                  onClick={() => selectSermon(s)}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--accent)',
                      fontWeight: 600,
                    }}
                  >
                    {s.series}
                  </span>
                  <strong style={{ fontSize: '1rem', color: 'var(--ink)' }}>{s.title}</strong>
                  <span style={{ fontSize: '0.88rem', color: 'var(--ink-soft)' }}>
                    {s.speaker} • {s.scripture}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--muted)',
                    }}
                  >
                    {s.duration}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      color: 'var(--navy)',
                    }}
                  >
                    <Play size={13} fill="currentColor" /> Watch
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
