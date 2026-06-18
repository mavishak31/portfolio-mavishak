export type NavLink = {
  label: string;
  href: string;
};

// Data link utama yang dipakai oleh Navbar desktop dan mobile sheet.
export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];
