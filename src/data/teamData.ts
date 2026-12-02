export type TeamDepartment = 'All' | 'Lead Pastor' | 'Youth Ministry' | 'Children’s Ministries';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: Exclude<TeamDepartment, 'All'>;
  email: string;
  photo: string;
  shortBio: string;
  fullBio: string[];
  focusArea: string;
  scheduleNote: string;
  featuredLead?: boolean;
}

export const teamData = {
  eyebrow: 'Pastoral Team • Lapel, Indiana',
  headline: 'Daybreak Community Church Leadership.',
  subheadline:
    'Meet the pastoral team serving Lapel, Anderson, Pendleton, and Noblesville—dedicated to helping every generation Know God, Grow and find freedom, Discover their purpose, and Go make a difference.',
  leadLetter: {
    quote:
      'At Daybreak Community Church we are making a difference in the hearts and minds of those that we meet. We love God! We love people! We love YOU!',
    author: 'Pastor Andrew Cole',
    title: 'Lead Pastor • Daybreak Community Church',
  },
  members: [
    {
      id: 'team-andrew-cole',
      name: 'Andrew Cole',
      role: 'Lead Pastor',
      department: 'Lead Pastor',
      email: 'acole@lapeldaybreak.com',
      photo: '/images/daybreak/team-andrew-cole.png',
      shortBio:
        'Joined Daybreak Community Church with the vision and drive to improve our church with experience and integrity.',
      fullBio: [
        'Andrew Cole joined Daybreak Community Church with the vision and drive to improve upon our Church, and is focused on developing the organization with experience and integrity.',
        'Pastor Andy welcomes guests every Sunday at 10:45 AM (in person at 1219 N Main St and online) and leads our church’s mission to help people Know God, Grow and find freedom, Discover their purpose and gifts, and Go make a difference for God.',
      ],
      focusArea: 'Vision, Sunday Teaching & Community Outreach',
      scheduleNote: 'Sundays 10:45 AM • (765) 534-4555',
      featuredLead: true,
    },
    {
      id: 'team-alex-small',
      name: 'Alex Small',
      role: 'Youth Pastor',
      department: 'Youth Ministry',
      email: 'tjohnson@lapeldaybreak.com',
      photo: '/images/daybreak/team-alex-small.jpg',
      shortBio:
        'Dedicated to uplifting our teens through the power of music, inspiring messages, faith, and joy.',
      fullBio: [
        'Welcome to Alex’s Corner! Here, a talented individual with a deep love for the Lord is dedicated to uplifting our teens through the power of music and inspiring, fun messages.',
        'Join us on a journey filled with faith and joy as we explore the beautiful intersection of youth and melody—including Wednesday night teen gatherings at 6:00 PM, youth camps, and young adult community!',
      ],
      focusArea: 'Youth Ministry, Music & Teen Camp',
      scheduleNote: 'Wednesdays 6:00 PM at 1219 N Main St',
    },
    {
      id: 'team-naomi-small',
      name: 'Naomi Small',
      role: "Pastor of Children's Ministries",
      department: 'Children’s Ministries',
      email: 'gbloom@lapeldaybreak.com',
      photo: '/images/daybreak/team-naomi-small.jpg',
      shortBio:
        'Radiates love for the Lord and engages kids through creative crafts, lively games, and uplifting music.',
      fullBio: [
        'Naomi is a truly gifted children’s ministry leader who radiates love for the Lord and a passion for teaching kids. She brings joy and excitement to her lessons, engaging children through creative crafts, lively games, and uplifting music.',
        'With each message, Naomi inspires young hearts to learn about Jesus in a fun and memorable way. Her dedication makes every moment in ministry a delightful adventure for both kids and their families.',
      ],
      focusArea: 'Children’s Classes, Crafts, Games & Kids Camp',
      scheduleNote: 'Sundays 10:45 AM & Wednesdays 6:00 PM',
    },
  ] as TeamMember[],
  leadershipValues: [
    {
      number: '01',
      title: 'Action Over Words',
      detail:
        'Our strength lies not only in the words we stand by, but through tangible initiatives like student hot meals and the Lapel Food Pantry.',
    },
    {
      number: '02',
      title: 'Every Generation Valued',
      detail:
        'From joyful children’s crafts and teen music nights to young adult sports leagues, marriage retreats, and recovery support.',
    },
    {
      number: '03',
      title: 'Experience & Integrity',
      detail:
        'Serving Lapel, Anderson, Pendleton, and Noblesville since 1998 with transparent leadership and open doors.',
    },
  ],
};
