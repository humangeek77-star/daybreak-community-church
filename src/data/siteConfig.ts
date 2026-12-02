export interface NavItem {
  label: string;
  path: string;
  description: string;
}

export interface ServiceTime {
  label: string;
  shortLabel: string;
  time: string;
  notes: string;
}

export const siteConfig = {
  name: 'Daybreak Community Church',
  shortName: 'Daybreak',
  subName: 'Community Church',
  logoUrl: '/images/daybreak/logo.png',
  motto: 'Know • Grow • Discover • Go',
  tagline:
    'Our mission is to help people Know God, Grow and find freedom, Discover their purpose and gifts, and Go make a difference for God!',
  established: '1998',
  servingAreas: 'Serving Lapel, Anderson, Pendleton, Noblesville & surrounding communities',
  location: {
    street: '1219 N Main St',
    cityStateZip: 'Lapel, IN 46051',
    fullAddress: '1219 N Main St, Lapel, IN 46051',
    campusName: 'Daybreak Community Church',
    directionsUrl: 'https://maps.google.com/?cid=3493494101812031259',
    parkingNote:
      'Free parking right in front of 1219 N Main St and along Main Street, with step-free access through the main front doors under the white columns.',
  },
  contact: {
    email: 'acole@lapeldaybreak.com',
    donationsEmail: 'onlinedonations@lapeldaybreak.com',
    phone: '(765) 534-4555',
    phoneHref: 'tel:+17655344555',
    officeHours: 'Sun 9:00 AM Small Groups · Sun 10:45 AM Worship · Wed 6:00 PM Classes',
  },
  googleReviews: {
    rating: '4.9',
    count: 31,
    url: 'https://maps.google.com/?cid=3493494101812031259',
    facebookFollowers: '1,543+',
  },
  paypalDonateBaseUrl:
    'https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=onlinedonations@lapeldaybreak.com&currency_code=USD',
  partners: {
    foodPantryUrl: 'https://lapelfoodpantry.com',
    foodPantryName: 'Lapel Food Pantry',
  },
  serviceTimes: [
    {
      label: 'Sunday Small Groups',
      shortLabel: 'Small Groups',
      time: '9:00 – 9:55 AM',
      notes: 'Welcoming Bible study and fellowship classes for every age before worship',
    },
    {
      label: 'Sunday Worship Service',
      shortLabel: 'Sunday Worship',
      time: '10:45 AM – 12:00 PM',
      notes: 'In-person at 1219 N Main St, Lapel & live online broadcast (EDT)',
    },
    {
      label: 'Wednesday Classes & Kids Club',
      shortLabel: 'Wednesday Nights',
      time: '6:00 – 7:30 PM',
      notes: 'Kids Club, Amped Teens, Ladies & Men + free hot meals for students (school year)',
    },
  ] as ServiceTime[],
  socials: {
    facebook: 'https://www.facebook.com/lapeldaybreak/',
    instagram: 'https://instagram.com/lapeldaybreak',
    twitter: 'https://twitter.com/LapelDaybreak',
    pinterest: 'https://pinterest.com/lapeldaybreak',
    snapchat: 'https://snapchat.com/lapeldaybreak',
    googleMaps: 'https://maps.google.com/?cid=3493494101812031259',
  },
  navigation: [
    { label: 'Home', path: '/', description: 'Welcome, Story & Schedule' },
    { label: 'Watch Online', path: '/watch', description: 'Live Broadcast & Past Messages' },
    { label: 'Donations', path: '/donations', description: 'Support Daybreak & Giving' },
    { label: 'Members', path: '/members', description: 'Classes, Sports & Getting Involved' },
    { label: 'Meet the Team', path: '/team', description: 'Pastoral Team & Leadership' },
    { label: 'Events Calendar', path: '/events', description: 'Upcoming Gatherings & Calendar' },
  ] as NavItem[],
  visitorLinks: [
    { label: 'Plan Your Visit', path: '/visit', description: 'What to expect, parking & kids' },
    { label: 'What We Believe', path: '/beliefs', description: 'Core beliefs, mission & story' },
    { label: 'Prayer Requests', path: '/prayer', description: 'Share a confidential prayer need' },
  ] as NavItem[],
};
