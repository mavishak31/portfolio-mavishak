'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

import Container from '@/components/layout/Container';
import {
  Testimonial,
  testimonialStarCount,
  testimonials,
} from '@/types/testimonials';

// Rating bintang testimoni
function Stars() {
  return (
    <div className='flex items-center gap-1 text-[#F3B64C]'>
      {Array.from({ length: testimonialStarCount }).map((_, index) => (
        <span key={index} className='text-base leading-none'>
          ★
        </span>
      ))}
    </div>
  );
}

type TestimonialCardProps = {
  testimonial: Testimonial;
};

// Testimoni card
function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article
      className={`
        relative
        flex
        min-h-[260px]
        flex-col
        border
        border-white/10
        bg-black
        p-6
        ${testimonial.featured ? 'md:min-h-[672px]' : ''}
        ${testimonial.wide ? 'md:min-h-[328px]' : 'md:min-h-[328px]'}
      `}
    >
      <div>
        {testimonial.title && (
          <h3 className='text-3xl font-bold text-white'>{testimonial.title}</h3>
        )}

        {testimonial.subtitle && (
          <p className='mt-3 max-w-sm text-base font-bold leading-7 text-white'>
            {testimonial.subtitle}
          </p>
        )}

        <div className='mt-4'>
          <Stars />
        </div>

        <p className='mt-4 text-sm leading-7 text-white/55'>
          {testimonial.body}
        </p>
      </div>

      <div className='mt-auto flex items-end justify-between gap-6 pt-8'>
        <div className='flex flex-col gap-3'>
          <Image
            src={testimonial.image}
            alt='Pablo Stanley profile'
            width={44}
            height={44}
            className='h-11 w-11 rounded-full object-cover'
          />
          <div>
            <p className='text-sm font-bold text-white'>Pablo Stanley</p>
            <p className='mt-1 text-xs text-[#FDFDFD]'>
              Product Manager at Finovate
            </p>
          </div>
        </div>

        <Quote className='h-10 w-10 rotate-180 fill-slate-800 text-slate-800' />
      </div>
    </article>
  );
}

// Component Testimonials
export default function Testimonials() {
  return (
    <section className='bg-black py-16 text-white md:py-24'>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Section Header */}
          <div className='mx-auto max-w-2xl text-center'>
            <h2 className='text-3xl font-bold md:text-5xl'>Trusted Voices</h2>
            <p className='mt-5 text-sm leading-6 text-[#A4A7AE]'>
              Here’s what people say about working with me, across projects,
              teams, and timelines.
            </p>
          </div>

          {/* Desktop/Mobile Testimonial layout */}
          <div className='mt-12 grid gap-4 md:grid-cols-[0.95fr_1.55fr]'>
            <TestimonialCard testimonial={testimonials[0]} />

            <div className='grid gap-4'>
              <TestimonialCard testimonial={testimonials[1]} />

              <div className='grid gap-4 md:grid-cols-2'>
                <TestimonialCard testimonial={testimonials[2]} />
                <TestimonialCard testimonial={testimonials[3]} />
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
