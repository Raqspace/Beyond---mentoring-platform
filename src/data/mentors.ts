import type { Mentor } from '../types';

export const mentors: Mentor[] = [
  {
    id: '1',
    name: 'Amara Okonkwo',
    photoUrl:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop',
    title: 'Senior Product Manager',
    company: 'Northbridge Health',
    bio: 'I focus on helping early-career professionals transition into product roles with clarity and confidence. I especially love working with folks from non-traditional backgrounds.',
    skills: ['Product strategy', 'Stakeholder management', 'User research'],
    interests: ['Healthcare equity', 'Career pivots', 'Public speaking'],
    availability: '2 mentee slots · Evenings ET',
    mentoringAreas: [
      'Breaking into product',
      'Interview prep',
      'Navigating imposter feelings',
    ],
    email: 'amara.okonkwo@example.com',
  },
  {
    id: '2',
    name: 'Jordan Reeves',
    photoUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    title: 'Engineering Manager',
    company: 'Meridian Labs',
    bio: 'Former bootcamp grad turned EM. I mentor engineers aiming for leadership without losing their craft, and I’m passionate about inclusive team culture.',
    skills: ['People management', 'Technical architecture', 'Hiring'],
    interests: ['Open source', 'Mentoring circles', 'Remote teams'],
    availability: '1 mentee slot · Saturday mornings',
    mentoringAreas: [
      'Engineering leadership',
      'Promotion conversations',
      '1:1 effectiveness',
    ],
    email: 'jordan.reeves@example.com',
  },
  {
    id: '3',
    name: 'Priya Narasimhan',
    photoUrl:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    title: 'UX Research Lead',
    company: 'Canvas & Co.',
    bio: 'Researcher and facilitator helping designers and PMs build research practice from scratch. I enjoy pairing on portfolio reviews and research plans.',
    skills: ['Qualitative research', 'Workshop design', 'Design systems'],
    interests: ['Accessibility', 'Community design', 'Writing'],
    availability: '3 mentee slots · Lunch hours PT',
    mentoringAreas: ['UX research careers', 'Portfolio feedback', 'Facilitation'],
    email: 'priya.n@example.com',
  },
  {
    id: '4',
    name: 'Tasha Williams',
    photoUrl:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    title: 'Director of Early Talent',
    company: 'Harbor Finance',
    bio: 'I help students and new grads navigate finance and consulting paths, negotiate offers, and build professional presence.',
    skills: ['Recruiting', 'Offer negotiation', 'Resume review'],
    interests: ['HBCU partnerships', 'Scholarships', 'First-gen students'],
    availability: 'Monthly group + 1:1s by request',
    mentoringAreas: ['Internship search', 'Interview practice', 'Networking'],
    email: 'tasha.williams@example.com',
  },
  {
    id: '5',
    name: 'Elena Morales',
    photoUrl:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
    title: 'Founder & Career Coach',
    company: 'Route Forward Coaching',
    bio: 'Certified coach supporting women of color in leadership transitions. We’ll clarify goals, boundaries, and next steps that honor your values.',
    skills: ['Executive coaching', 'Personal branding', 'Burnout prevention'],
    interests: ['Entrepreneurship', 'Board service', 'Sabbaticals'],
    availability: 'Waitlist opens monthly',
    mentoringAreas: [
      'Leadership identity',
      'Managing up',
      'Life-work integration',
    ],
    email: 'elena.morales@example.com',
  },
  {
    id: '6',
    name: 'Michelle Adusei',
    photoUrl:
      'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&h=400&fit=crop',
    title: 'Data Science Manager',
    company: 'Citywide Analytics',
    bio: 'Statistician turned manager. I mentor analysts moving into data science and help build interview-ready project portfolios.',
    skills: ['Python', 'SQL', 'Experimentation'],
    interests: ['Civic tech', 'Teaching', 'Running'],
    availability: '2 mentee slots · Biweekly',
    mentoringAreas: [
      'ML fundamentals',
      'Case interviews',
      'Presenting to executives',
    ],
    email: 'michelle.adusei@example.com',
  },
];

export const allMentorSkills = [
  ...new Set(mentors.flatMap((m) => m.skills)),
].sort();
export const allMentorInterests = [
  ...new Set(mentors.flatMap((m) => m.interests)),
].sort();
