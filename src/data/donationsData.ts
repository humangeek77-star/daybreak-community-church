export interface GivingFund {
  id: string;
  name: string;
  description: string;
}

export interface ImpactAllocation {
  label: string;
  percentage: number;
  description: string;
  color: string;
}

export const donationsData = {
  eyebrow: 'Generosity & Community Impact',
  headline: 'Partner with Daybreak to make a lasting difference.',
  subheadline:
    'Your generosity fuels Sunday worship, Wednesday night classes and hot meals for students, our Food Donations Drop-Off Center, Recovery Programs, and Overseas Missions across Lapel and beyond.',
  paypalEmail: 'onlinedonations@lapeldaybreak.com',
  paypalDirectUrl:
    'https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=onlinedonations@lapeldaybreak.com&item_name=Daybreak%20Community%20Church&currency_code=USD',
  scripture: {
    quote:
      'Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.',
    reference: '2 Corinthians 9:7',
  },
  presetAmounts: [25, 50, 100, 250, 500],
  funds: [
    {
      id: 'general',
      name: 'General Tithe & Church Ministry',
      description:
        'Supports Sunday 10:45 AM worship, Wednesday 6:00 PM classes, Kids & Youth ministries, and our Main St church.',
    },
    {
      id: 'meals-youth',
      name: 'Wednesday Kids Hot Meals & Youth',
      description:
        'Provides free hot meals to students on Wednesday nights during the school year, plus kids & teen camp scholarships.',
    },
    {
      id: 'missions',
      name: 'Overseas Missions',
      description:
        'Reinforces our commitment to empower communities overseas with resources and lasting Kingdom opportunities.',
    },
    {
      id: 'recovery',
      name: 'Recovery Programs & Local Care',
      description:
        'Supports sober living initiatives, local family relief, and our Food Donations Drop-Off Center.',
    },
  ] as GivingFund[],
  impactAllocations: [
    {
      label: 'Sunday Worship, Kids & Youth Ministries',
      percentage: 45,
      description:
        'Weekly services, Wednesday classes for kids, teens, ladies & men, and student hot meals.',
      color: '#1A3668',
    },
    {
      label: 'Local Food Outreach & Recovery Care',
      percentage: 25,
      description:
        'Food Donations Drop-Off Center, Lapel community outreach, and sober living recovery support.',
      color: '#C47A2C',
    },
    {
      label: 'Overseas Missions & Partnerships',
      percentage: 15,
      description:
        'Equipping global partners and creating opportunities for those in need around the world.',
      color: '#486B9E',
    },
    {
      label: '1219 N Main St Church & Community Activities',
      percentage: 15,
      description:
        'Keeping our Lapel building open for sports ministry, marriage retreats, game nights, and town events.',
      color: '#9BA8B8',
    },
  ] as ImpactAllocation[],
  otherWays: [
    {
      id: 'paypal',
      title: 'Direct PayPal Giving',
      badge: 'Official Online Portal',
      detail:
        'Send one-time or recurring donations securely to onlinedonations@lapeldaybreak.com via Daybreak Community Church’s official PayPal donation portal.',
      copyValue: 'onlinedonations@lapeldaybreak.com',
      actionLabel: 'Copy Giving Email',
    },
    {
      id: 'mail',
      title: 'In-Person & By Mail',
      badge: '1219 N Main St, Lapel',
      detail:
        'Give in person during Sunday 10:45 AM worship or Wednesday 6:00 PM gatherings, or mail checks payable to Daybreak Community Church to 1219 N Main St, Lapel, IN 46051.',
      actionLabel: 'Call (765) 534-4555',
    },
    {
      id: 'pantry',
      title: 'Food Pantry & In-Kind Donations',
      badge: 'LapelFoodPantry.com',
      detail:
        'Drop off non-perishable food items at our Food Donations Drop-Off Center, or make monetary gifts directly to our partners at LapelFoodPantry.com.',
      externalUrl: 'https://lapelfoodpantry.com',
      actionLabel: 'Visit LapelFoodPantry.com',
    },
  ],
  faqs: [
    {
      question: 'How are online donations processed for Daybreak Community Church?',
      answer:
        'Online gifts are processed securely through Daybreak Community Church’s official PayPal donation account (onlinedonations@lapeldaybreak.com). Selecting an amount and fund above opens PayPal pre-filled with your gift.',
    },
    {
      question: 'Can I give directly to the Lapel Food Pantry?',
      answer:
        'Yes! Daybreak collects physical food donations at our 1219 N Main St Drop-Off Center, and we encourage direct monetary donations to our local partners at LapelFoodPantry.com.',
    },
    {
      question: 'Are contributions tax-deductible?',
      answer:
        'Yes. Daybreak Community Church is a local religious organization serving Lapel since 1998. PayPal sends an immediate confirmation email for your records, and our office can provide annual giving statements upon request at (765) 534-4555.',
    },
    {
      question: 'How does my gift help local students?',
      answer:
        'During the school year, Daybreak serves hot meals to kids on Wednesday nights at 6:00 PM—recognizing that for some students in our community, this may be their only hot meal of the evening.',
    },
  ],
};
