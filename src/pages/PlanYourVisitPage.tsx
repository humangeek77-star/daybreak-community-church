import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Smile,
  Shirt,
  Car,
  Users,
  Heart,
  Star,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { teamData } from '../data/teamData';
import { usePageMeta } from '../utils/seo';
import './VisitorPages.css';

const visitFaqs = [
  {
    q: 'How long is a Sunday worship service?',
    a: 'Sunday morning worship runs from 10:45 AM to 12:00 PM (about 75 minutes). It includes uplifting contemporary and classic worship led by our church band, followed by a practical, encouraging Bible message from Pastor Andrew Cole.',
  },
  {
    q: 'What should I wear on Sunday?',
    a: 'Come completely as you are. Most people wear jeans, casual shirts, or comfortable everyday clothes—and some dress up. You will feel right at home either way.',
  },
  {
    q: 'Where do I park and which door do I use?',
    a: 'Park free right in front of 1219 N Main St, Lapel, IN 46051 or along Main Street. Walk straight in through the main front doors under the white columns—friendly greeters will welcome you and point you toward coffee, seating, or kids check-in.',
  },
  {
    q: 'Will anyone put me on the spot or make me stand up?',
    a: 'Never. We want you to relax, worship at your own pace, and feel genuinely welcomed without any pressure or awkwardness.',
  },
  {
    q: 'What happens for my kids on Sunday morning?',
    a: 'Children’s Ministries are led by Pastor Naomi Small. We offer a caring nursery for babies and toddlers plus fun, age-appropriate classes with crafts, games, and music during Sunday worship—with simple, safe family check-in when you arrive.',
  },
  {
    q: 'Are there Sunday Small Groups before worship?',
    a: 'Yes! Sunday Small Groups meet from 9:00 – 9:55 AM before the 10:45 AM worship service. You are welcome to come for both or join just for 10:45 AM worship.',
  },
];

export const PlanYourVisitPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gathering, setGathering] = useState('Sunday Worship Service (10:45 AM – 12:00 PM)');
  const [bringingKids, setBringingKids] = useState(false);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const faqJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: visitFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    }),
    []
  );

  usePageMeta({
    title: 'Plan Your Visit | Daybreak Community Church — Lapel, IN',
    description:
      'What to expect on Sunday at Daybreak Community Church in Lapel, IN: 9:00 AM Small Groups, 10:45 AM Worship, parking at 1219 N Main St, nursery, and kids check-in.',
    canonicalPath: '/visit',
    jsonLd: faqJsonLd,
  });

  const naomi = teamData.members.find((m) => m.id === 'team-naomi-small') ?? teamData.members[2];
  const alex = teamData.members.find((m) => m.id === 'team-alex-small') ?? teamData.members[1];

  return (
    <div className="visitor-page">
      {/* 1. Hero + Full Service Schedule + Directions & Tap-to-Call */}
      <section className="visitor-hero">
        <div className="container">
          <div className="visitor-hero-inner">
            <span className="eyebrow" style={{ color: '#f3c178' }}>
              What to Expect · First-Time Guests
            </span>
            <h1 className="visitor-hero-h1">
              Plan Your Visit to Daybreak Community Church
            </h1>
            <p className="visitor-hero-lead">
              Visiting a new church can feel like a big step. Here is everything you need to know
              before Sunday at <strong>{siteConfig.location.fullAddress}</strong>—what a morning
              looks like, where to park, and how we care for your kids.
            </p>

            <div className="visitor-hero-actions">
              <a href="#visit-rsvp" className="btn btn-primary">
                Let Us Know You’re Coming
                <ArrowRight size={16} />
              </a>
              <a
                href={siteConfig.location.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline-light"
              >
                <MapPin size={16} />
                Get Directions
                <ArrowUpRight size={15} />
              </a>
              <a href={siteConfig.contact.phoneHref} className="btn-outline-light">
                <Phone size={15} />
                Call {siteConfig.contact.phone}
              </a>
            </div>
          </div>

          <div className="visitor-schedule-strip" aria-label="Full weekly service schedule">
            {siteConfig.serviceTimes.map((svc) => (
              <div className="visitor-schedule-tile" key={svc.label}>
                <div className="visitor-schedule-kicker">{svc.label}</div>
                <div className="visitor-schedule-time">{svc.time}</div>
                <div className="visitor-schedule-note">{svc.notes}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. What a Sunday Is Like (5 Practical Answers) */}
      <section className="visitor-sec">
        <div className="container">
          <span className="eyebrow">Sunday Morning at a Glance</span>
          <h2 className="visitor-h2">What a Sunday is like at Daybreak.</h2>
          <p
            style={{
              color: 'var(--ink-soft)',
              fontSize: '1.02rem',
              maxWidth: 680,
              marginTop: 12,
              lineHeight: 1.68,
            }}
          >
            Whether you are exploring faith for the first time or looking for a welcoming church
            home near Lapel, Anderson, Pendleton, or Noblesville, you belong here.
          </p>

          <div className="expect-grid">
            <div className="expect-card">
              <div className="expect-icon">
                <Clock size={20} />
              </div>
              <h3>About 75 Minutes</h3>
              <p>
                Worship begins at <strong>10:45 AM</strong> and finishes around{' '}
                <strong>12:00 PM</strong>—featuring live worship music and a clear, practical Bible
                message from Lead Pastor Andrew Cole.
              </p>
            </div>

            <div className="expect-card">
              <div className="expect-icon">
                <Shirt size={20} />
              </div>
              <h3>Come As You Are</h3>
              <p>
                Dress comfortably. Jeans, sneakers, flannels, or Sunday best—there is no dress code
                at Daybreak, and you will never be singled out or asked to stand up.
              </p>
            </div>

            <div className="expect-card">
              <div className="expect-icon">
                <Car size={20} />
              </div>
              <h3>Easy Parking & Front Entry</h3>
              <p>
                Free parking is right out front at <strong>1219 N Main St, Lapel</strong>. Enter
                through the main doors under the white columns where greeters will help you right
                away.
              </p>
            </div>

            <div className="expect-card">
              <div className="expect-icon">
                <Users size={20} />
              </div>
              <h3>Optional 9:00 AM Small Groups</h3>
              <p>
                Want to go deeper before worship? Join a friendly Sunday Small Group from{' '}
                <strong>9:00 – 9:55 AM</strong>, or arrive around 10:30 AM for the main service.
              </p>
            </div>

            <div className="expect-card">
              <div className="expect-icon">
                <Smile size={20} />
              </div>
              <h3>Warm, Neighborly Welcome</h3>
              <p>
                Rooted in Lapel since 1998, Daybreak is a multi-generational church family known
                for genuine hospitality, real friendships, and caring for our neighbors.
              </p>
            </div>

            <div className="expect-card">
              <div className="expect-icon">
                <Heart size={20} />
              </div>
              <h3>Know · Grow · Discover · Go</h3>
              <p>
                Everything we do helps people Know God, Grow and find freedom, Discover their
                purpose, and Go make a difference.{' '}
                <Link to="/beliefs" style={{ color: 'var(--navy)', fontWeight: 600 }}>
                  Read What We Believe →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sunday Kids & Families (Fix #5) */}
      <section className="visitor-sec visitor-sec-linen" id="kids">
        <div className="container kids-split-grid">
          <div>
            <span className="eyebrow">Sunday Kids & Families</span>
            <h2 className="visitor-h2">Your kids will be safe, loved, and excited to come back.</h2>
            <p
              style={{
                color: 'var(--ink-soft)',
                fontSize: '1rem',
                lineHeight: 1.68,
                marginTop: 14,
              }}
            >
              We know parents decide on a church by how well their children are cared for. Our
              children’s and youth ministries are led by dedicated pastors who create safe,
              joy-filled spaces for every age on Sundays and Wednesdays.
            </p>

            <div className="kids-age-list">
              <div className="kids-age-row">
                <h3>Nursery & Toddlers (Birth – Age 3)</h3>
                <p>
                  A warm, clean nursery staffed by caring volunteers during Sunday 10:45 AM worship
                  so parents can focus and relax knowing little ones are close by and well cared
                  for.
                </p>
              </div>
              <div className="kids-age-row">
                <h3>Sunday Kids Ministry (Pre-K – 6th Grade)</h3>
                <p>
                  Led by <strong>Pastor Naomi Small</strong>—kids learn about Jesus through
                  engaging Bible stories, creative crafts, lively games, and uplifting music while
                  adults are in the sanctuary.
                </p>
              </div>
              <div className="kids-age-row">
                <h3>Simple, Safe Family Check-In</h3>
                <p>
                  Arrive 10 minutes early and our lobby greeters will walk your family straight to
                  the Kids Wing, introduce you to Naomi and your child’s leaders, and get you
                  checked in safely.
                </p>
              </div>
              <div className="kids-age-row">
                <h3>Wednesday Kids Club & Amped Teens (6:00 – 7:30 PM)</h3>
                <p>
                  Midweek fun for K–6th (Kids Club) and 7th–12th grade (Amped Teens with{' '}
                  <strong>Youth Pastor Alex Small</strong>)—plus free hot meals served to students
                  during the school year.
                </p>
              </div>
            </div>
          </div>

          <div className="kids-leaders-stack">
            <div className="leader-mini-card">
              <img
                src={naomi.photo}
                alt="Naomi Small, Pastor of Children's Ministries at Daybreak Community Church"
              />
              <div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--accent)',
                  }}
                >
                  Pastor of Children’s Ministries
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: 'var(--navy-deep)',
                  }}
                >
                  {naomi.name}
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-soft)', marginTop: 4 }}>
                  Leads Sunday kids classes, Wednesday Kids Club, crafts, games, and Kids Camp.
                </p>
              </div>
            </div>

            <div className="leader-mini-card">
              <img
                src={alex.photo}
                alt="Alex Small, Youth Pastor at Daybreak Community Church"
              />
              <div>
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--accent)',
                  }}
                >
                  Youth Pastor
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: 'var(--navy-deep)',
                  }}
                >
                  {alex.name}
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-soft)', marginTop: 4 }}>
                  Leads Amped Teens (Wednesdays 6:00 PM), youth music, and young adult community.
                </p>
              </div>
            </div>

            <div
              style={{
                background: 'var(--navy-deep)',
                color: '#ffffff',
                borderRadius: 'var(--radius-lg)',
                padding: 24,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <ShieldCheck size={20} style={{ color: '#f3c178' }} />
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
                  Questions about Kids or Nursery?
                </strong>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.6 }}>
                Have allergies, accessibility needs, or questions before Sunday? Call our church
                office anytime or mention it in the Plan Your Visit form below so Naomi can meet
                your family at the door.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                <a href={siteConfig.contact.phoneHref} className="btn btn-primary btn-sm">
                  <Phone size={14} /> {siteConfig.contact.phone}
                </a>
                <Link
                  to="/team"
                  className="btn btn-outline btn-sm"
                  style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.35)' }}
                >
                  Meet Full Team →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Real Google Community Rating + Interactive Plan Your Visit Form */}
      <section className="visitor-sec" id="visit-rsvp">
        <div className="container">
          <div className="google-proof-bar" style={{ marginBottom: 42 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span className="google-stars" aria-label="4.9 out of 5 stars on Google">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={18} fill="currentColor" />
                  ))}
                </span>
                <strong
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    color: 'var(--navy-deep)',
                  }}
                >
                  {siteConfig.googleReviews.rating} Stars from {siteConfig.googleReviews.count}{' '}
                  Google Reviews
                </strong>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-soft)', marginTop: 6 }}>
                See what neighbors from Lapel, Anderson, Pendleton, and Noblesville say about
                visiting Daybreak Community Church.
              </p>
            </div>
            <a
              href={siteConfig.googleReviews.url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              Read Live Google Reviews
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="visitor-two-pane">
            <div className="visitor-form-pane">
              <span className="eyebrow">Plan Your First Sunday</span>
              <h2 className="visitor-h2" style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.05rem)' }}>
                Let us know you’re coming.
              </h2>
              <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem', margin: '10px 0 24px' }}>
                Fill out this quick 30-second note and Pastor Andrew Cole or a greeter will watch
                for you at the front entrance, help with kids check-in, and answer any questions.
              </p>

              {submitted ? (
                <div
                  style={{
                    padding: 28,
                    borderRadius: 14,
                    background: 'var(--bg-alt)',
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle2
                    size={44}
                    style={{ color: 'var(--accent)', margin: '0 auto 12px' }}
                  />
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.5rem',
                      color: 'var(--navy-deep)',
                      marginBottom: 8,
                    }}
                  >
                    We can’t wait to welcome you, {name.split(' ')[0] || 'friend'}!
                  </h3>
                  <p style={{ color: 'var(--ink-soft)', fontSize: '0.94rem', marginBottom: 18 }}>
                    We’ll watch for you at <strong>{siteConfig.location.fullAddress}</strong> for{' '}
                    <strong>{gathering}</strong>. Need anything before you arrive? Tap to call{' '}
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
                      setName('');
                      setEmail('');
                      setPhone('');
                      setNotes('');
                      setBringingKids(false);
                    }}
                  >
                    Submit Another Note
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="pv-name">Full Name</label>
                      <input
                        id="pv-name"
                        className="form-input"
                        required
                        placeholder="Jordan Taylor"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="pv-email">Email Address</label>
                      <input
                        id="pv-email"
                        type="email"
                        className="form-input"
                        required
                        placeholder="jordan@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="pv-phone">Phone (Optional)</label>
                      <input
                        id="pv-phone"
                        type="tel"
                        className="form-input"
                        placeholder="(765) 555-0199"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="pv-service">Which Gathering?</label>
                      <select
                        id="pv-service"
                        className="form-input"
                        value={gathering}
                        onChange={(e) => setGathering(e.target.value)}
                      >
                        {siteConfig.serviceTimes.map((svc) => (
                          <option key={svc.label} value={`${svc.label} (${svc.time})`}>
                            {svc.label} ({svc.time})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      fontSize: '0.92rem',
                      marginBottom: 16,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={bringingKids}
                      onChange={(e) => setBringingKids(e.target.checked)}
                    />
                    <span>I’m bringing kids or teens (Nursery, Kids Ministry, or Amped Teens)</span>
                  </label>

                  <div className="form-group">
                    <label htmlFor="pv-notes">Questions or Notes (Optional)</label>
                    <textarea
                      id="pv-notes"
                      rows={3}
                      className="form-input"
                      placeholder="Kids ages, accessibility needs, or anything you'd like us to know..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Plan My Visit
                    <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>

            <aside className="visitor-aside-pane" aria-label="Church location and parking details">
              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    marginBottom: 8,
                  }}
                >
                  Location & Parking
                </div>
                <img
                  src="/images/daybreak/og-banner.jpg"
                  alt="Daybreak Community Church building at 1219 N Main St in Lapel, Indiana"
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    borderRadius: 12,
                    marginBottom: 16,
                    border: '1px solid var(--border)',
                  }}
                />
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: 'var(--navy-deep)',
                  }}
                >
                  {siteConfig.name}
                </div>
                <div style={{ fontSize: '0.92rem', color: 'var(--ink-soft)', marginTop: 4 }}>
                  {siteConfig.location.fullAddress}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginTop: 10, lineHeight: 1.58 }}>
                  {siteConfig.location.parkingNote}
                </p>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <a
                  href={siteConfig.location.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-navy btn-sm"
                  style={{ width: '100%' }}
                >
                  <MapPin size={15} /> Get Directions on Google Maps
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="btn btn-outline btn-sm"
                  style={{ width: '100%' }}
                >
                  <Phone size={15} /> Tap to Call {siteConfig.contact.phone}
                </a>
                <Link
                  to="/watch"
                  style={{
                    textAlign: 'center',
                    fontSize: '0.86rem',
                    color: 'var(--navy)',
                    fontWeight: 600,
                    paddingTop: 6,
                  }}
                >
                  Want to preview a service first? Watch Online →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. First-Time Visitor FAQ */}
      <section className="visitor-sec visitor-sec-linen">
        <div className="container">
          <span className="eyebrow">Frequently Asked Questions</span>
          <h2 className="visitor-h2">Common questions before your first Sunday.</h2>
          <div className="visitor-faq-grid">
            {visitFaqs.map((item) => (
              <div className="visitor-faq-item" key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
