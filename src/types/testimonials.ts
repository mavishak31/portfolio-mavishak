export type Testimonial = {
  title?: string;
  subtitle?: string;
  body: string;
  image: string;
  featured?: boolean;
  wide?: boolean;
};

// Data testimonial yang membentuk layout card besar dan card kecil.
export const testimonials: Testimonial[] = [
  {
    title: '8X',
    subtitle: 'More users converted after redesign',
    body: 'Working with Edwin has been a fantastic experience. His attention to detail and commitment to quality are evident in every project. He consistently delivers results that exceed expectations, making him a valuable asset to any team.',
    image: '/images/testi-1.png',
    featured: true,
  },
  {
    title: '3X',
    subtitle: 'Improved user engagement and sign-ups',
    body: 'Edwin’s expertise in frontend development is remarkable. He brings creativity and innovation to the table, ensuring that every project is not only functional but also visually appealing.',
    image: '/images/testi-2.png',
    wide: true,
  },
  {
    body: 'Edwin’s work ethic and dedication are truly inspiring. He approaches challenges with a positive attitude and consistently finds effective solutions.',
    image: '/images/testi-3.png',
  },
  {
    body: 'Edwin has a unique ability to transform complex ideas into user-friendly designs. His contributions have significantly enhanced our projects.',
    image: '/images/testi-4.png',
  },
];

// Jumlah bintang yang dirender setiap testimoni
export const testimonialStarCount = 5;
