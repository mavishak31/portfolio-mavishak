'use client';

import { Menu } from 'lucide-react';

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { navLinks } from '@/types/navigation';

// Component Navbar mengatur navigasi desktop dan mobile sheet.
export default function Navbar() {
  return (
    <>
      {/* Navbar */}
      <nav className='absolute inset-x-0 top-5 z-50 flex justify-center px-6'>
        <div
          className='
            flex
            w-full
            max-w-[393px]
            items-center
            justify-between
            gap-5
            rounded-full
            bg-[#00000066]
            px-4
            py-2.5
            backdrop-blur
            lg:w-fit
            lg:max-w-none
            lg:px-5
            lg:py-2
          '
        >
          {/* Logo: klik untuk kembali ke section hero paling atas */}
          <a
            href='#home'
            className='text-[20px] font-bold text-white transition-colors hover:text-cyan-400'
          >
            Edwin
          </a>

          {/* Menu Desktop */}
          <ul className='hidden items-center gap-7 text-white text-[16px] lg:flex'>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className=' text-white transition-colors hover:text-cyan-400'
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Burger Button with ShadCN Sheet */}
          <Sheet>
            <SheetTrigger
              className='text-white transition-colors hover:text-cyan-400 lg:hidden'
              aria-label='Open navigation menu'
            >
              <Menu className='h-5 w-5' />
            </SheetTrigger>

            <SheetContent side='right' className='border-white/10'>
              <SheetHeader>
                <SheetTitle>Edwin</SheetTitle>
              </SheetHeader>

              <nav className='mt-10'>
                <ul className='flex flex-col gap-6'>
                  <li>
                    <SheetClose asChild>
                      <a
                        href='#home'
                        className='block text-lg font-medium text-white transition-colors hover:text-cyan-400'
                      >
                        Home
                      </a>
                    </SheetClose>
                  </li>

                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <SheetClose asChild>
                        <a
                          href={link.href}
                          className='block text-lg font-medium text-white transition-colors hover:text-cyan-400'
                        >
                          {link.label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </>
  );
}
