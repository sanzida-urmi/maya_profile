import ProfessionalBackground from "@/components/ProfessionalBackground";
import Image from "next/image";
import Link from "next/link";
import Urmi from "@/components/Urmi";
import CoveragePage from "./coverage/page";
import FadeUp from "@/components/FadeUp";


export default function Home() {
  return (
    <FadeUp>
    <div className="mt-10">

<FadeUp>
      <div className="flex flex-col lg:flex-row bg-[#f7bea9]/20 mx-2">

        <div className="w-full lg:w-1/2 ">
            <img className="w-full h-full" src="/images/pic2.jpg" alt="Logo" />
        </div>

        <div className="w-full lg:w-1/2 py-10 lg:py-0 relative">

          <div className="flex flex-col h-full justify-center items-center relative ">
              <p className="font-bold text-center text-3xl text-[#604f71]">
                Anxiety & Trauma Therapy
              </p>
              <p className="font-bold text-center mb-6 text-3xl text-[#604f71]">
                {" "}
                for Adults in Santa Monica, CA
              </p>
              <p className="text-center text-[#807094] w-10/12 mx-auto">
                Support for anxiety, burnout, and past experiences in a calm,
                grounded space—both in-person and online.
              </p>
          </div>

 <div className="flex w-full mx-auto  justify-center items-center  absolute bottom-0">
             <Link href="/contact" className="inline-block px-6 py-3  text-black font-semibold hover:border-none  hover:bg-[#f77b95] transition-colors btn btn-outline btn-secondary w-full rounded-none border-t-1 border-black border-b-0 border-x-0">
                CONNECT WITH ME →
              </Link>
            </div>

        </div>

      </div>
      </FadeUp>

<FadeUp>
      <div className="flex flex-col lg:flex-row mt-10 mx-2">

        <div className=" w-full lg:w-1/2 ">

          <div className=" flex flex-col h-full justify-center items-center">
            <p className="font-bold  text-center text-3xl text-[#604f71]">
              You don’t have to keep
            </p>
            <p className="font-bold text-center text-3xl text-[#604f71]">
              {" "}
              holding it all together alone
            </p>
            <p className="text-center text-[#807094] mt-10 w-10/12 mx-auto">
              Anxiety that won’t quiet down. Constant overthinking. Burnout that
              leaves you feeling “functional,” but deeply exhausted. <br />
              If any of this feels familiar, you’re not alone—and support is
              available.
            </p>
            <div className="flex w-full mx-auto mt-10 justify-center items-center">
              <Link href="/contact" className="btn btn-outline btn-secondary w-50 hover:text-black">
                GET IN TOUCH →
              </Link>
            </div>
          </div>

        </div>

         <div className=" w-full lg:w-1/2 mt-10 lg:mt-0">
            <img className="w-full max-h-164 rounded-t-full" src="/images/pic4.png" alt="Logo" />
        </div>

      </div>
      </FadeUp>

<FadeUp>
<div className="my-10 mx-2">
  <p className="font-bold text-center text-3xl text-[#604f71]">My Specialties</p>
  <p className="font-bold text-center text-3xl text-[#807094]">Focused support for what you’re going through right now.</p>

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10 mx-2">
    
   <div className="bg-red-100 border border-[rgba(232,190,107,0.2)] 
            rounded-2xl p-6 h-120
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-lg">

  <div >
    <h3 className="font-semibold mb-6 text-[#604f71] text-3xl">
    Anxiety & Panic
  </h3>

  <p className="text-sm text-gray-700 my-3">
    Support for constant worry, racing thoughts, and panic symptoms.
  </p>

  <p className="text-sm text-gray-500 mb-6 leading-relaxed">
    Therapy focused on helping your nervous system feel calmer, steadier,
    and more in control over time.
  </p>
  </div>
   <div className="flex justify-center ">
         <img
              className="w-60 h-60  rounded-full "
              src="/images/pic5.png"
              alt="Logo"
            />
      </div>

      
</div>

   <div className="bg-red-100 border border-[rgba(128,112,148,0.2)] 
            rounded-2xl p-6 h-120
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-lg">

  <div >
    <h3 className="font-semibold mb-6 text-[#604f71] text-3xl">
     Trauma Therapy
  </h3>

  <p className="text-sm text-gray-700 my-3">
  Support for healing from past experiences that still affect you today.
  </p>

  <p className="text-sm text-gray-500 mb-6 leading-relaxed">
    Sessions are paced carefully, with a focus on safety, grounding,
  and long-term emotional regulation.
  </p>
  </div>
   <div className="flex justify-center ">
         <img
              className="w-60 h-60  rounded-full "
              src="/images/pic6.png"
              alt="Logo"
            />
      </div>

      
</div>
   <div className="bg-red-100 border border-[rgba(128,112,148,0.2)] 
            rounded-2xl p-6 h-120
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-lg">

  <div >
    <h3 className="font-semibold mb-6 text-[#604f71] text-3xl">
    Burnout 
  </h3>

  <p className="text-sm text-gray-700 my-3">
  For high-achievers feeling exhausted, disconnected, or under constant pressure.
  </p>

  <p className="text-sm text-gray-500 mb-6 leading-relaxed">
    Therapy helps you slow down, set healthier boundaries,
  and reconnect with yourself.
  </p>
  </div>
   <div className="flex justify-center ">
         <img
              className="w-60 h-60  rounded-full "
              src="/images/pic7.png"
              alt="Logo"
            />
      </div>

      
</div>
 
    </div>
</div>
</FadeUp>

<FadeUp>
 <div className="flex flex-col lg:flex-row mt-10 mx-2">

        <div className="w-full lg:w-1/2">

          <div className=" flex flex-col h-full justify-center items-center">
            <p className="font-bold  text-center text-3xl text-[#604f71]">
               Hi, I’m Dr. Maya Reynolds
            </p>
            <p className="font-bold text-center text-3xl text-[#604f71]">
              {" "}
              Licensed Clinical Psychologist<br />
      Santa Monica, CA
            </p>
            <p className="text-center text-[#807094] mt-10 w-10/12 mx-auto">
              I offer therapy for adults who feel overwhelmed by anxiety, burnout, or the lingering effects of past experiences.
      My approach is warm, collaborative, and grounded—combining structure with space to slow down and reflect.
    
            </p>
            <div className="flex flex-col gap-10 w-full mx-auto mt-10 justify-center items-center">
               <ul className="list-disc list-inside text-[#807094] space-y-2 mb-6 
                mx-auto w-fit text-left">
      <li>Constant worry or racing thoughts</li>
      <li>Difficulty relaxing or sleeping</li>
      <li>Feeling emotionally on edge</li>
      <li>Burnout from work or high pressure</li>
      <li>Trouble feeling safe or grounded</li>
    </ul>
              <Link href="/contact" className="btn mb-10 lg:mb-0 btn-outline btn-secondary w-50 hover:text-black">
                Let’s Chat →
              </Link>
            </div>
          </div>

        </div>

         <div className=" w-full lg:w-1/2 ">
            <img className="w-full max-h-140" src="/images/pic9.png" alt="Logo" />
        </div>

      </div>
      </FadeUp>

      <ProfessionalBackground/>
      
      </div>
      </FadeUp>
  );
}
