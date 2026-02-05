import Link from "next/link";
import FadeUp from "./FadeUp";

export default function CTASection() {
  return (
          <FadeUp>

    <section className="py-20 mx-2">
      <div className="max-w-4xl mx-auto text-center px-4">
        
        <h2 className="text-3xl font-bold text-[#604f71] mb-4">
          Ready to begin therapy?
        </h2>

        <p className="text-[#807094] mb-8 text-lg">
          Reach out to schedule a consultation or ask questions.
        </p>

        <Link href="/contact" className="btn btn-outline btn-secondary w-50 hover:text-black">
                GET IN TOUCH →
              </Link>

      </div>
    </section>
    </FadeUp>
  );
}
