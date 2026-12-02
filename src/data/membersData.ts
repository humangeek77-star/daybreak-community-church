export interface SmallGroup {
  id: string;
  name: string;
  day: 'Wednesday' | 'Sunday' | 'Weekly' | 'Seasonal';
  time: string;
  location: string;
  category: 'Wednesday Classes' | 'Sports Ministry' | 'Outreach & Care' | 'Fellowship';
  leaders: string;
  highlight?: string;
  description: string;
}

export interface ServingTeam {
  id: string;
  name: string;
  cadence: string;
  summary: string;
  lead: string;
}

export const membersData = {
  announcements: [
    {
      id: 'ann-1',
      tag: 'Wednesdays',
      title: 'Wednesday Night Classes & Student Hot Meals',
      detail:
        'Classes for kids, teens, ladies, and men begin at 6:00 PM—with free hot meals served to students during the school year.',
      date: '6:00 PM',
    },
    {
      id: 'ann-2',
      tag: 'Outreach',
      title: 'Food Donations Drop-Off Center Open',
      detail:
        'Drop off non-perishable items at 1219 N Main St to support our neighbors alongside LapelFoodPantry.com.',
      date: 'Ongoing',
    },
    {
      id: 'ann-3',
      tag: 'Sports',
      title: '30+ Young Adults Active in Sports Ministry',
      detail:
        'Jump into Coed & Men’s Softball, Coed Volleyball, or 3-on-3 Basketball—all skill levels welcome!',
      date: 'Seasonal',
    },
  ],
  smallGroups: [
    {
      id: 'grp-1',
      name: 'Wednesday Kids & Children’s Ministry',
      day: 'Wednesday',
      time: '6:00 PM',
      location: '1219 N Main St • Kids Wing',
      category: 'Wednesday Classes',
      leaders: 'Naomi Small',
      highlight: 'Hot Meals Included',
      description:
        'Creative crafts, lively games, uplifting music, and Bible lessons—plus hot meals served to kids during the school year.',
    },
    {
      id: 'grp-2',
      name: 'Wednesday Youth & Teens ("Alex’s Corner")',
      day: 'Wednesday',
      time: '6:00 PM',
      location: '1219 N Main St • Youth Space',
      category: 'Wednesday Classes',
      leaders: 'Alex Small',
      highlight: 'Music & Hot Meals',
      description:
        'Uplifting teens through music, inspiring fun messages, community friendship, and Wednesday night meals.',
    },
    {
      id: 'grp-3',
      name: 'Ladies & Men’s Wednesday Classes',
      day: 'Wednesday',
      time: '6:00 PM',
      location: '1219 N Main St • Classrooms',
      category: 'Wednesday Classes',
      leaders: 'Daybreak Leadership',
      highlight: 'Bible Study & Prayer',
      description:
        'Dedicated Bible study, personal growth classes, and prayer groups helping adults grow in faith and freedom.',
    },
    {
      id: 'grp-4',
      name: 'Coed & Men’s Softball Teams',
      day: 'Seasonal',
      time: 'League Evenings',
      location: 'Lapel Area Fields',
      category: 'Sports Ministry',
      leaders: 'Daybreak Sports Ministry',
      highlight: '30+ Young Adults',
      description:
        'Part of our vibrant young adult sports ministry—building friendships on and off the diamond.',
    },
    {
      id: 'grp-5',
      name: 'Coed Volleyball & 3-on-3 Basketball',
      day: 'Weekly',
      time: 'Evening Sessions',
      location: 'Community Gym / Church',
      category: 'Sports Ministry',
      leaders: 'Daybreak Sports Ministry',
      highlight: 'Open Gym & Leagues',
      description:
        'High-energy coed volleyball and 3-on-3 basketball nights welcoming young adults from Lapel, Anderson, and Pendleton.',
    },
    {
      id: 'grp-6',
      name: 'Recovery Programs & Sober Living Support',
      day: 'Weekly',
      time: 'Contact for Times',
      location: '1219 N Main St, Lapel',
      category: 'Outreach & Care',
      leaders: 'Pastoral Care Team',
      highlight: 'One Step at a Time',
      description:
        'Compassionate, practical sober living support and encouragement walking alongside individuals and families.',
    },
    {
      id: 'grp-7',
      name: 'Game Nights, Worship Nights & Prayer Groups',
      day: 'Weekly',
      time: 'Monthly & Midweek',
      location: '1219 N Main St, Lapel',
      category: 'Fellowship',
      leaders: 'Daybreak Church Family',
      highlight: 'All Ages Welcome',
      description:
        'Relaxed game nights, village fair noodle-making gatherings, marriage retreats, and unhurried worship & prayer nights.',
    },
    {
      id: 'grp-8',
      name: 'Food Drop-Off & Lapel Pantry Outreach',
      day: 'Weekly',
      time: 'Drop-Off & Packing',
      location: '1219 N Main St, Lapel',
      category: 'Outreach & Care',
      leaders: 'Community Outreach Team',
      highlight: 'LapelFoodPantry.com',
      description:
        'Collecting, sorting, and delivering food donations with our local partners to care for families across Madison County.',
    },
  ] as SmallGroup[],
  growthTrack: [
    {
      step: '01 • Know',
      title: 'Know God',
      when: 'Sundays at 10:45 AM',
      detail:
        'Begin or deepen your relationship with Jesus through weekly Sunday worship in Lapel or online.',
    },
    {
      step: '02 • Grow',
      title: 'Grow & Find Freedom',
      when: 'Wednesdays at 6:00 PM',
      detail:
        'Step into Bible studies, personal growth classes, prayer groups, and supportive Recovery Programs.',
    },
    {
      step: '03 • Discover',
      title: 'Discover Your Purpose',
      when: 'Connect With Our Pastors',
      detail:
        'Uncover your God-given gifts alongside Pastor Andrew Cole, Alex Small, Naomi Small, and our church family.',
    },
    {
      step: '04 • Go',
      title: 'Go Make a Difference',
      when: 'Local & Global Impact',
      detail:
        'Serve students with Wednesday hot meals, support Lapel Food Pantry, join sports ministry, or partner in overseas missions.',
    },
  ],
  servingTeams: [
    {
      id: 'srv-1',
      name: 'Wednesday Student Hot Meals Team',
      cadence: 'Wednesdays during school year',
      summary:
        'Help cook, serve, and clean up warm meals for Lapel kids and teens every Wednesday evening at 6:00 PM.',
      lead: 'Pastoral Team',
    },
    {
      id: 'srv-2',
      name: 'Children’s Ministries Team',
      cadence: 'Sundays & Wednesdays',
      summary:
        'Partner with Naomi Small to lead creative crafts, games, music, and Bible adventures for kids.',
      lead: 'Naomi Small',
    },
    {
      id: 'srv-3',
      name: 'Youth & Music Ministry',
      cadence: 'Wednesdays & Camps',
      summary:
        'Serve alongside Youth Pastor Alex Small mentoring teens through music, fun events, and youth camp.',
      lead: 'Alex Small',
    },
    {
      id: 'srv-4',
      name: 'Food Drop-Off & Village Fair Team',
      cadence: 'Ongoing & Annual Events',
      summary:
        'Coordinate food donations for LapelFoodPantry.com, Village Fair noodle making, Trunk n Treat, and town outreach.',
      lead: 'Pastor Andrew Cole',
    },
  ] as ServingTeam[],
  resources: [
    { title: 'Sunday Service Info & Directions', meta: '1219 N Main St, Lapel, IN 46051', badge: '10:45 AM' },
    { title: 'Wednesday Night Classes Schedule', meta: 'Kids, Teens, Ladies & Men + Hot Meals', badge: '6:00 PM' },
    { title: 'Lapel Food Pantry Partner Site', meta: 'Direct monetary food donations', badge: 'External', href: 'https://lapelfoodpantry.com' },
    { title: 'Existing Wix Member Portal', meta: 'Original Daybreak member sign-in', badge: 'Portal', href: 'https://www.lapeldaybreak.com/members' },
  ],
};
