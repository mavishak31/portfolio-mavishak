export type FAQItem = {
  question: string;
  answer: string;
};

// Data FAQ yang ditampilkan sebagai carousel card interaktif.
export const faqItems: FAQItem[] = [
  {
    question: 'Do you work on freelance or remote projects?',
    answer:
      'Yes. I can collaborate remotely with teams or help founders ship focused freelance projects from concept to polished interface.',
  },
  {
    question: 'What technologies do you work with?',
    answer:
      'I mainly work with HTML, CSS, JavaScript, and frameworks like React, Next.js, and Vue. I also have experience using Tailwind CSS, TypeScript, and working with APIs.',
  },
  {
    question: 'Can you convert Figma or Sketch designs into code?',
    answer:
      'Absolutely. I translate design files into responsive, accessible, and maintainable frontend interfaces with close attention to spacing and visual details.',
  },
  {
    question: 'Do you collaborate with backend developers or teams?',
    answer:
      'Yes. I am comfortable integrating APIs, discussing data requirements, and working in a shared workflow with backend engineers and product teams.',
  },
  {
    question: 'Are you available for full-time roles?',
    answer:
      'I am open to the right opportunity, especially roles focused on frontend engineering, design systems, performance, and product quality.',
  },
];
