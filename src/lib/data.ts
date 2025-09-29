import { FlaskConical, Building2, Users, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: '#events', label: 'Events' },
  { href: '#features', label: 'Features' },
  { href: '#contact', label: 'Contact' },
];

export interface CollegeEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  category: 'workshop' | 'concert' | 'conference' | 'hackathon';
  popularity: 'high' | 'medium' | 'low';
  price: number;
  image: string;
  registrationLink: string;
}

export const events: CollegeEvent[] = [
  {
    id: 'evt1',
    title: 'AI & Machine Learning Workshop',
    date: '2024-10-15',
    location: 'Tech Park, Room 201',
    description: 'An immersive workshop on the fundamentals and advanced topics in AI and Machine Learning.',
    category: 'workshop',
    popularity: 'high',
    price: 49.99,
    image: 'event-workshop',
    registrationLink: '#',
  },
  {
    id: 'evt2',
    title: 'Annual College Music Fest',
    date: '2024-11-05',
    location: 'Central Auditorium',
    description: 'Experience a night of electrifying performances from various student bands and guest artists.',
    category: 'concert',
    popularity: 'high',
    price: 25.0,
    image: 'event-concert',
    registrationLink: '#',
  },
  {
    id: 'evt3',
    title: 'Future of Tech Conference',
    date: '2024-11-20',
    location: 'Grand Convention Hall',
    description: 'Join industry leaders and visionaries to discuss the future of technology and innovation.',
    category: 'conference',
    popularity: 'medium',
    price: 99.0,
    image: 'event-conference',
    registrationLink: '#',
  },
  {
    id: 'evt4',
    title: '24-Hour Hackathon Challenge',
    date: '2024-12-01',
    location: 'Innovation Hub',
    description: 'Team up and build innovative solutions to real-world problems. Free for all students.',
    category: 'hackathon',
    popularity: 'medium',
    price: 0,
    image: 'event-hackathon',
    registrationLink: '#',
  },
];

export interface CollegeFeature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
}

export const features: CollegeFeature[] = [
  {
    id: 'feat1',
    icon: FlaskConical,
    title: 'State-of-the-Art Labs',
    description: 'Access cutting-edge technology and equipment in our world-class research and development labs.',
    image: 'feature-labs',
  },
  {
    id: 'feat2',
    icon: Building2,
    title: 'Vibrant Campus Life',
    description: 'Engage in a rich and diverse community with over 50 student clubs and year-round activities.',
    image: 'feature-campus',
  },
  {
    id: 'feat3',
    icon: Users,
    title: 'Expert Faculty',
    description: 'Learn from renowned professors and industry experts dedicated to your academic and professional growth.',
    image: 'feature-faculty',
  },
  {
    id: 'feat4',
    icon: Trophy,
    title: 'Championship Sports',
    description: 'Compete at the highest level or cheer on our teams. We foster a spirit of sportsmanship and excellence.',
    image: 'feature-sports',
  },
];
