'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { BriefcaseBusiness } from 'lucide-react';

import Container from '@/components/layout/Container';
import { journeyDescription, journeyItems } from '@/types/journey';

// Component Journey menampilkan carousel experience kerja
export default function Journey() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Geser carousel Journey kiri kanan saat tombol diklik
  function scrollJourney(direction: 'prev' | 'next') {
    const container = scrollRef.current;

    if (!container) return;

    const scrollAmount = container.clientWidth * 0.82;

    container.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  }

  return (
    <section className='bg-black py-16 text-white md:py-24'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Section Header */}
          <div>
            <h2 className='text-3xl font-bold md:text-5xl'>
              My Journey in Tech
            </h2>
            <p className='mt-5 max-w-2xl text-sm leading-6 text-white/50'>
              From small gigs to real-world challenges, each experience helped
              me grow as a builder and problem-solver.
            </p>
          </div>

          {/* Carousel Viewport */}
          <div
            ref={scrollRef}
            className='
              mt-12
              snap-x
              snap-mandatory
              overflow-x-auto
              overscroll-x-contain
              pb-6
              [scrollbar-color:white_rgba(255,255,255,0.12)]
              [scrollbar-width:thin]
              [&::-webkit-scrollbar]:h-1.5
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-white
              [&::-webkit-scrollbar-track]:bg-white/10
            '
          >
            <div className='flex w-max gap-5 pr-6'>
              {journeyItems.map((item) => (
                <article
                  key={item.company}
                  className='w-[82vw] shrink-0 snap-start border border-white/15 bg-black p-6 sm:w-[440px] lg:w-[510px]'
                >
                  <div className='flex items-start justify-between gap-6'>
                    <div>
                      <h3 className='text-base font-bold text-white'>
                        {item.role}
                      </h3>
                      <p className='mt-3 text-sm text-white/70'>
                        {item.period}
                      </p>
                    </div>

                    <BriefcaseBusiness className='h-5 w-5 text-white/85' />
                  </div>

                  <p className='mt-8 text-sm leading-7 text-white/50'>
                    {journeyDescription}
                  </p>

                  <div className='mt-8'>
                    <Image
                      src={item.logo}
                      alt={`${item.company} logo`}
                      width={item.logoWidth}
                      height={item.logoHeight}
                      className='h-8 w-auto object-contain'
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className='mt-6 flex items-center gap-3 md:w-[500px]'>
            <button
              type='button'
              onClick={() => scrollJourney('prev')}
              className='border border-white/15 px-8 py-3 text-sm text-white/45 transition-colors hover:border-[#149BB0] hover:text-white'
            >
              Prev
            </button>
            <button
              type='button'
              onClick={() => scrollJourney('next')}
              className='border border-white/15 px-8 py-3 text-sm text-white transition-colors hover:border-[#149BB0] hover:text-[#149BB0]'
            >
              Next
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
