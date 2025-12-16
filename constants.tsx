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
    name: 'Dale Harper',
    role: 'Founder, Pure Services',
    content: "The new Pure Services site finally looks as premium as our work. Bookings are up and customers say it’s much easier to get a quote.",
    avatar: 'https://picsum.photos/seed/pureservices/100/100',
    rating: 5,
  },
  {
    id: 2,
    name: 'Kamal Omar ',
    role: 'Owner, The Vanilla Pod',
    content: "The Vanilla Pod site feels like our café—warm and inviting. Online enquiries and private bookings jumped within weeks.",
    avatar: 'https://picsum.photos/seed/vanillapod/100/100',
    rating: 5,
  },
  {
    id: 3,
    name: 'Marissa Blake',
    role: 'COO, Synergy Private Health',
    content: "Patients love the clarity of the new Synergy site—membership questions dropped and online consult requests climbed.",
    avatar: 'https://picsum.photos/seed/synergy/100/100',
    rating: 5,
  },
];