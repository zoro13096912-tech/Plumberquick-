import { Service, Testimonial, PricingPackage } from '../types';

export const services: Service[] = [
  {
    id: 'leak-detection',
    title: 'Precision Leak Repair',
    description: 'Advanced thermal & acoustic detection. We pinpoint and fix hidden water leaks under floors and behind walls without destructive tearing.',
    iconName: 'Droplet',
    startingPrice: '$149',
    popularFor: 'Burst pipes, slab leaks, mystery drips',
    features: [
      'Non-invasive sensor mapping',
      'Copper and PEX piping experts',
      'Water damage prevention assessment',
      'Full pipe integrity inspection'
    ]
  },
  {
    id: 'drain-cleaning',
    title: 'Hydro-Jetting & Drain Cleaning',
    description: 'High-pressure water blasting and electronic snakes to completely clear grease, tree roots, scale, and obstructions from your sewer lines.',
    iconName: 'Sparkles',
    startingPrice: '$99',
    popularFor: 'Backed-up sinks, slow bathtubs, clogged sewers',
    features: [
      'HD camera inspection included',
      'Bio-benign eco-cleaners only',
      'Prevents recurring root infiltration',
      '12-month clog-free guarantee'
    ]
  },
  {
    id: 'water-heater',
    title: 'Water Heater Repair & Install',
    description: 'Immediate diagnostic and maintenance for traditional tank heaters and high-efficiency tankless units. Keep your hot water flowing.',
    iconName: 'Flame',
    startingPrice: '$189',
    popularFor: 'Cold showers, rattling tanks, sudden leaks',
    features: [
      'Same-day replacement available',
      'Tankless conversion diagnostics',
      'Anode rod & sediment flush',
      'Energy-efficiency tuning'
    ]
  },
  {
    id: 'emergency-plumbing',
    title: '24/7 Rapid Emergency Response',
    description: 'Burst pipelines, rising toilet floods, or main shutoff failures. Our dedicated radio-dispatched vehicles are ready to respond under 45 minutes.',
    iconName: 'Clock',
    startingPrice: '$199',
    popularFor: 'Sump pump failures, major overflows, holiday disasters',
    features: [
      'Live dispatching (never voicemail)',
      'Immediate main valve shutoff guidance',
      'Fully stocked service vans on-call',
      'Prioritized emergency containment'
    ]
  }
];

export const pricingPackages: PricingPackage[] = [
  {
    id: 'diagnostic',
    name: 'Standard Diagnostic & Inspection',
    price: '$79',
    billing: ' waived upon immediate repair service',
    description: 'Perfect for homes with troubleshooting issues, minor drips, or mystery noises.',
    isPopular: false,
    features: [
      'Comprehensive leak checklist',
      'Water pressure checking',
      'Camera-assisted pipe inspect',
      'Upfront transparent flat-rate quote',
      'Waived if you hire us to implement the fix'
    ]
  },
  {
    id: 'clog-buster',
    name: 'Premium Drain Clog-Free Package',
    price: '$189',
    billing: 'per single line clearance',
    description: 'Our most popular service to completely clean and warrant a single main or secondary outlet drain.',
    isPopular: true,
    badge: 'CONVERSION CHAMP',
    features: [
      'Electronic snake line clearance',
      'Full fiber-optic camera mapping',
      'Hydro-jetting booster upgrade option',
      'Rooter inspection & scale testing',
      'Unconditional 1-Year Clutter-Free Rule'
    ]
  },
  {
    id: 'home-safety',
    name: 'Total Home Plumbing Safeguard',
    price: '$299',
    billing: 'Complete system inspection',
    description: 'An elite multi-point audit checking all valves, pumps, drains, and pressure regulators designed for absolute peace of mind.',
    isPopular: false,
    features: [
      'Inspection of all active appliance hookups',
      'Main sewer line lateral camera run',
      'Water heater sediment flush & tuning',
      'Water pressure regulator check',
      '15% ongoing priority service discount'
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Marcus Henderson',
    location: 'Oakville Resident',
    rating: 5,
    text: 'A burst pipe flooded my crawlspace at 11:30 PM on a Sunday. PlumbQuick was at my front door by midnight in full uniform. Truly professional, extremely fast, and explained exactly how they would contain the issue. Recommend to everyone!',
    date: '3 days ago',
    avatarSeed: 'marcus'
  },
  {
    id: 't2',
    name: 'Sarah Lindqvist',
    location: 'Westside Homeowner',
    rating: 5,
    text: 'I converted my old bulky tank heater to a tankless unit. Not only did they complete the job under 4 hours, but they kept the basement spotless. Lower water bills, endless steamy showers, and the price matched the quote perfectly.',
    date: '1 week ago',
    avatarSeed: 'sarah'
  },
  {
    id: 't3',
    name: 'Robert Cheng',
    location: 'Property Administrator',
    rating: 5,
    text: 'Having managed multiple commercial units, reliable plumbers are hard to find. These guys are always on time, transparent with pricing, and use HD pipe-cameras to show us the actual root damage before quoting anything. 10/10.',
    date: '2 weeks ago',
    avatarSeed: 'robert'
  },
  {
    id: 't4',
    name: 'Olivia Martinez',
    location: 'Downtown Condo Owner',
    rating: 5,
    text: 'The absolute best plumbing experience ever. Honest, professional, clean boot covers to keep my rugs spotless, and exceptionally friendly. Outstanding customer service and a super intuitive online booking step!',
    date: '1 month ago',
    avatarSeed: 'olivia'
  }
];

export const faqs = [
  {
    q: 'How fast can you arrive for an emergency plumbing call?',
    a: 'For major active emergencies like flooding water or sewer back-ups, our average response time is under 45 minutes anywhere in our service area. We dispatch nearest vehicles immediately.'
  },
  {
    q: 'Do you charge by the hour or flat-rate?',
    a: 'We work strictly on upfront, flat-rate pricing. You will know the exact cost of the labor & materials down to the dollar before any work actually begins. No hidden overtime fees, no surprise extras, no matter how long the job takes.'
  },
  {
    q: 'Are your plumbers licensed, insured, and certified?',
    a: 'Absolutely. Every member of our dispatch field crew is a fully licensed, background-checked, and highly trained master plumber carrying comprehensive liability insurance for your absolute protection.'
  },
  {
    q: 'Do you guarantee your plumbing work?',
    a: 'Yes, all of our service repairs carry a minimum of 1-year parts & labor warranty. Major installations such as tankless water heaters and lateral sewer line replacements carry warranties up to 10 years.'
  }
];
