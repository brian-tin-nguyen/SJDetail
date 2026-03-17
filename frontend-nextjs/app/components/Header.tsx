"use client";
import BookButton from "./BookButton";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 md:px-12 md:py-6 bg-[#02040F]">
      {/* Logo */}
      <a href="#">
        <img src="/logo.png" alt="Site logo" className="h-[3rem]" />
      </a>

      {/* Navigation */}
      <nav>
        <ul className="hidden gap-8 text-lg md:flex">
          <li>
            <a
              href="#how"
              className="text-[#ffffff] transition hover:text-[#b71c1a]"
            >
              How it works
            </a>
          </li>
          <li>
            <a
              href="#meals"
              className="text-[#ffffff] transition hover:text-[#b71c1a]"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#testimonials"
              className="text-[#ffffff] transition hover:text-[#b71c1a]"
            >
              Testimonials
            </a>
          </li>
          <li>
            <a
              href="#pricing"
              className="text-[#ffffff] transition hover:text-[#b71c1a]"
            >
              Pricing
            </a>
          </li>

          {/* CTA Button */}
          <li>
            <BookButton
              label="Book appointment"
              className="rounded-[9px] bg-[#d2241e] px-6 py-3 text-white shadow-md transition hover:bg-[#b71c1a]"
            />
          </li>
        </ul>
      </nav>
    </header>
  );
}

/*
          <li>
            <BookButton
              label="Book appointment"
              className="rounded-[9px] bg-[#d2241e] px-6 py-3 text-white shadow-md transition hover:bg-[#b71c1a]"
            />
          </li>




          OLD:

          <li>
            <a
              href="#cta"
              className="rounded-[9px] bg-[#d2241e] px-6 py-3 text-white shadow-md transition hover:bg-[#b71c1a]"
            >
              Book Appointment
            </a>
          </li>

*/
