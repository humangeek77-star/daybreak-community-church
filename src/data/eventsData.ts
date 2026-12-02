export type EventCategory =
  | 'All'
  | 'Worship'
  | 'Community'
  | 'Youth & Kids'
  | 'Sports & Fellowship'
  | 'Outreach';

export interface ChurchEvent {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  date: string; // YYYY-MM-DD
  endDate?: string;
  startTime: string;
  endTime: string;
  location: string;
  description: string;
  spotsLabel?: string;
  featured?: boolean;
  image?: string;
  registrationRequired: boolean;
}

export const eventsData: ChurchEvent[] = [
  {
    id: 'evt-sun-nov29',
    title: 'Sunday Small Groups & Morning Worship',
    category: 'Worship',
    date: '2026-11-29',
    startTime: '9:00 AM Small Groups · 10:45 AM Worship',
    endTime: '12:00 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Pastor Andrew Cole welcomes you! Join Sunday Small Groups at 9:00 AM, followed by Sunday Worship at 10:45 AM with Nursery & Children’s Ministries led by Naomi Small.',
    spotsLabel: 'Every Sunday · In-Person & Online',
    registrationRequired: false,
  },
  {
    id: 'evt-wed-dec02',
    title: 'Wednesday Classes, Kids Club & Student Hot Meals',
    category: 'Youth & Kids',
    date: '2026-12-02',
    startTime: '6:00 PM',
    endTime: '7:30 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Weekly Kids Club with Pastor Naomi Small, Amped Teens with Youth Pastor Alex Small, Ladies & Men’s Bible study, plus free hot meals served to students during the school year.',
    spotsLabel: 'Every Wednesday · 6:00 – 7:30 PM',
    registrationRequired: false,
  },
  {
    id: 'evt-food-dec05',
    title: 'Winter Food Donations Drop-Off & Lapel Pantry Drive',
    category: 'Outreach',
    date: '2026-12-05',
    startTime: '9:00 AM',
    endTime: '12:00 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Drop off non-perishable food donations at our 1219 N Main St Drop-Off Center to bless local families this winter alongside our partners at LapelFoodPantry.com.',
    spotsLabel: 'Community Food Outreach',
    registrationRequired: false,
  },
  {
    id: 'evt-sun-dec06',
    title: 'Sunday Small Groups & Worship Gathering',
    category: 'Worship',
    date: '2026-12-06',
    startTime: '9:00 AM Small Groups · 10:45 AM Worship',
    endTime: '12:00 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Gather with Daybreak Community Church—serving Lapel, Anderson, Pendleton, and Noblesville since 1998. Nursery and kids check-in open before worship.',
    spotsLabel: 'All Ages Welcome',
    registrationRequired: false,
  },
  {
    id: 'evt-sports-dec08',
    title: 'Young Adult Sports Night: Volleyball & 3-on-3 Basketball',
    category: 'Sports & Fellowship',
    date: '2026-12-08',
    startTime: '6:30 PM',
    endTime: '8:30 PM',
    location: 'Lapel Community Gym',
    description:
      'Join 30+ active young adults in Daybreak’s sports ministry for Coed Volleyball and 3-on-3 Basketball fellowship.',
    spotsLabel: 'Coed • All Skill Levels',
    registrationRequired: true,
  },
  {
    id: 'evt-wed-dec09',
    title: 'Wednesday Night Classes, Prayer & Recovery Support',
    category: 'Youth & Kids',
    date: '2026-12-09',
    startTime: '6:00 PM',
    endTime: '7:30 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Midweek classes for the whole family, hot meals for kids during the school year, prayer groups, and sober living encouragement.',
    spotsLabel: 'Kids • Teens • Adults',
    registrationRequired: false,
  },
  {
    id: 'evt-worship-dec11',
    title: 'Community Game Night & Worship Evening',
    category: 'Sports & Fellowship',
    date: '2026-12-11',
    startTime: '6:30 PM',
    endTime: '8:30 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Bring the family for board games, snacks, acoustic worship, and praying together for Lapel and our surrounding communities.',
    spotsLabel: 'Family Friendly',
    registrationRequired: false,
  },
  {
    id: 'evt-sun-dec13',
    title: 'Sunday Small Groups & Morning Worship',
    category: 'Worship',
    date: '2026-12-13',
    startTime: '9:00 AM Small Groups · 10:45 AM Worship',
    endTime: '12:00 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Sunday morning small groups (9:00 AM) and worship with Pastor Andrew Cole (10:45 AM), Children’s Ministries with Naomi Small, and warm fellowship.',
    spotsLabel: 'In-Person & Facebook Live',
    registrationRequired: false,
  },
  {
    id: 'evt-christmas-eve-dec24',
    title: 'Christmas Eve Candlelight Service',
    category: 'Worship',
    date: '2026-12-24',
    startTime: '6:00 PM',
    endTime: '7:00 PM',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Celebrate the hope and joy of Christmas with the Daybreak family! Enjoy classic carols, a brief encouraging message from Pastor Andrew Cole, and candlelight worship for all ages.',
    spotsLabel: 'Featured Holiday Gathering • All Welcome',
    featured: true,
    image: '/images/daybreak/hero-worship-live.jpg',
    registrationRequired: false,
  },
  {
    id: 'lapel-village-fair-car-show-2027',
    title: 'Annual Lapel Village Fair / Car Show (Summer 2027)',
    category: 'Community',
    date: '2027-07-09',
    endDate: '2027-07-10',
    startTime: '5:00 PM (Jul 9)',
    endTime: '1:00 PM (Jul 10)',
    location: '1219 N Main St, Lapel, IN 46051',
    description:
      'Save the date for Daybreak’s beloved summer outreach tradition in downtown Lapel—noodle making, community fellowship, and welcoming thousands of neighbors on Main Street.',
    spotsLabel: 'Annual Summer Tradition • Save the Date',
    image: '/images/daybreak/activities-bg.jpg',
    registrationRequired: false,
  },
];
