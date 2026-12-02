import { useState } from "react";
import { FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";

const links = ["Home", "About", "Services", "Skills", "Portfolio", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <nav className="fixed top-0 left-0 z-50 flex w-full flex-wrap items-center justify-between bg-navy px-4 py-4 text-white md:px-6 md:py-5 xl:px-20 min-[1920px]:px-32 min-[1920px]:py-7 min-[2560px]:px-56 min-[2560px]:py-10">
      <a
        href="#home"
        onClick={() => setActive("Home")}
        className="order-1 text-2xl font-bold lg:text-3xl 2xl:text-4xl min-[1920px]:text-5xl min-[2560px]:text-7xl"
      >
        <span className="text-accent">A</span>bdullah
      </a>

      <ul className="order-3 mt-3 hidden w-full items-center justify-between text-xs font-medium min-[431px]:flex md:order-2 md:mt-0 md:w-auto md:justify-start md:gap-4 md:text-sm lg:gap-6 lg:text-base xl:gap-10 xl:text-lg 2xl:gap-12 2xl:text-xl min-[1920px]:gap-16 min-[1920px]:text-3xl min-[2560px]:gap-24 min-[2560px]:text-5xl">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              onClick={() => setActive(link)}
              className={active === link ? "text-accent" : "hover:text-accent"}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="tel:+923138056055"
        className="order-2 hidden items-center gap-2 text-sm text-accent min-[431px]:flex md:order-3 md:text-xs lg:gap-3 lg:text-base 2xl:text-xl min-[1920px]:gap-4 min-[1920px]:text-3xl min-[2560px]:gap-6 min-[2560px]:text-5xl"
      >
        <FaPhoneAlt /> +92 313 8056055
      </a>

      <button className="order-2 text-2xl min-[431px]:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {open && (
        <div className="absolute left-0 top-full flex w-full flex-col gap-3 bg-navy px-4 py-6 text-lg min-[431px]:hidden">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`rounded border border-transparent px-3 py-1 hover:border-accent hover:text-accent focus-visible:border-accent ${
                active === link ? "text-accent" : ""
            }`}
              onClick={() => {
                setActive(link);
                setOpen(false);
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}