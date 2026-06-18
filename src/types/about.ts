import { Code2, Component, Globe2, Smartphone } from 'lucide-react';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
} from 'react-icons/fa6';
import type { IconType } from 'react-icons';
import type { LucideIcon } from 'lucide-react';

export type ExpertiseItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type SocialLink = {
  label: string;
  icon: IconType;
  href: string;
};

// Data keahlian yang ditampilkan pada About section.
export const expertiseItems: ExpertiseItem[] = [
  {
    title: 'Frontend Development',
    description:
      'I build responsive, accessible, and scalable websites using modern frontend tools and best practices.',
    icon: Code2,
  },
  {
    title: 'Web Performance',
    description:
      'I optimize websites for speed and efficiency to ensure smooth experiences across all devices.',
    icon: Globe2,
  },
  {
    title: 'Component Based UI',
    description:
      'I specialize in crafting reusable UI components that are clean, maintainable, and aligned with design systems.',
    icon: Component,
  },
  {
    title: 'Responsive Design',
    description:
      'I ensure that every layout adapts beautifully to different screen sizes, from mobile to desktop.',
    icon: Smartphone,
  },
];

// Data social media yang bisa dipakai ulang di About dan Contact.
export const socialLinks: SocialLink[] = [
  { label: 'Facebook', icon: FaFacebookF, href: '#' },
  { label: 'Instagram', icon: FaInstagram, href: '#' },
  { label: 'LinkedIn', icon: FaLinkedinIn, href: '#' },
  { label: 'TikTok', icon: FaTiktok, href: '#' },
];
