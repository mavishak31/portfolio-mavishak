import Image from 'next/image';

import { createRepeatedRunningItems, runningItems } from '@/types/running-text';

// Component RunningText menampilkan marquee teks yang berjalan horizontal.
export default function RunningText() {
  const repeatedItems = createRepeatedRunningItems(runningItems);

  return (
    <section className='overflow-hidden bg-[#149BB0] py-3 md:py-6'>
      {/* Track dibuat lebar max-content agar isi bisa berjalan tanpa turun baris */}
      <div className='flex w-max animate-running-text items-center gap-4 whitespace-nowrap will-change-transform'>
        {repeatedItems.map((item, index) => (
          <div key={`${item}-${index}`} className='flex items-center gap-4'>
            {/* Text skill/service yang tampil di running bar */}
            <span className='text-sm font-bold text-white md:text-2xl'>
              {item}
            </span>

            {/* Separator dari asset Figma */}
            <Image
              src='/images/sun-vector.png'
              alt=''
              width={32}
              height={32}
              className='h-6 w-6 shrink-0 md:h-8 md:w-8'
            />
          </div>
        ))}
      </div>
    </section>
  );
}
