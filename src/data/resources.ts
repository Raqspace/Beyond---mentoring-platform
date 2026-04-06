import type { Resource } from '../types';

export const resources: Resource[] = [
  {
    id: 'res-1',
    title: 'Career Compass Toolkit',
    description:
      'Worksheets for goal setting, skills audit, and 90-day plans tailored to career transitions.',
    category: 'career growth',
    url: '#',
    tag: 'Free download',
  },
  {
    id: 'res-2',
    title: 'Leading with Empathy (course)',
    description:
      'Self-paced modules on facilitation, hard conversations, and psychological safety for new leads.',
    category: 'leadership',
    url: '#',
  },
  {
    id: 'res-3',
    title: 'Community Coffee Chats',
    description:
      'Monthly virtual meetups to practice elevator pitches and expand your circle with intention.',
    category: 'networking',
    url: '#',
    tag: 'Live events',
  },
  {
    id: 'res-4',
    title: 'STEM Scholarships Directory',
    description:
      'Curated list of scholarships and fellowships prioritizing Black women and other underrepresented students.',
    category: 'scholarships',
    url: '#',
  },
  {
    id: 'res-5',
    title: 'Peer Support Circles',
    description:
      'Facilitated small groups focused on burnout, boundaries, and celebrating wins—no advice, just witness.',
    category: 'community support',
    url: '#',
    tag: 'Application required',
  },
  {
    id: 'res-6',
    title: 'Negotiation Scripts Library',
    description:
      'Templates for offer conversations, promotion asks, and scope-setting with managers.',
    category: 'career growth',
    url: '#',
  },
  {
    id: 'res-7',
    title: 'Board Readiness Primer',
    description:
      'Overview of governance basics and how to find advisory roles aligned with your expertise.',
    category: 'leadership',
    url: '#',
  },
  {
    id: 'res-8',
    title: 'Alumni Mentorship Mixer',
    description:
      'Speed-networking with graduates from HBCUs and regional cohort programs; virtual option each quarter.',
    category: 'networking',
    url: '#',
  },
];

export const resourceCategoryLabels: Record<Resource['category'], string> = {
  'career growth': 'Career growth',
  leadership: 'Leadership',
  networking: 'Networking',
  scholarships: 'Scholarships',
  'community support': 'Community support',
};
