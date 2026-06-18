'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, Mail, X } from 'lucide-react';

import Container from '@/components/layout/Container';
import { comparisonRows, tools } from '@/types/skills';

// Component Skills menampilkan tools, persentase, dan tabel perbandingan skill
export default function Skills() {
  return (
    <section id='skills' className='bg-black text-white'>
      <Container>
        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className='grid gap-12 border-t border-white/10 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20'
        >
          <div className='flex flex-col justify-between gap-10 lg:border-r lg:border-white/70 lg:pr-16'>
            <div>
              <h2 className='max-w-sm text-3xl font-bold leading-tight md:text-5xl'>
                Tools I Use to Build
              </h2>
              <p className='mt-5 max-w-xs text-sm leading-6 text-[#A4A7AE]'>
                From code to design, here&apos;s the tech that helps me turn
                ideas into real products.
              </p>
            </div>

            <motion.a
              href='#contact'
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className='flex w-full items-center justify-center gap-2 bg-[#149BB0] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-cyan-400 md:w-[330px]'
            >
              <Mail className='h-4 w-4' />
              Send Message
            </motion.a>
          </div>

          <div>
            {tools.map((tool) => {
              const Icon = tool.icon;

              return (
                <div
                  key={tool.name}
                  className='flex items-center justify-between border-b border-white/10 py-4 first:pt-0'
                >
                  <div className='flex items-center gap-4'>
                    <Icon className={`h-7 w-7 ${tool.color}`} />
                    <span className='text-sm text-white/85 md:text-base'>
                      {tool.name}
                    </span>
                  </div>

                  <span className='text-sm font-semibold text-white md:text-base'>
                    {tool.value}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className='relative overflow-hidden border-t border-white/10 py-16 md:py-24'
        >
          {/* Grid pattern */}
          <Image
            src='/images/grid-pattern.svg'
            alt=''
            fill
            className='pointer-events-none -z-10 object-cover opacity-20'
          />
          <div className='pointer-events-none absolute bottom-0 left-0 -z-10 h-2/3 w-2/3 bg-[radial-gradient(circle_at_left_bottom,rgba(20,155,176,0.42),transparent_60%)]' />

          <div className='mx-auto max-w-3xl text-center'>
            <h2 className='text-3xl font-bold md:text-5xl'>
              Not Your Typical Frontend Developer
            </h2>
            <p className='mt-5 text-sm leading-6 text-[#A4A7AE]'>
              I care about how it looks, how it works, and how it feels — all at
              once
            </p>
          </div>

          <div className='mt-12 overflow-hidden border border-white/15 bg-black/75'>
            <div className='grid grid-cols-[1.2fr_0.9fr_0.9fr] border-b border-white/10 text-sm font-semibold md:text-base'>
              <div className='px-5 py-4 md:px-10'>Skill</div>
              <div className='bg-[#0d6670] px-5 py-4 md:px-10'>With Me</div>
              <div className='px-5 py-4 md:px-10'>Other</div>
            </div>

            {comparisonRows.map((row) => (
              <div
                key={row}
                className='grid grid-cols-[1.2fr_0.9fr_0.9fr] border-b border-white/10 text-xs last:border-b-0 md:text-sm'
              >
                <div className='px-5 py-4 text-white/85 md:px-10'>{row}</div>
                <div className='flex items-center bg-[#0d6670] px-5 py-4 md:px-10'>
                  <span className='flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0d6670]'>
                    <Check className='h-4 w-4' />
                  </span>
                </div>
                <div className='flex items-center px-5 py-4 md:px-10'>
                  <span className='flex h-6 w-6 items-center justify-center rounded-full bg-[#414651] text-black'>
                    <X className='h-4 w-4' />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
