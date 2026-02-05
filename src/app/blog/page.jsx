import BlogCardsSection from '@/components/BlogCardsSection'
import FadeUp from '@/components/FadeUp'
import React from 'react'

function page() {
  return (
<>
<FadeUp>
 <section className="bg-[#f3e7d9] py-22">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Side */}
        <div>
          <p className="text-sm uppercase tracking-wide text-gray-600 mb-3">
            Thoughts • Tools • Reflections
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold text-[#604f71] mb-6">
            Insights for Growth & Healing
          </h1>

          <p className="text-[#807094] text-lg leading-relaxed mb-8">
            Here you’ll find gentle guidance, practical mental health insights,
            and research-informed reflections to support your emotional
            well-being and personal growth.
          </p>

          <button className="px-6 py-3 bg-[#dc108e] rounded-full text-black hover:bg-[#f3a44a] transition">
            Explore the Blog
          </button>
        </div>

        {/* Image Side */}
        <div className="relative">
          <img
            src="/images/b1.png"
            alt="Calm workspace"
            className="w-full h-[420px] object-cover rounded-3xl shadow-md"
          />

          {/* Optional floating shape */}
          <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#e7e2db] rounded-full hidden md:block"></div>
        </div>

      </div>
    </section>
</FadeUp>

    <BlogCardsSection></BlogCardsSection>
    </>
  )
}

export default page


