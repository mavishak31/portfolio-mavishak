'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

import Container from '@/components/layout/Container';
import { expertiseItems, socialLinks } from '@/types/about';

// Headline, media social links, gambar, dan expertise list
export default function About() {
  return (
    <section id='about' className='bg-black py-16 text-white md:py-24'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Section Header */}
          <div className='flex flex-col gap-8 md:flex-row md:items-start md:justify-between'>
            <h2 className='max-w-3xl text-2xl font-bold leading-tight text-white md:text-4xl'>
              I turn ideas and designs into functional, accessible, and
              performant websites{' '}
              <span className='text-[#149BB0]'>
                using modern frontend technologies
              </span>
              .
            </h2>

            <div className='flex flex-col gap-8 md:items-end'>
              <p className='text-sm text-[#A4A7AE]'>About Me</p>

              {/* Medsos Links */}
              <div className='flex items-center gap-3'>
                {socialLinks.map((link) => {
                  const Icon = link.icon;

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      aria-label={link.label}
                      className='flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#149BB0] hover:text-[#149BB0]'
                    >
                      <Icon className='h-4 w-4' />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className='my-10 h-px w-full bg-white/10 md:my-12' />

          {/* Grid */}
          <div className='grid gap-10 lg:grid-cols-[0.92fr_1.38fr] lg:gap-12'>
            {/* About Image */}
            <div className='relative min-h-[300px] overflow-hidden bg-white/5 md:min-h-[430px]'>
              <Image
                src='/images/about-picture.png'
                alt='About us Image'
                fill
                sizes='(min-width: 1024px) 420px, 100vw'
                className='object-cover object-top'
              />
            </div>

            {/* Expertise List */}
            <div className='grid gap-8 sm:grid-cols-2 md:gap-x-12 md:gap-y-10'>
              {expertiseItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article key={item.title} className='space-y-4'>
                    <Icon className='h-7 w-7 text-[#149BB0]' />

                    <div>
                      <h3 className='text-base font-bold text-white'>
                        {item.title}
                      </h3>
                      <p className='mt-3 text-sm leading-6 text-[#A4A7AE]'>
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
