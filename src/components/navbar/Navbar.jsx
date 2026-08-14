"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { title: "Bosh sahifa", href: "#" },
    { title: "Biz haqimizda", href: "#about" },
    { title: "Kurslar", href: "#courses" },
    { title: "O'qituvchilar", href: "#teachers" },
    { title: "Natijalar", href: "#results" },
    { title: "Aloqa", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black border-3 border-lime-600 shadow-md z-50">
      <div className="max-w-[1450px] mx-auto flex justify-between items-center px-6 py-4">
        <div className="flex justify-center items-center gap-5">
          <Image src="/images/megaschool_logo.png" alt="Mega School" width={60} height={60} />
          <h1 className="text-3xl font-bold text-lime-600"> MegaSchool </h1>
        </div>
      
        <ul className="hidden md:flex font-medium gap-3">
          {links.map((item) => (
            <li key={item.title}>
              <Link href={item.href} className="hover:text-red-600 w-25 font-bold duration-300 text-lime-600 text-2xl mr-4 transition"> {item.title} </Link>
            </li>
          ))}
        </ul>

        <a href="#order">
          <button className="hidden md:block bg-black text-lime-600 font-bold px-5 py-2 rounded-lg hover:bg-lime-600 hover:text-white duration-300"> Ro‘yxatdan o‘tish </button>
        </a>  
        <button className="md:hidden text-3xl" onClick={() => setMenuOpen(!menuOpen)}> ☰ </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <ul className="flex flex-col p-5 gap-4">
            {links.map((item) => (
              <li key={item.title}>
                <a href={item.href} onClick={() => setMenuOpen(false)} className="block hover:text-blue-600"> {item.title} </a>
              </li>
            ))}

            <button className="bg-black font-bold text-lime-600 py-2 rounded-lg"> Ro‘yxatdan o‘tish </button>
          </ul>
        </div>
      )}
    </nav>
  );
}