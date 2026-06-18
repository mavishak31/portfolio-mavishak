'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id='home'
      className='
        relative
        isolate
        min-h-screen
        overflow-hidden
      '
    >
      {/* Hero base layer color */}
      <div
        className='
          pointer-events-none
          absolute
          inset-0
          -z-30
          bg-[#073f46]
          before:absolute
          before:left-[-36%]
          before:top-[-58%]
          before:h-[1230px]
          before:w-[1845px]
          before:bg-[radial-gradient(circle,rgba(20,155,176,0.8)_0%,rgba(20,155,176,0)_70%)]
          before:opacity-80
          before:hidden
          lg:bg-black
          lg:before:block
          lg:before:left-[-35%]
          lg:before:top-[-50%]
        '
      />

      {/* Hero grid */}
      <Image
        src='/images/grid-pattern.svg'
        alt='hero grid background'
        fill
        priority
        className='
          pointer-events-none
          -z-20
          object-cover
          opacity-35
        '
      />

      {/* Mobile fade */}
      <div
        className='
          pointer-events-none
          absolute
          inset-0
          -z-10
          bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0)_54%,rgba(0,0,0,0.78)_80%,#000_100%)]
          lg:hidden
        '
      />

      {/* Desktop fade black */}
      <div
        className='
          pointer-events-none
          absolute
          inset-0
          -z-10
          hidden
          bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.58)_62%,#000_100%),linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0)_58%,#000_100%)]
          lg:block
        '
      />

      {/* Container */}
      <div
        className='
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          w-full
          max-w-7xl
          flex-col
          items-center
          justify-start
          gap-6
          px-4
          pb-8
          pt-0
          md:gap-10
          md:px-6
          lg:flex-row
          lg:items-start
          lg:justify-between
          lg:gap-20
          lg:px-8
          lg:pb-0
          lg:pt-0
        '
      >
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className='
            order-2
            w-full
            max-w-[393px]
            md:mt-15
            self-start
            md:max-w-2xl
            lg:flex-1
            lg:order-1
            lg:self-auto
            lg:pt-[118px]
          '
        >
          {/* Greeting */}
          <p className='mb-3 text-[16px] text-[#FDFDFD] md:mb-4 md:text-[18px] lg:text-[20px]'>
            Hi, I&apos;m Edwin Anderson
          </p>

          {/* Main Heading frontend */}
          <h1
            className='
              text-[56px]
              font-black
              uppercase
              leading-[0.95]
              text-white
              md:text-6xl
              lg:text-[96px]
              xl:text-[96px]
            '
          >
            FRONT
            <span
              className='
                ml-2
                inline-block
                font-charm
                font-normal
                normal-case
                text-[56px]
                lg:text-[96px]
              '
              style={{ fontFamily: 'var(--font-charm), cursive' }}
            >
              END
            </span>
            <br />
            DEVELOPER
          </h1>

          {/* Description */}
          <p
            className='
              mt-4
              max-w-xl
              text-[14px]
              leading-5
              text-gray-400
              md:mt-6
              md:text-[16px]
              md:leading-6
              lg:text-[18px]
            '
          >
            Passionate about frontend development, I focus on crafting digital
            products that are visually polished, performance-optimized, and
            deliver a consistent experience across all platforms.
          </p>

          {/* Hire Me Button */}
          <motion.a
            href='#contact'
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className='
              mt-5
              flex
              w-full
              items-center
              justify-center
              gap-2
              bg-[#149BB0]
              px-6
              py-2.5
              text-xs
              font-medium
              text-white
              transition-all
              hover:bg-cyan-400
              md:mt-8
              md:w-fit
              md:px-10
              md:py-3
            '
          >
            <Mail size={14} />
            Hire Me
          </motion.a>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className='
            relative
            flex
            order-1
            w-full
            pt-6
            justify-center
            lg:order-2
            lg:flex-1
            lg:justify-end
            lg:pt-0
          '
        >
          {/* Profile hero image */}
          <motion.div
            className='
              relative
              -mt-[25px]
              w-[220px]
              md:w-[254px]
              lg:-mt-[0px]
              lg:w-[260px]
            '
          >
            <Image
              src='/images/profile-hero.png'
              alt='Profile hero card'
              width={341}
              height={671}
              className='
                h-auto
                w-full
              '
              priority
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
