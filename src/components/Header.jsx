"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "projects", href: "/" },
    { name: "About me", href: "/" },
    { name: "footer", href: "/" },
  ];

  return (
    <header className="w-full flex justify-center py-4">
      <div
        className="
          w-[95%] 
          md:w-[90%]
          bg-[#0d0d0d]
          rounded-2xl
          px-8 py-4
          flex items-center justify-between
          shadow-[0_0_20px_rgba(0,0,0,0.6)]
        "
      >
        {/* Logo
        <div className="text-orange-500 font-bold text-xl tracking-wide">
          LOGO
        </div> */}

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`
                text-gray-300 text-[15px] transition-all
                hover:text-orange-400
                ${pathname === link.href ? "text-orange-400 font-medium" : ""}
              `}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right CTA Button */}
        <Link
          href="/hire"
          className="
            bg-orange-500 
            text-black 
            font-semibold 
            text-sm 
            py-2 px-4 
            rounded-md 
            hover:bg-orange-400
            transition-all
            shadow-lg
          "
        >
          Hire Me
        </Link>
      </div>
    </header>
  );
}
