import Urmi from "@/components/Urmi";
import Link from "next/link";
import FadeUp from "./FadeUp";

export default function ProfessionalBackground() {
  return (
    <>
    <FadeUp>
    <section className="py-10 px-4 mx-2">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-3xl font-bold text-center text-[#604f71]  mb-10">
          Professional Background
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Education */}
          <div className="bg-[#f7bea9]/20 border border-[#807094]/20 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-[#604f71] mb-4">
              Education
            </h3>
            <p className="text-[#807094] font-medium">
              PsyD – Clinical Psychology
            </p>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              Doctoral training focused on evidence-based assessment and psychotherapy.
            </p>
          </div>

          {/* Licensure */}
          <div className="bg-[#f7bea9]/20 border border-[#807094]/20 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-[#604f71] mb-4">
              Licensure
            </h3>
            <p className="text-[#807094] font-medium">
              Licensed Clinical Psychologist – California
            </p>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              Practicing in accordance with California state licensing requirements.
            </p>
          </div>

          {/* Therapeutic Approaches */}
          <div className=" bg-[#f7bea9]/20 border border-[#807094]/20 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-[#604f71] mb-4">
              Therapeutic Approaches
            </h3>
            <ul className="list-disc list-inside text-[#807094] space-y-2">
              <li>Cognitive Behavioral Therapy (CBT)</li>
              <li>EMDR</li>
              <li>Mindfulness-based therapy</li>
            </ul>
          </div>

        </div>
      </div>
    </section>

   
<FadeUp>
    <div className="flex flex-col lg:flex-row mx-2 bg-red-100 ">

        <div className="w-full lg:w-1/2 ">
            <img className="w-full h-full" src="/images/pic8.png" alt="Logo" />
        </div>

        <div className="w-full lg:w-1/2 relative">

          <div className="flex flex-col h-full justify-center items-center relative ">
              <div className="w-10/12 mx-auto my-10">
    <h2 className="text-3xl text-center font-bold text-[#604f71] ">
      If you’re experiencing any 
    </h2>
    <h2 className="text-3xl  text-center font-bold text-[#604f71] mb-6">
       of the following, therapy can help:
    </h2>
    <ul className="list-disc list-inside text-[#807094] space-y-2 mb-6 
                mx-auto w-fit text-left">
      <li>Constant worry or racing thoughts</li>
      <li>Difficulty relaxing or sleeping</li>
      <li>Feeling emotionally on edge</li>
      <li>Burnout from work or high pressure</li>
      <li>Trouble feeling safe or grounded</li>
    </ul>
</div>
          </div>

 <div className="flex w-full mx-auto justify-center items-center  absolute bottom-0">
              <Link href="/contact" className="inline-block px-6 py-3  text-black font-semibold hover:border-none  hover:bg-[#f77b95] transition-colors btn btn-outline btn-secondary w-full rounded-none border-t-1 border-black border-b-0 border-x-0">
                CONNECT WITH ME →
              </Link>
            </div>

        </div>

      </div>
</FadeUp>

<FadeUp>
    <section className="py-10 px-4 mx-2">
      <div className="w-full mx-auto flex flex-col lg:flex-row gap-12 items-center">
        
        {/* Text Content */}
        <div className="lg:w-1/2 w-11/12">
          <h2 className="text-3xl text-center font-bold text-[#604f71] mb-6">
            A Calm Space for Healing
          </h2>

          <p className="text-[#807094] text-center leading-relaxed mb-4 lg:w-10/12 w-full mx-auto">
            My Santa Monica office is a quiet, private space designed to help you
            feel grounded and at ease. Natural light, comfortable seating, and a
            calm, uncluttered environment support focus, safety, and emotional
            regulation during sessions.
          </p>

          <p className="text-[#807094] text-center leading-relaxed mb-4 lg:w-10/12 w-full mx-auto">
            In-person therapy is available at this location, along with secure
            telehealth sessions for clients across California.
          </p>

          <p className="font-medium text-center text-[#604f71]">
            📍 Santa Monica, CA
          </p>
        </div>

        {/* Image Grid */}
        <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          <img
            src="/images/pic10.jpeg"
            alt="Therapy office interior"
            className="rounded-2xl object-cover"
          />
          <img
            src="/images/pic11.jpeg"
            alt="Calm therapy room"
            className="rounded-2xl object-cover"
          />
         
        </div>

      </div>
    </section>
    </FadeUp>    

     <Urmi/>
     </FadeUp>
    </>
  );
}
100