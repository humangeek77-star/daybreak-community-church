import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Play,
  Clock,
  MapPin,
  Phone,
  Calendar,
  ExternalLink,
  Users,
  Star,
  HeartHandshake,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { homeData } from '../data/homeData';
import { sermons } from '../data/sermonsData';
import { teamData } from '../data/teamData';
import { eventsData } from '../data/eventsData';
import { usePageMeta } from '../utils/seo';
import './HomePage.css';

interface HomePageProps {
  onOpenVisitModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = () => {
  usePageMeta({
    title: 'Daybreak Community Church | Lapel, Indiana',
    description:
      'Welcome to Daybreak Community Church at 1219 N Main St, Lapel, IN. Sunday Small Groups 9:00 AM, Worship 10:45 AM, Wednesday Classes 6:00 PM. Plan your visit.',
    canonicalPath: '/',
  });

  const featuredSermon = sermons[0];
  const leadPastor = teamData.members[0];
  const flagshipEvent = eventsData.find((e) => e.featured) ?? eventsData[0];

  const expectRows = [
    {
      num: '01',
      title: 'Relaxed Sundays & Easy Parking',
      body: 'Casual come-as-you-are dress, 75-minute worship service (10:45 AM – 12:00 PM), and optional 9:00 AM Small Groups. Park free right out front at 1219 N Main St and enter under the white columns.',
    },
    {
      num: '02',
      title: 'Safe Sunday Kids, Nursery & Teens',
      body: 'Caring Nursery (Birth–3) and Sunday Kids (Pre-K–6th) led by Pastor Naomi Small with simple lobby check-in—plus Wednesday Kids Club and Amped Teens with Youth Pastor Alex Small.',
    },
    {
      num: '03',
      title: 'Know · Grow · Discover · Go',
      body: 'Rooted in Lapel since 1998—helping neighbors from Lapel, Anderson, Pendleton, and Noblesville know God, find freedom, discover their purpose, and serve our community together.',
    },
  ];

  const outreachCards = [
    {
      tag: 'Local Food Outreach',
      title: 'Food Donations Drop-Off Center',
      description:
        'Drop off non-perishables any Sunday or Wednesday at 1219 N Main St to support local families alongside LapelFoodPantry.com.',
      image: '/images/daybreak/outreach-food.jpg',
      imageAlt:
        'Daybreak Community Church Food Donations Drop-Off Center partnering with Lapel Food Pantry',
      linkLabel: 'Visit LapelFoodPantry.com',
      externalUrl: 'https://lapelfoodpantry.com',
      linkTo: '/donations',
    },
    {
      tag: 'Global Partnerships',
      title: 'Overseas Missions & Relief',
      description:
        'Partnering with trusted ministry workers abroad through monthly giving, prayer teams, and seasonal care led by Pastor Andrew Cole.',
      image: '/images/daybreak/outreach-missions.jpg',
      imageAlt: 'Global missions outreach and community relief supported by Daybreak Community Church',
      linkLabel: 'Support Missions Giving',
      linkTo: '/donations',
    },
    {
      tag: 'Confidential Care',
      title: 'Recovery Programs & Prayer',
      description:
        'Compassionate pastoral support, Wednesday evening prayer, and sober living encouragement so nobody walks through hard seasons alone.',
      image: '/images/daybreak/outreach-recovery.jpg',
      imageAlt: 'Recovery programs and compassionate care at Daybreak Community Church in Lapel',
      linkLabel: 'Request Confidential Prayer',
      linkTo: '/prayer',
    },
  ];

  return (
    <div className="home-page">
      {/* ===================================================================
          1. CLEAN LIVE-WORSHIP HERO + SLIM DOCKED SERVICE STRIP
         =================================================================== */}
      <div className="hm-hero-wrap">
        <section className="hm-hero">
          <div className="hm-hero-media">
            <img src={homeData.hero.heroImage} alt={homeData.hero.heroImageAlt} />
            <div className="hm-hero-scrim" />
          </div>

          <div className="container">
            <div className="hm-hero-inner">
              <div className="hm-hero-eyebrow">Lapel, Indiana · Serving Our Community Since 1998</div>
              <h1 className="hm-hero-h1">
                Daybreak Community Church in <span>Lapel, Indiana.</span>
              </h1>
              <p className="hm-hero-lead">
                Pastor Andrew Cole welcomes you to a warm, genuine church family serving Lapel,
                Anderson, Pendleton, and Noblesville. Come as you are—there is a place for you here.
              </p>
              <div className="hm-hero-actions">
                <Link to="/visit" className="btn btn-primary">
                  Plan Your Visit
                  <ArrowRight size={16} />
                </Link>
                <Link to="/watch" className="btn btn-outline hm-btn-glass">
                  <Play size={15} fill="currentColor" />
                  Watch Online
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Slim 4-Tile Interactive Service Strip */}
        <div className="container hm-strip-wrap">
          <div className="hm-strip" role="region" aria-label="Service times and church info">
            <Link to="/visit" className="hm-strip-cell">
              <span className="hm-strip-icon">
                <Clock size={18} />
              </span>
              <div>
                <div className="hm-strip-label">Sunday Morning</div>
                <div className="hm-strip-val">9:00 & 10:45 AM</div>
                <div className="hm-strip-sub">Small Groups · Worship →</div>
              </div>
            </Link>

            <Link to="/members" className="hm-strip-cell">
              <span className="hm-strip-icon">
                <Users size={18} />
              </span>
              <div>
                <div className="hm-strip-label">Wednesday Nights</div>
                <div className="hm-strip-val">6:00 – 7:30 PM</div>
                <div className="hm-strip-sub">Kids Club, Teens & Meals →</div>
              </div>
            </Link>

            <a
              href={siteConfig.location.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="hm-strip-cell"
            >
              <span className="hm-strip-icon">
                <MapPin size={18} />
              </span>
              <div>
                <div className="hm-strip-label">Get Directions</div>
                <div className="hm-strip-val">{siteConfig.location.street}</div>
                <div className="hm-strip-sub">Lapel, IN 46051 · Map ↗</div>
              </div>
            </a>

            <a href={siteConfig.contact.phoneHref} className="hm-strip-cell">
              <span className="hm-strip-icon">
                <Phone size={18} />
              </span>
              <div>
                <div className="hm-strip-label">Tap to Call</div>
                <div className="hm-strip-val">{siteConfig.contact.phone}</div>
                <div className="hm-strip-sub">We’d love to hear from you</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* ===================================================================
          2. WELCOME & WHAT TO EXPECT ON SUNDAY (CLEAN 2-COLUMN EDITORIAL)
         =================================================================== */}
      <section className="hm-sec">
        <div className="container hm-welcome-grid">
          {/* Left: Church Building Photo + Unified Pastor & Google Trust Bar */}
          <div className="hm-welcome-media">
            <div className="hm-building-frame">
              <img
                src="/images/daybreak/og-banner.jpg"
                alt="Daybreak Community Church building at 1219 N Main St in Lapel, Indiana"
              />
              <span className="hm-building-tag">1219 N Main St · Est. 1998</span>
            </div>

            <div className="hm-trust-card">
              <div className="hm-trust-pastor">
                <img
                  src={leadPastor.photo}
                  alt="Pastor Andrew Cole, Lead Pastor at Daybreak Community Church, with his family"
                />
                <div>
                  <div className="hm-trust-quote">“We love God! We love people! We love YOU!”</div>
                  <div className="hm-trust-meta">
                    Pastor Andrew Cole ·{' '}
                    <Link to="/team" className="hm-inline-link">
                      Meet the Team →
                    </Link>
                  </div>
                </div>
              </div>

              <a
                href={siteConfig.googleReviews.url}
                target="_blank"
                rel="noreferrer"
                className="hm-trust-rating"
                aria-label="4.9 out of 5 stars from 31 Google Reviews"
              >
                <span className="hm-trust-stars" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} size={13} fill="currentColor" />
                  ))}
                </span>
                <strong>{siteConfig.googleReviews.rating} ★</strong>
                <span>{siteConfig.googleReviews.count} Google Reviews ↗</span>
              </a>
            </div>
          </div>

          {/* Right: 3 Clean Scannable Visitor Rows */}
          <div className="hm-welcome-copy">
            <span className="eyebrow">New Here? What to Expect</span>
            <h2 className="hm-h2">A relaxed, welcoming Sunday for the whole family.</h2>

            <div className="hm-expect-list">
              {expectRows.map((row) => (
                <div className="hm-expect-row" key={row.num}>
                  <span className="hm-expect-num">{row.num}</span>
                  <div>
                    <h3>{row.title}</h3>
                    <p>{row.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="hm-welcome-actions">
              <Link to="/visit" className="btn btn-navy btn-sm">
                Full Plan Your Visit Guide
                <ArrowRight size={15} />
              </Link>
              <Link to="/beliefs" className="hm-text-action">
                What We Believe <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. THIS WEEK AT DAYBREAK — 3 CLEAN GATHERINGS CARDS
         =================================================================== */}
      <section className="hm-sec hm-sec-linen">
        <div className="container">
          <div className="hm-sec-head">
            <div>
              <span className="eyebrow">This Week at Daybreak</span>
              <h2 className="hm-h2">Gatherings in Lapel & Online</h2>
            </div>
            <a
              href={siteConfig.location.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
            >
              Get Directions · 1219 N Main St
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="hm-cards-3">
            <Link to="/visit" className="hm-card">
              <div className="hm-card-media">
                <img
                  src="/images/community-fellowship.jpg"
                  alt="Welcoming Sunday morning fellowship at Daybreak Community Church in Lapel"
                  style={{ objectPosition: 'center 25%' }}
                />
                <span className="hm-card-tag">Sundays · 9:00 & 10:45 AM</span>
              </div>
              <div className="hm-card-body">
                <div>
                  <h3>Sunday Small Groups & Worship</h3>
                  <div className="hm-card-meta">9:00 AM Groups · 10:45 AM Worship</div>
                  <p>
                    Friendly Sunday Small Groups, uplifting live worship, biblical teaching with
                    Pastor Andrew Cole, and Nursery & Kids classes.
                  </p>
                </div>
                <div className="hm-card-foot">
                  <span>What to Expect on Sunday</span>
                  <ArrowRight size={15} />
                </div>
              </div>
            </Link>

            <Link to="/members" className="hm-card">
              <div className="hm-card-media">
                <img
                  src="/images/daybreak/about-soup-kitchen.jpg"
                  alt="Wednesday night classes and free hot meals for Lapel students at Daybreak Community Church"
                />
                <span className="hm-card-tag">Wednesdays · 6:00 – 7:30 PM</span>
              </div>
              <div className="hm-card-body">
                <div>
                  <h3>Wednesday Classes & Hot Meals</h3>
                  <div className="hm-card-meta">Kids Club, Amped Teens, Ladies & Men</div>
                  <p>
                    Midweek classes for every age group—plus free hot meals served to local students
                    during the school year.
                  </p>
                </div>
                <div className="hm-card-foot">
                  <span>Explore Classes & Ministries</span>
                  <ArrowRight size={15} />
                </div>
              </div>
            </Link>

            <Link to="/watch" className="hm-card">
              <div className="hm-card-media">
                <img
                  src="/images/daybreak/watch-online-home.jpg"
                  alt="Family watching Daybreak Community Church online service from home"
                />
                <span className="hm-card-tag">
                  <span className="hm-live-dot" />
                  Online Broadcast
                </span>
              </div>
              <div className="hm-card-body">
                <div>
                  <h3>Watch Daybreak Online</h3>
                  <div className="hm-card-meta">10:45 AM Live · Facebook & On-Demand</div>
                  <p>
                    Worship from home every Sunday morning, catch up on past services anytime, and
                    read weekly message notes.
                  </p>
                </div>
                <div className="hm-card-foot">
                  <span>Go to Watch Online</span>
                  <ArrowRight size={15} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================
          4. DEEP DAYBREAK NAVY FEATURED ONLINE SERVICE BAND
         =================================================================== */}
      <section className="hm-sermon-band">
        <div className="container hm-sermon-grid">
          <Link to="/watch" className="hm-video-card" aria-label="Watch Easter Online Service">
            <img src={featuredSermon.thumbnail} alt={featuredSermon.thumbnailAlt} />
            <div className="hm-video-overlay">
              <span className="hm-play-btn">
                <Play size={26} fill="currentColor" style={{ marginLeft: 3 }} />
              </span>
            </div>
          </Link>

          <div>
            <span className="eyebrow" style={{ color: '#f6c982' }}>
              Featured Online Service · {featuredSermon.scripture}
            </span>
            <h2 className="hm-sermon-title">{featuredSermon.title}</h2>
            <p className="hm-sermon-lead">{featuredSermon.summary}</p>
            <div className="hm-sermon-actions">
              <Link to="/watch" className="btn btn-primary">
                <Play size={15} fill="currentColor" />
                Watch Service Now
              </Link>
              <Link to="/prayer" className="btn btn-outline hm-btn-glass">
                <HeartHandshake size={15} />
                Prayer Requests
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. SERVING LAPEL & BEYOND — 3 OUTREACH CARDS + QUIET FELLOWSHIP BAR
         =================================================================== */}
      <section className="hm-sec">
        <div className="container">
          <div className="hm-sec-head">
            <div>
              <span className="eyebrow">Serving Lapel & Beyond</span>
              <h2 className="hm-h2">Faith in action every week.</h2>
            </div>
            <Link to="/donations" className="btn btn-navy btn-sm">
              Partner & Give Online
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="hm-cards-3">
            {outreachCards.map((card) => (
              <article className="hm-card" key={card.title}>
                <div className="hm-card-media">
                  <img src={card.image} alt={card.imageAlt} />
                  <span className="hm-card-tag">{card.tag}</span>
                </div>
                <div className="hm-card-body">
                  <div>
                    <h3>{card.title}</h3>
                    <p style={{ marginTop: 6 }}>{card.description}</p>
                  </div>
                  <div className="hm-card-foot">
                    {card.externalUrl ? (
                      <a
                        href={card.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hm-card-link"
                      >
                        {card.linkLabel} <ExternalLink size={14} />
                      </a>
                    ) : (
                      <Link to={card.linkTo} className="hm-card-link">
                        {card.linkLabel} <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Quiet Single-Line Community & Sports Fellowship Strip */}
          <div className="hm-fellowship-line">
            <div>
              <span className="hm-fellowship-kicker">Community & Sports Ministry</span>
              <p className="hm-fellowship-text">
                <strong>30+ young adults & families</strong> stay connected year-round through
                coed softball, volleyball, 3-on-3 basketball, camps, marriage retreats, and game
                nights.
              </p>
            </div>
            <Link to="/members" className="btn btn-outline btn-sm">
              Explore Members Hub <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================
          6. CALM CLOSING INVITATION BAND (ZERO DUPLICATE FORM CLUTTER)
         =================================================================== */}
      <section className="hm-closing">
        <div className="container hm-closing-inner">
          <Link to="/events" className="hm-holiday-pill">
            <Calendar size={14} />
            <span>
              Upcoming: <strong>{flagshipEvent.title}</strong> · Dec 24 at 6:00 PM
            </span>
            <ArrowRight size={14} />
          </Link>

          <h2 className="hm-closing-h2">We’d love to welcome you this Sunday.</h2>
          <p className="hm-closing-sub">
            Join us at <strong>{siteConfig.location.fullAddress}</strong> — Sunday Small Groups at{' '}
            <strong>9:00 AM</strong>, Sunday Worship at <strong>10:45 AM</strong>, and Wednesday
            Classes & Kids Club at <strong>6:00 PM</strong>.
          </p>

          <div className="hm-closing-actions">
            <Link to="/visit" className="btn btn-primary">
              Plan Your Visit
              <ArrowRight size={16} />
            </Link>
            <Link to="/prayer" className="btn btn-navy">
              <HeartHandshake size={16} />
              Submit a Prayer Request
            </Link>
            <a href={siteConfig.contact.phoneHref} className="btn btn-outline">
              <Phone size={15} />
              Call {siteConfig.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
