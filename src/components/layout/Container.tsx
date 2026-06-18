import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return (
    <div className='relative z-10 mx-auto max-w-7xl px-4 md:px-6 lg:px-8'>
      {children}
    </div>
  );
}
