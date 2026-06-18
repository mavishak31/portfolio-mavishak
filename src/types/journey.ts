export type JourneyItem = {
  company: string;
  role: string;
  period: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
};

// Data pengalaman kerja yang ditampilkan di carousel Journey.
export const journeyItems: JourneyItem[] = [
  {
    company: 'airbnb',
    role: 'Frontend Developer',
    period: '2025 - Present',
    logo: '/images/airbnb-logo.png',
    logoWidth: 104,
    logoHeight: 32,
  },
  {
    company: 'dribbble',
    role: 'Frontend Developer',
    period: '2025 - Present',
    logo: '/images/dribbble-logo.png',
    logoWidth: 118,
    logoHeight: 32,
  },
  {
    company: 'zoom',
    role: 'Frontend Developer',
    period: '2025 - Present',
    logo: '/images/zoom-logo.png',
    logoWidth: 110,
    logoHeight: 32,
  },
];

// Deskripsi dipakai bersama oleh setiap card journey.
export const journeyDescription =
  'Built responsive web interfaces using modern frameworks like React.js, ensuring seamless integration with backend systems. Optimized performance, implemented accessible designs, and delivered clean, reusable code to enhance user experience and scalability.';
