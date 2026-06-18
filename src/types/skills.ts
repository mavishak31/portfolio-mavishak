import { FaCss3Alt, FaHtml5, FaJs } from 'react-icons/fa6';
import { SiMongodb, SiSequelize, SiTypescript } from 'react-icons/si';
import type { IconType } from 'react-icons';

export type ToolItem = {
  name: string;
  value: string;
  icon: IconType;
  color: string;
};

// Data tools yang ditampilkan pada daftar persentase skill.
export const tools: ToolItem[] = [
  { name: 'HTML', value: '100%', icon: FaHtml5, color: 'text-orange-500' },
  { name: 'CSS', value: '90%', icon: FaCss3Alt, color: 'text-sky-500' },
  { name: 'Javascript', value: '90%', icon: FaJs, color: 'text-yellow-400' },
  {
    name: 'Typescript',
    value: '80%',
    icon: SiTypescript,
    color: 'text-blue-500',
  },
  {
    name: 'Sequelize',
    value: '80%',
    icon: SiSequelize,
    color: 'text-cyan-500',
  },
  { name: 'Mongo DB', value: '75%', icon: SiMongodb, color: 'text-green-500' },
];

// Baris perbandingan untuk tabel "With Me" dan "Other".
export const comparisonRows = [
  'React Expert',
  'Pixel Perfect',
  'TypeScript Proficiency',
  'Clean, Maintainable Code',
  'Performance Optimization',
  'Responsive Website',
  'UI Design Proficiency (Figma)',
];
