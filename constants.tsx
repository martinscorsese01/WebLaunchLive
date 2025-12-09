import {
  Layout,
  Code2,
  ShoppingCart,
  Palette,
  Rocket,
  Search,
  Smartphone,
} from 'lucide-react';
import { Service, Project, Testimonial, NavLink } from './types';

const pureservicesImg = new URL('./tilepictures/pureservices.jpg', import.meta.url).href;
const vanillapodImg = new URL('./tilepictures/vanillapod.jpg', import.meta.url).href;
const tile3Img = new URL('./tilepictures/3.jpg', import.meta.url).href;
const tile4Img = new URL('./tilepictures/4.jpg', import.meta.url).href;
const tile5Img = new URL('./tilepictures/5.jpg', import.meta.url).href;
const tile6Img = new URL('./tilepictures/6.jpg', import.meta.url).href;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#testimonials' },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Web Design',
    description: 'Stunning, user-centric designs that capture your brand essence and convert visitors into loyal customers.',
    icon: Palette,
  },
  {
    id: 2,
    title: 'Web Development',
    description: 'Robust, scalable, and high-performance websites built with the latest technologies (React, Next.js).',
    icon: Code2,
  },
  {
    id: 3,
    title: 'E-commerce',
    description: 'Seamless shopping experiences with secure payment gateways and intuitive inventory management.',
    icon: ShoppingCart,
  },
  {
    id: 4,
    title: 'UI/UX Design',
    description: 'Data-driven user interfaces and experiences that reduce friction and increase engagement.',
    icon: Layout,
  },
  {
    id: 5,
    title: 'Branding',
    description: 'Complete brand identity packages including logo design, typography, and visual style guides.',
    icon: Rocket,
  },
  {
    id: 6,
    title: 'SEO & Optimization',
    description: 'Technical SEO and performance tuning to ensure your site ranks high and loads instantly.',
    icon: Search,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Pure Services',
    category: 'Home Services',
    image: pureservicesImg,
    tags: ['Home', 'Repairs', 'Services'],
    url: 'https://pureservicesdale.vercel.app/',
  },
  {
    id: 2,
    title: 'The Vanilla Pod',
    category: 'Cafe & Patisserie',
    image: vanillapodImg,
    tags: ['Cafe', 'Food', 'Local'],
    url: 'https://example.com/luxe-interiors',
  },
  {
    id: 3,
    title: 'Merne at Lighthouse',
    category: 'Restaurant',
    image: tile3Img,
    tags: ['Dining', 'Weddings', 'Events'],
    url: 'https://www.merne.com.au/',
  },
  {
    id: 4,
    title: 'Synergy Private Health',
    category: 'Healthcare',
    image: tile4Img,
    tags: ['Wellness', 'Concierge Care', 'Health'],
    url: 'https://www.synergyprivatehealth.com/',
  },
  {
    id: 5,
    title: 'Youthful Medicine',
    category: 'Aesthetics & Wellness',
    image: tile5Img,
    tags: ['Longevity', 'Aesthetics', 'Wellness'],
    url: 'https://youthfulmedicine.com/',
  },
  {
    id: 6,
    title: 'Diamante',
    category: 'Web3',
    image: tile6Img,
    tags: ['Privacy', 'Web3', 'SDK'],
    url: 'https://www.diamante.io/',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'CEO, TechStart',
    content: "WebLaunch completely transformed our online presence. Our conversion rate tripled within a month of the new site launch.",
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Founder, Urban Coffee',
    content: "The team is incredibly talented and professional. They understood our vision perfectly and delivered a masterpiece.",
    avatar: 'https://picsum.photos/seed/mike/100/100',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Marketing Dir, Luxe Interiors',
    content: "Fast, responsive, and aesthetically pleasing. The best agency experience I've had in 10 years of marketing.",
    avatar: 'https://picsum.photos/seed/elena/100/100',
    rating: 5,
  },
];