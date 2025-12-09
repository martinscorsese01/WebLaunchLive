import { 
  Layout, 
  Code2, 
  ShoppingCart, 
  Palette, 
  Rocket, 
  Search, 
  Smartphone 
} from 'lucide-react';
import { Service, Project, Testimonial, NavLink } from './types';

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
    title: 'FinTech Dashboard',
    category: 'Web App',
    image: 'https://picsum.photos/seed/finance/800/600',
    tags: ['React', 'Dashboard', 'Finance'],
    url: 'https://pureservicesdale.vercel.app/',
  },
  {
    id: 2,
    title: 'Luxe Interiors',
    category: 'E-commerce',
    image: 'https://picsum.photos/seed/interiors/800/600',
    tags: ['Shopify', 'Design', 'Retail'],
    url: 'https://example.com/luxe-interiors',
  },
  {
    id: 3,
    title: 'HealthPlus',
    category: 'Corporate Site',
    image: 'https://picsum.photos/seed/health/800/600',
    tags: ['Next.js', 'Healthcare', 'SEO'],
    url: 'https://example.com/healthplus',
  },
  {
    id: 4,
    title: 'Urban Coffee Co.',
    category: 'Branding & Web',
    image: 'https://picsum.photos/seed/coffee/800/600',
    tags: ['Branding', 'Web Design', 'Local'],
    url: 'https://example.com/urban-coffee',
  },
  {
    id: 5,
    title: 'TechStart SaaS',
    category: 'Landing Page',
    image: 'https://picsum.photos/seed/tech/800/600',
    tags: ['SaaS', 'Conversion', 'Modern'],
    url: 'https://example.com/techstart-saas',
  },
  {
    id: 6,
    title: 'Nomad Travel',
    category: 'Blog & Booking',
    image: 'https://picsum.photos/seed/travel/800/600',
    tags: ['Content', 'Booking System', 'Travel'],
    url: 'https://example.com/nomad-travel',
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