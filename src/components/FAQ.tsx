'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MessageSquareText } from 'lucide-react';

import Container from '@/components/layout/Container';
import { faqItems } from '@/types/faq';

// Component FAQ carousel
export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  // FAQ carousel tombol Prev/Next
  function scrollFAQ(direction: 'prev' | 'next') {
    const container = scrollRef.current;

    if (!container) return;

    const scrollAmount = container.clientWidth * 0.55;

    container.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  }

  return (
    <section id='faq' className='bg-black py-16 text-white md:py-20'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Header + Controls */}
          <div className='flex flex-col gap-7 md:flex-row md:items-start md:justify-between'>
            <div>
              <h2 className='text-3xl font-bold md:text-[42px]'>
                Still Got Questions?
              </h2>
              <p className='mt-4 max-w-xl text-sm leading-6 text-white/50'>
                I’ve listed answers to questions I often get as a frontend
                developer.
              </p>
            </div>

            <div className='flex items-center gap-3 md:pt-2'>
              <button
                type='button'
                onClick={() => scrollFAQ('prev')}
                className='border border-white/15 px-9 py-3 text-sm text-white/40 transition-colors hover:border-[#149BB0] hover:text-white'
              >
                Prev
              </button>
              <button
                type='button'
                onClick={() => scrollFAQ('next')}
                className='border border-white/15 px-9 py-3 text-sm text-white transition-colors hover:border-[#149BB0] hover:text-[#149BB0]'
              >
                Next
              </button>
            </div>
          </div>

          {/* FAQ Carousel */}
          <div
            ref={scrollRef}
            className='
              mt-10
              snap-x
              snap-mandatory
              overflow-x-auto
              overscroll-x-contain
              pb-4
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            '
          >
            <div className='flex w-max items-stretch gap-5 pr-6'>
              {faqItems.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={item.question}
                    type='button'
                    onClick={() => setActiveIndex(index)}
                    className={`
                      flex
                      min-h-[330px]
                      w-[82vw]
                      shrink-0
                      snap-start
                      flex-col
                      border
                      p-5
                      text-left
                      transition-all
                      duration-300
                      ease-out
                      sm:w-[300px]
                      md:h-[280px]
                      md:min-h-0
                      md:p-5
                      ${
                        isActive
                          ? 'border-[#149BB0] bg-[#0d6670] md:w-[360px] lg:w-[380px]'
                          : 'border-white/15 bg-black hover:border-[#149BB0]/70 md:w-[240px] lg:w-[245px]'
                      }
                    `}
                  >
                    <div className='flex items-start justify-between gap-5'>
                      {isActive ? (
                        <Image
                          src='/images/faq-profile.png'
                          alt='FAQ profile'
                          width={64}
                          height={64}
                          className='h-14 w-14 rounded-full object-cover md:h-12 md:w-12'
                        />
                      ) : (
                        <MessageSquareText className='h-6 w-6 text-white md:h-5 md:w-5' />
                      )}

                      {isActive && (
                        <MessageSquareText className='h-7 w-7 text-white md:h-6 md:w-6' />
                      )}
                    </div>

                    <div className='mt-auto'>
                      <h3
                        className={`
                          font-bold
                          leading-tight
                          text-white
                          ${isActive ? 'text-xl md:text-[22px]' : 'text-xl md:text-[21px]'}
                        `}
                      >
                        {item.question}
                      </h3>

                      {isActive && (
                        <p className='mt-4 text-sm leading-7 text-white md:text-xs md:leading-6'>
                          {item.answer}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
