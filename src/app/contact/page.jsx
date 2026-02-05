import React from 'react'

import Footer from '@/components/Footer ';
import Link from 'next/link';
import Image from 'next/image';
import CoveragePage from '../coverage/page';
import FadeUp from '@/components/FadeUp';

export default function Contact() {
  return (
    <>
    <FadeUp>
     <section className="bg-[#d6d1dc] pt-25 pb-20">
      <div className="w-full mx-auto px-6 grid sm:grid-cols-2 gap-10 sm:gap-20 justify-center items-center">

        {/* LEFT CONTENT */}
        <div className='mx-auto'>
          <h1 className="text-5xl font-semibold text-[#2f3b1f] mb-8">
            Let’s Connect
          </h1>

          <p className="italic text-[#2f3b1f] mb-4">
            Starting therapy is courageous.
          </p>

          <p className="text-[#2f3b1f] max-w-md mb-10">
            Get in touch for questions, or to book a free 15-minute consultation.
          </p>

          {/* Images */}
          <div className="relative mt-10">
            <Image
              src="/images/pic12.png" // soft flower / calming image
              alt="Calm therapy space"
              width={260}
              height={360}
              className="rounded-md"
            />

            <Image
              src="/images/pic13.png" // texture / flowers
              alt="Detail"
              width={90}
              height={10}
              className="rounded-full absolute -bottom-6 left-40 border-4 border-[#d6d1dc]"
            />
          </div>
        </div>

        {/* RIGHT NOTE BOX  bg-[#2f3b1f] text-[#f7bea9]*/}
        <div className=" p-8 max-w-md ml-auto mx-auto">
          <p className="leading-relaxed bg-[#604f71] p-3 text-red-100 text-sm">
            <strong>PLEASE NOTE:</strong> Your privacy is important. To protect confidentiality, this website does not collect sensitive information through contact forms.
            <br /><br />
          If you’d like to get in touch, please use the secure booking link or email provided below.

          </p>
        </div>

      </div>
    </section>
    </FadeUp>

 <CoveragePage></CoveragePage>
 
<FadeUp>
    <div className="bg-[#d6d1dc] flex flex-col">

           {/* My Office Section */}
      <section className="py-20 px-6 bg-[#d6d1dc]">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#2f3b1f] mb-10">
          My Office
        </h2>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Left: Address + Hours */}
          <div className="flex flex-col justify-center text-[#2f3b1f] space-y-4">
            <p className="font-semibold text-lg">Address:</p>
            <p>123th Street 45 W, Santa Monica, CA 90401</p>

            <p className="font-semibold text-lg mt-6">Hours:</p>
            <p>Monday – Friday, 10am – 6pm</p>
          </div>

          {/* Right: Office Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <img 
              className="w-full h-48 object-cover rounded-xl"
              src="/images/pic10.jpeg" 
              alt="Office 1"
            />
            <img 
              className="w-full h-48 object-cover rounded-xl"
              src="/images/pic11.jpeg" 
              alt="Office 2"
            />
          
          </div>

        </div>
      </section>
     
    </div>
</FadeUp>    
    </>
  );
}

