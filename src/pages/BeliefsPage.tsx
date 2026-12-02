import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, HeartHandshake, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { teamData } from '../data/teamData';
import { usePageMeta } from '../utils/seo';
import './VisitorPages.css';

const coreBeliefs = [
  {
    ref: '2 Timothy 3:16–17 · Psalm 119:105',
    title: 'The Authority & Encouragement of Scripture',
    body: 'We believe the Bible is God’s inspired, trustworthy Word—our clear guide for faith, family life, forgiveness, and daily living. Each Sunday message from Pastor Andrew Cole connects scripture directly to real life.',
  },
  {
    ref: 'John 3:16 · Matthew 28:1–10',
    title: 'Jesus Christ at the Center',
    body: 'We believe Jesus Christ is the Son of God who lived among us, gave His life on the cross for our sins, and rose again—offering forgiveness, healing, and new life to everyone who trusts in Him.',
  },
  {
    ref: 'Ephesians 2:8–9 · Galatians 5:1',
    title: 'Grace, Freedom & New Beginnings',
    body: 'Salvation is God’s gift of grace, not something we earn by being perfect. Whether you have walked with Christ for decades or are taking your very first step, there is grace and freedom waiting for you here.',
  },
  {
    ref: 'Hebrews 10:24–25 · Acts 2:42–47',
    title: 'Authentic Local Church Family',
    body: 'Church was never meant to be watched from a distance. Since 1998 in Lapel, we have gathered across every generation for Sunday worship, Sunday Small Groups, Wednesday classes, and genuine friendships.',
  },
  {
    ref: 'James 2:14–17 · Matthew 25:35–40',
    title: 'Faith Shown Through Practical Love',
    body: 'Our strength lies not only in the words we stand by, but in our actions for our neighbors—serving hot meals to students on Wednesday nights, partnering with LapelFoodPantry.com, supporting recovery, and investing in missions.',
  },
  {
    ref: '1 Peter 4:10 · Matthew 28:19–20',
    title: 'Every Person Has a Purpose',
    body: 'God has given every child, teen, young adult, parent, and senior meaningful gifts. We walk alongside you to discover your purpose and go make a lasting difference in Lapel, Madison County, and beyond.',
  },
];

const missionPath = [
  {
    step: '01 · Know',
    title: 'Know God',
    desc: 'Encounter Jesus through heartfelt Sunday worship (10:45 AM) and clear biblical teaching.',
  },
  {
    step: '02 · Grow',
    title: 'Grow & Find Freedom',
    desc: 'Build lasting faith in Sunday Small Groups (9:00 AM), Wednesday classes (6:00 PM), prayer, and Recovery support.',
  },
  {
    step: '03 · Discover',
    title: 'Discover Your Purpose',
    desc: 'Uncover your God-given gifts alongside caring pastors and friends across every age group.',
  },
  {
    step: '04 · Go',
    title: 'Go Make a Difference',
    desc: 'Serve Lapel through student hot meals, our Food Drop-Off Center, sports ministry, and missions.',
  },
];

export const BeliefsPage: React.FC = () => {
  usePageMeta({
    title: 'What We Believe | Daybreak Community Church — Lapel, IN',
    description:
      'Learn what Daybreak Community Church in Lapel, Indiana believes, our story since 1998, and our mission to Know God, Grow, Discover purpose, and Go serve.',
    canonicalPath: '/beliefs',
  });

  const leadPastor = teamData.members[0];

  return (
    <div className="visitor-page">
      {/* Hero */}
      <section className="visitor-hero">
        <div className="container">
          <div className="visitor-hero-inner">
            <span className="eyebrow" style={{ color: '#f3c178' }}>
              Our Faith & Story · Est. 1998
            </span>
            <h1 className="visitor-hero-h1">
              What We Believe at Daybreak Community Church
            </h1>
            <p className="visitor-hero-lead">
              Rooted in Lapel, Indiana since 1998, Daybreak is a Christ-centered, Bible-teaching
              church family committed to loving God, loving people, and putting faith into action
              across Madison County.
            </p>
            <div className="visitor-hero-actions">
              <Link to="/visit" className="btn btn-primary">
                Plan Your Visit
                <ArrowRight size={16} />
              </Link>
              <Link to="/team" className="btn-outline-light">
                Meet Our Pastoral Team
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Banner */}
      <section className="visitor-sec visitor-sec-linen">
        <div className="container">
          <span className="eyebrow">Our Four-Step Mission</span>
          <h2 className="visitor-h2">Know · Grow · Discover · Go</h2>
          <p
            style={{
              color: 'var(--ink-soft)',
              fontSize: '1.02rem',
              maxWidth: 700,
              marginTop: 12,
              lineHeight: 1.68,
            }}
          >
            {siteConfig.tagline}
          </p>

          <div className="visitor-schedule-strip" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {missionPath.map((m) => (
              <div
                key={m.step}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 22,
                }}
              >
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--accent)',
                  }}
                >
                  {m.step}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: 'var(--navy-deep)',
                    margin: '6px 0 8px',
                  }}
                >
                  {m.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', lineHeight: 1.58 }}>
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Beliefs Grid */}
      <section className="visitor-sec">
        <div className="container">
          <span className="eyebrow">
            <BookOpen size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            Foundational Christian Beliefs
          </span>
          <h2 className="visitor-h2">Simple, scripture-rooted convictions.</h2>

          <div className="beliefs-grid">
            {coreBeliefs.map((item) => (
              <article className="belief-card" key={item.title}>
                <div className="belief-ref">{item.ref}</div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Pastor Note + Next Steps */}
      <section className="visitor-sec visitor-sec-linen">
        <div className="container">
          <div className="google-proof-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, maxWidth: 680 }}>
              <img
                src={leadPastor.photo}
                alt="Pastor Andrew Cole, Lead Pastor of Daybreak Community Church in Lapel, Indiana"
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  flexShrink: 0,
                  border: '2px solid var(--border)',
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.18rem',
                    fontWeight: 700,
                    color: 'var(--navy-deep)',
                  }}
                >
                  “We love God! We love people! We love YOU!”
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-soft)', marginTop: 4 }}>
                  Have questions about faith, baptism, membership, or what Daybreak teaches? Pastor
                  Andrew Cole would love to talk with you personally.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/prayer" className="btn btn-primary btn-sm">
                <HeartHandshake size={15} /> Prayer & Care
              </Link>
              <a href={siteConfig.contact.phoneHref} className="btn btn-outline btn-sm">
                <Phone size={14} /> {siteConfig.contact.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
