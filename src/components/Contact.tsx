'use client';

import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Mail } from 'lucide-react';

import Container from '@/components/layout/Container';
import { socialLinks } from '@/types/about';
import {
  ContactFormValues,
  ContactStatus,
  glassPanels,
  initialContactFormValues,
  updateContactFormValue,
  validateContactForm,
} from '@/types/contact';

// Component Contact : form, validasi, modal feedback, dan footer info
export default function Contact() {
  const [modalStatus, setModalStatus] = useState<ContactStatus | null>(null);
  const [formValues, setFormValues] = useState<ContactFormValues>(
    initialContactFormValues
  );

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    setFormValues((currentValue) =>
      updateContactFormValue(currentValue, name, value)
    );
  }

  // Validasi form dan menampilkan modal success atau failed
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isValid = validateContactForm(formValues);

    setModalStatus(isValid ? 'success' : 'failed');

    if (isValid) {
      setFormValues(initialContactFormValues);
    }
  }

  const isSuccess = modalStatus === 'success';

  // jika sukses, modal menutup dan kirim balik ke home
  function handleModalAction() {
    setModalStatus(null);

    if (isSuccess) {
      window.location.hash = 'home';
    }
  }

  return (
    <section
      id='contact'
      className='relative isolate overflow-hidden bg-black py-16 text-white md:py-24'
    >
      {/* Cyan base glow */}
      <div className='pointer-events-none absolute inset-x-0 bottom-0 -z-30 h-[74%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(20,155,176,0.08)_30%,rgba(20,155,176,0.42)_68%,rgba(20,155,176,0.72)_100%)]' />
      <div className='pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,0.96)_30%,rgba(0,0,0,0.55)_100%)]' />

      {/* Glassboard: equal vertical panels as the Contact section background */}
      <div className='pointer-events-none absolute inset-x-0 bottom-0 -z-10 grid h-[50%] grid-cols-9 overflow-hidden px-3 md:grid-cols-[repeat(18,minmax(0,1fr))] md:px-6 lg:px-10'>
        {glassPanels.map((panel) => (
          <div
            key={panel.id}
            className='h-full border-x border-white/10 bg-white/[0.025] shadow-[inset_12px_0_28px_rgba(255,255,255,0.03),inset_-12px_0_28px_rgba(0,0,0,0.3)] backdrop-blur-[1px]'
          />
        ))}
      </div>

      <Container>
        <div className='grid items-start gap-10 lg:grid-cols-[0.95fr_1fr] lg:gap-10'>
          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className='border border-white/15 bg-black p-6 md:p-7 lg:ml-8 lg:max-w-[520px]'
          >
            <h2 className='text-3xl font-bold leading-tight md:text-[42px]'>
              Let&apos;s <span className='text-[#149BB0]'>Build Something</span>
              <br />
              Great
            </h2>

            <p className='mt-4 max-w-lg text-sm leading-6 text-white/55'>
              Got an idea, a project, or just want to connect? I&apos;m always
              open to new conversations.
            </p>

            <div className='mt-7 space-y-5'>
              <label className='block'>
                <span className='text-xs text-white'>Name</span>
                <input
                  type='text'
                  name='name'
                  value={formValues.name}
                  onChange={handleChange}
                  placeholder='Enter your name'
                  className='mt-3 h-11 w-full border border-white/15 bg-black px-4 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#149BB0]'
                />
              </label>

              <label className='block'>
                <span className='text-xs text-white'>Email</span>
                <input
                  type='email'
                  name='email'
                  value={formValues.email}
                  onChange={handleChange}
                  placeholder='Enter your email'
                  className='mt-3 h-11 w-full border border-white/15 bg-black px-4 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#149BB0]'
                />
              </label>

              <label className='block'>
                <span className='text-xs text-white'>Message</span>
                <textarea
                  name='message'
                  value={formValues.message}
                  onChange={handleChange}
                  placeholder='Enter your message'
                  rows={5}
                  className='mt-3 w-full resize-none border border-white/15 bg-black px-4 py-4 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#149BB0]'
                />
              </label>

              <button
                type='submit'
                className='flex h-12 w-full items-center justify-center gap-2 bg-white text-sm font-bold text-black transition-colors hover:bg-[#149BB0] hover:text-white'
              >
                <Mail className='h-4 w-4 fill-black' />
                Send Message
              </button>
            </div>
          </form>

          {/* Footer Info */}
          <div className='flex min-h-[590px] flex-col justify-between gap-12 lg:py-2'>
            <div className='space-y-7'>
              <div className='border-b border-white/15 pb-6'>
                <h3 className='text-lg font-bold text-white'>Address</h3>
                <p className='mt-4 text-sm text-white/55'>Jakarta, Indonesia</p>
              </div>

              <div className='border-b border-white/15 pb-6'>
                <h3 className='text-lg font-bold text-white'>Contact</h3>
                <p className='mt-4 text-sm text-white/55'>(+62) 1234567890</p>
              </div>

              <div>
                <h3 className='text-lg font-bold text-white'>Social Media</h3>
                <div className='mt-5 flex items-center gap-4'>
                  {socialLinks.map((link) => {
                    const Icon = link.icon;

                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        aria-label={link.label}
                        className='flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-[#149BB0] hover:text-[#149BB0]'
                      >
                        <Icon className='h-4 w-4' />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <h2 className='text-4xl font-black uppercase leading-none md:text-6xl lg:text-[52px] '>
              Get in Touch
            </h2>
          </div>
        </div>
      </Container>

      {/* Send Message Feedback Modal */}
      {modalStatus && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm'>
          <div className='w-full max-w-md border border-white/10 bg-black text-center shadow-2xl'>
            <div
              className={`
                relative
                flex
                h-40
                items-center
                justify-center
                overflow-hidden
                ${
                  isSuccess
                    ? 'bg-[radial-gradient(circle_at_center,rgba(20,155,176,0.5),rgba(20,155,176,0.12)_42%,transparent_72%)]'
                    : 'bg-[radial-gradient(circle_at_center,rgba(255,40,96,0.48),rgba(255,40,96,0.12)_42%,transparent_72%)]'
                }
              `}
            >
              <div className='absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)]' />
              <div
                className={`
                  flex
                  h-20
                  w-20
                  items-center
                  justify-center
                  rounded-full
                  text-5xl
                  font-light
                  text-white
                  ${isSuccess ? 'bg-[#149BB0]' : 'bg-[#ff2d5f]'}
                `}
              >
                {isSuccess ? '✓' : '×'}
              </div>
            </div>

            <div className='px-8 pb-8 pt-6'>
              <h3 className='text-lg font-bold text-white'>
                {isSuccess ? 'Thanks for Reaching Out!' : 'Message Not Sent'}
              </h3>
              <p className='mt-3 text-sm leading-6 text-white/60'>
                {isSuccess
                  ? 'I’ve received your message and will get back to you shortly.'
                  : 'Something broke along the way. Let’s try resending it.'}
              </p>

              <button
                type='button'
                onClick={handleModalAction}
                className={`
                  mt-6
                  h-11
                  w-full
                  rounded-full
                  text-sm
                  font-bold
                  text-white
                  bg-[#149BB0]
                  transition-opacity
                  hover:opacity-85
                `}
              >
                {isSuccess ? 'Back to Home' : 'Try Again'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
