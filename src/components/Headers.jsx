"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FadeUp from "./FadeUp";

export default function Navbar() {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        setShow(false);
      } else {
        setShow(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
    <FadeUp>
    <div
      className={`navbar bg-base-100 fixed top-0 mb-55 z-50 transition-transform duration-300
        ${show ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="flex-1">


        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start w-full  flex">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li> <Link href="/blog">Blog</Link></li>
     
      <li><Link href="/contact">Contact</Link></li>
      </ul>
    </div>
    <Link href="/" className="btn btn-ghost ml-auto lg:ml-0 font-semibold text-3xl">Dr. Maya Reynolds</Link>
  </div>

  <div className="navbar-end hidden lg:flex">
    <ul className="menu menu-horizontal px-1 text-xl">
      <li> <Link href="/blog">Blog</Link></li>
     
      <li><Link href="/contact">Contact</Link></li>
    </ul>
  </div>



</div>


      </div>

    </div>
    </FadeUp>
    </>
  );
}
