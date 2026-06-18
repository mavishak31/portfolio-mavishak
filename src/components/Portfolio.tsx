'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

import Container from '@/components/layout/Container';
import { portfolioItems } from '@/types/portfolio';

// Project list daftar portfolio
export default function Portfolio() {
  return (
    <section id='projects' className='bg-black py-16 text-white md:py-24'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Section Header */}
          <div className='mx-auto max-w-3xl text-center'>
            <h2 className='text-3xl font-bold md:text-5xl'>
              Bridging Design and Development
            </h2>
            <p className='mt-5 text-sm leading-6 text-white/50'>
              These are real projects where I implemented frontend interfaces
              with precision and attention to detail.
            </p>
          </div>

          {/* Portfolio Cards */}
          <div className='mt-12 grid gap-8 md:grid-cols-3'>
            {portfolioItems.map((item) => (
              <article key={item.title}>
                <div className='relative aspect-[1.28] overflow-hidden bg-white/5'>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes='(min-width: 768px) 33vw, 100vw'
                    className='object-cover transition-transform duration-500 hover:scale-105'
                  />
                </div>

                <h3 className='mt-4 text-base font-bold text-white'>
                  {item.title}
                </h3>
                <p className='mt-2 text-sm text-white/50'>{item.year}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
