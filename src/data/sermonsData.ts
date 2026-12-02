export interface Sermon {
  id: string;
  title: string;
  series: string;
  speaker: string;
  date: string;
  duration: string;
  scripture: string;
  summary: string;
  thumbnail: string;
  thumbnailAlt: string;
  videoUrl: string;
  isDirectMp4?: boolean;
  audioUrl: string;
  notes: string[];
  featured?: boolean;
}

export const liveStreamConfig = {
  isLiveNow: false,
  nextBroadcastLabel: 'Sunday Online Service',
  nextBroadcastTime: 'Sundays 10:45 AM – 12:00 PM EDT',
  smallGroupsTime: 'Sundays 9:00 – 9:55 AM EDT',
  wednesdayTime: 'Wednesdays 6:00 – 7:30 PM EDT',
  streamTitle: 'Easter Online Service — Daybreak Community Church',
  streamSpeaker: 'Pastor Andrew Cole',
  streamSeries: 'Online Services',
  stageImage: '/images/daybreak/easter-service-still.jpg',
  welcomeHeading: 'Join Us Live Every Sunday at 10:45 AM',
  welcomeNote:
    'We are humbled that you joined us today! Pastor Andrew Cole invites you to visit us in person at 1219 N Main St in Lapel (Sunday Small Groups 9:00 AM, Worship 10:45 AM) or worship online every Sunday at 10:45 AM – 12:00 PM EDT on Facebook Live.',
  facebookUrl: 'https://www.facebook.com/lapeldaybreak/',
  instagramUrl: 'https://instagram.com/lapeldaybreak',
};

export const sermonSeries = [
  'All Series',
  'Online Services',
  'Know • Grow • Discover • Go',
  'Youth & Next Gen',
  'Community & Outreach',
];

export const sermons: Sermon[] = [
  {
    id: 'easter-online-service',
    title: 'Easter Online Service',
    series: 'Online Services',
    speaker: 'Pastor Andrew Cole',
    date: 'Featured Full Service',
    duration: '37 min · Full Service',
    scripture: 'Matthew 28:1–10',
    summary:
      'Join Pastor Andrew Cole and the Daybreak Community Church family in Lapel, Indiana for our full Easter Online Service—celebrating the resurrection hope, grace, and new life we have in Jesus.',
    thumbnail: '/images/daybreak/easter-service-still.jpg',
    thumbnailAlt: 'Pastor Andrew Cole preaching the Easter Online Service at Daybreak Community Church in Lapel',
    videoUrl:
      'https://video.wixstatic.com/video/675744_fbc08158486343e8adf81ef11a5c21a2/360p/mp4/file.mp4',
    isDirectMp4: true,
    audioUrl:
      'https://video.wixstatic.com/video/675744_fbc08158486343e8adf81ef11a5c21a2/360p/mp4/file.mp4',
    featured: true,
    notes: [
      'Join us in person at 1219 N Main St, Lapel, IN 46051—Sunday Small Groups begin at 9:00 AM and Sunday Worship starts at 10:45 AM.',
      'Our mission is to help people Know God, Grow and find freedom, Discover their purpose and gifts, and Go make a difference for God.',
      'Wednesday nights from 6:00 – 7:30 PM feature Kids Club, Amped Teens, Ladies & Men’s classes—plus free hot meals served to students during the school year.',
    ],
  },
  {
    id: 'sunday-know-god',
    title: 'Know God: Working Towards a Brighter Future',
    series: 'Know • Grow • Discover • Go',
    speaker: 'Pastor Andrew Cole',
    date: 'Sunday 10:45 AM Series',
    duration: 'Watch on Facebook Live',
    scripture: 'Jeremiah 29:11–13',
    summary:
      'Discovering how a living relationship with Jesus anchors our families, strengthens our town, and turns everyday faith into community-wide compassion across Lapel and Madison County.',
    thumbnail: '/images/daybreak/og-banner.jpg',
    thumbnailAlt: 'Daybreak Community Church building at 1219 N Main St in Lapel, Indiana',
    videoUrl: 'https://www.facebook.com/lapeldaybreak/',
    audioUrl: 'https://www.facebook.com/lapeldaybreak/',
    notes: [
      'Our strength lies not only in the words we stand by, but through the actions of our love for neighbors.',
      'Knowing God personally transforms how we show up at home, at work, and across Lapel.',
    ],
  },
  {
    id: 'roots-deep-wide',
    title: 'Our Roots Are Growing Deep and Wide',
    series: 'Community & Outreach',
    speaker: 'Pastor Andrew Cole',
    date: 'Community Heritage Message',
    duration: 'Message Notes & Facebook',
    scripture: 'Ephesians 3:17–19',
    summary:
      'Since 1998, Daybreak Community Church has stood together to serve Lapel, Anderson, Pendleton, and Noblesville through food pantry outreach, recovery support, and faithful biblical teaching.',
    thumbnail: '/images/daybreak/about-soup-kitchen.jpg',
    thumbnailAlt: 'Serving Wednesday night hot meals for Lapel students and families at Daybreak Community Church',
    videoUrl: 'https://www.facebook.com/lapeldaybreak/',
    audioUrl: 'https://www.facebook.com/lapeldaybreak/',
    notes: [
      'Working together lets a church family meet practical needs—from Wednesday student hot meals to LapelFoodPantry.com drives.',
      'We love God! We love people! We love YOU!',
    ],
  },
  {
    id: 'alex-corner-youth',
    title: 'Faith, Joy & Melody for the Next Generation',
    series: 'Youth & Next Gen',
    speaker: 'Alex Small',
    date: 'Wednesday Youth Highlight',
    duration: 'Youth Ministry · Wed 6:00 PM',
    scripture: '1 Timothy 4:12',
    summary:
      'Youth Pastor Alex Small shares how music, authentic friendship, and inspiring messages help teens build a joyful, resilient faith every Wednesday from 6:00 – 7:30 PM at 1219 N Main St.',
    thumbnail: '/images/daybreak/activities-bg.jpg',
    thumbnailAlt: 'Youth and community ministry gatherings at Daybreak Community Church in Lapel',
    videoUrl: 'https://www.facebook.com/lapeldaybreak/',
    audioUrl: 'https://www.facebook.com/lapeldaybreak/',
    notes: [
      'Amped Teens meet every Wednesday from 6:00 – 7:30 PM for music, honest conversation, games, and hot meals during the school year.',
      'Over 30 young adults also stay connected through coed softball, volleyball, and 3-on-3 basketball.',
    ],
  },
  {
    id: 'one-step-recovery',
    title: 'Grow & Find Freedom: One Step at a Time',
    series: 'Know • Grow • Discover • Go',
    speaker: 'Pastor Andrew Cole',
    date: 'Recovery & Care Message',
    duration: 'Message Notes & Facebook',
    scripture: 'Galatians 5:1',
    summary:
      'Walking together in grace, honest accountability, and sober living through Daybreak’s Recovery Programs, prayer groups, and personal growth classes.',
    thumbnail: '/images/daybreak/outreach-recovery.jpg',
    thumbnailAlt: 'Recovery programs and compassionate care at Daybreak Community Church',
    videoUrl: 'https://www.facebook.com/lapeldaybreak/',
    audioUrl: 'https://www.facebook.com/lapeldaybreak/',
    notes: [
      'Freedom is not walked out alone—healing grows in a supportive, judgment-free church family.',
      'Call (765) 534-4555 or submit a confidential note on our Prayer Requests page to connect with Pastor Andrew Cole.',
    ],
  },
  {
    id: 'go-make-a-difference',
    title: 'Discover Your Gifts & Go Into the World',
    series: 'Community & Outreach',
    speaker: 'Naomi Small',
    date: 'Children & Family Spotlight',
    duration: 'Family & Kids · Sun & Wed',
    scripture: 'Matthew 28:19–20',
    summary:
      'Pastor of Children’s Ministries Naomi Small shares how joyful kids classrooms, creative crafts, music, and local food drives help every generation discover their role in the Kingdom.',
    thumbnail: '/images/daybreak/outreach-missions.jpg',
    thumbnailAlt: 'Community outreach and global missions supported by Daybreak Community Church',
    videoUrl: 'https://www.facebook.com/lapeldaybreak/',
    audioUrl: 'https://www.facebook.com/lapeldaybreak/',
    notes: [
      'Children learn about Jesus through safe check-in, creative crafts, lively games, and uplifting music every Sunday and Wednesday.',
      'Ask our pastoral team how your family can plug in and serve alongside Daybreak.',
    ],
  },
];
