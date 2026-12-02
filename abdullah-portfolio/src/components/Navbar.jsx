import { useState } from "react";
import { FaPhoneAlt, FaBars, FaTimes } from "react-icons/fa";

// ---------- DATA (yahan se naam, link aur number badlo) ----------
const links = ["Home", "About", "Services", "Skills", "Portfolio", "Contact"];
const phoneNumber = "+92 313 8056055";
const phoneLink = "tel:+923138056055";

// ---------- STYLES (har cheez ka design alag alag) ----------

// Poora navbar
const navStyle = [
  "fixed top-0 left-0 z-50 flex w-full flex-wrap items-center justify-between",
  "bg-navy text-white",
  "px-4 py-4",                                    // phone
  "md:px-6 md:py-5",                              // iPad
  "xl:px-20",                                     // laptop
  "min-[1920px]:px-32 min-[1920px]:py-7",         // Full HD
  "min-[2560px]:px-56 min-[2560px]:py-10",        // 2K, 4K
].join(" ");

// Logo
const logoStyle = [
  "order-1 font-bold",
  "text-2xl",
  "lg:text-3xl",
  "2xl:text-4xl",
  "min-[1920px]:text-5xl",
  "min-[2560px]:text-7xl",
].join(" ");

// Desktop menu (links ki list)
const menuStyle = [
  "order-3 mt-3 hidden w-full items-center justify-between font-medium",
  "min-[431px]:flex",                             // 431px se dikhna shuru
  "text-xs",
  "md:order-2 md:mt-0 md:w-auto md:justify-start md:gap-4 md:text-sm",
  "lg:gap-6 lg:text-base",
  "xl:gap-10 xl:text-lg",
  "2xl:gap-12 2xl:text-xl",
  "min-[1920px]:gap-16 min-[1920px]:text-3xl",
  "min-[2560px]:gap-24 min-[2560px]:text-5xl",
].join(" ");

// Phone number
const phoneStyle = [
  "order-2 hidden items-center gap-2 text-accent",
  "min-[431px]:flex",
  "text-sm",
  "md:order-3 md:text-xs",
  "lg:gap-3 lg:text-base",
  "2xl:text-xl",
  "min-[1920px]:gap-4 min-[1920px]:text-3xl",
  "min-[2560px]:gap-6 min-[2560px]:text-5xl",
].join(" ");

// Hamburger button
const burgerStyle = "order-2 text-2xl min-[431px]:hidden";

// Hamburger ka khula hua menu
const mobileMenuStyle = [
  "absolute left-0 top-full flex w-full flex-col gap-3",
  "bg-navy px-4 py-6 text-lg",
  "min-[431px]:hidden",
].join(" ");

// Hamburger ke andar ek link (border sirf mouse upar aane par)
const mobileLinkStyle = [
  "rounded border border-transparent px-3 py-1",
  "hover:border-accent hover:text-accent",
  "focus-visible:border-accent",
].join(" ");

// Active (click kiye hue) link ka rang
const activeColor = "text-accent";
const normalHover = "hover:text-accent";

// ---------- COMPONENT ----------
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  return (
    <nav className={navStyle}>
      {/* Logo */}
      <a href="#home" onClick={() => setActive("Home")} className={logoStyle}>
        <span className="text-accent">A</span>bdullah
      </a>

      {/* Desktop menu */}
      <ul className={menuStyle}>
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              onClick={() => setActive(link)}
              className={active === link ? activeColor : normalHover}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* Phone number */}
      <a href={phoneLink} className={phoneStyle}>
        <FaPhoneAlt /> {phoneNumber}
      </a>

      {/* Hamburger button */}
      <button className={burgerStyle} onClick={() => setOpen(!open)} aria-label="Menu">
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {/* Hamburger menu */}
      {open && (
        <div className={mobileMenuStyle}>
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`${mobileLinkStyle} ${active === link ? activeColor : ""}`}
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