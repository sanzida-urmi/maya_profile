import Link from "next/link";
import FadeUp from "./FadeUp";

export default function Footer() {
  return (
    <FadeUp>
    <footer className="bg-[#604f71] text-[#f7bea9] py-10 px-6 mx-2">
      <div className="max-w-6xl mx-auto grid grid-cols-3 md:grid-cols-3 gap-1 md:gap-6">
        
        {/* Column 1: Address */}
        <div className="text-left ">
          <h3 className="font-bold mb-2 text-lg">Contact</h3>
          <p>Santa Monica, CA</p>
          <p className="wrap-anywhere">Email: example@email.com</p>
          <p>Hours: Monday – Friday, 10am – 6pm</p>
        </div>

        {/* Column 2: Links */}
        <div className="text-center">
          <h3 className="font-bold mb-2 text-lg">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <Link href="/" className="hover:text-[#ef98a7]">Home</Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-[#ef98a7]">Blog</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#ef98a7]">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Legal */}
        <div className="text-right">
          <h3 className="font-bold mb-2 text-lg">Legal</h3>
          <p className="text-sm">Privacy & Cookies Policy</p>
          <p className="text-sm">Terms & Conditions</p>
          <p className="text-sm">Disclaimer</p>
        </div>

      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-sm text-[#ef98a7]">
        © 2026 Dr. Maya Reynolds, All Rights Reserved
      </div>
    </footer>
    </FadeUp>
  );
}
