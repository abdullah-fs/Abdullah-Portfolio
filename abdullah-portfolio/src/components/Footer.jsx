import React, { useEffect, useState } from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaArrowUp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { SiFiverr } from "react-icons/si";

// ---------- DATA ----------
const EMAIL = "abdullah277388@gmail.com";
const WHATSAPP_NUMBER = "923138056055";

// href me wahi section ids rakho jo tumhare navbar me hain
const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

// YOUR_USERNAME ki jagah apne purane footer wale asli links daal do
const socials = [
  { label: "GitHub", href: "https://github.com/abdullah-fs", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/YOUR_USERNAME",
    icon: FaLinkedinIn,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/YOUR_USERNAME",
    icon: FaFacebookF,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/YOUR_USERNAME",
    icon: FaInstagram,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: FaWhatsapp,
  },
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/users/abdullah_fs22/",
    icon: SiFiverr,
  },
];

// ---------- STYLES ----------
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEC544]";

const iconBtn = [
  "flex h-10 w-10 items-center justify-center rounded-full",
  "border border-white/20 text-[#A3A8B2] transition",
  "hover:-translate-y-0.5 hover:border-[#FEC544] hover:text-[#FEC544]",
  focusRing,
].join(" ");

const colTitle = "text-sm font-semibold uppercase tracking-wider text-[#FEC544]";

// ---------- HELPERS ----------
// Pakistan ka time (PKT) nikalta hai
const getPkt = () => {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi",
      hour: "numeric",
      hour12: false,
    }).format(now)
  );

  // 9 AM se 11 PM tak online maana gaya hai (apne hisab se badal lo)
  const online = hour >= 9 && hour < 23;
  return { time, online };
};

// ---------- COMPONENT ----------
const Footer = () => {
  const [pkt, setPkt] = useState(getPkt());

  // har 30 second baad time update
  useEffect(() => {
    const id = setInterval(() => setPkt(getPkt()), 30000);
    return () => clearInterval(id);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-white/10 bg-[#0A101E] px-[6vw] pb-8 pt-14 text-white min-[438px]:px-6 xl:px-20 min-[1920px]:px-32 min-[2560px]:px-56">
      <div className="mx-auto max-w-[1100px]">
        {/* CTA BAND */}
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#111827] px-6 py-8 text-center min-[773px]:flex-row min-[773px]:text-left">
          <div>
            <h3 className="text-xl font-bold text-white min-[438px]:text-2xl">
              Have a project in mind?{" "}
              <span className="text-[#FEC544]">Let&apos;s work together.</span>
            </h3>
            <p className="mt-2 text-sm text-[#A3A8B2]">
              I build fast, clean and responsive web apps with React and the
              MERN stack.
            </p>
          </div>

          <div className="flex flex-col gap-3 min-[438px]:flex-row">
            <a
              href={`mailto:${EMAIL}`}
              className={`flex items-center justify-center gap-2 rounded-full bg-[#FEC544] px-6 py-3 text-sm font-semibold text-[#0A101E] transition hover:scale-[1.03] ${focusRing}`}
            >
              <FaEnvelope />
              Email me
            </a>
            <a
              href="https://www.fiverr.com/users/abdullah_fs22/"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 rounded-full border border-[#FEC544] px-6 py-3 text-sm font-semibold text-[#FEC544] transition hover:bg-[#FEC544] hover:text-[#0A101E] ${focusRing}`}
            >
              <SiFiverr className="text-lg" />
              Hire on Fiverr
            </a>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="mt-12 grid grid-cols-1 gap-10 text-center min-[773px]:grid-cols-3 min-[773px]:text-left">
          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold text-[#FEC544]">
              Abdullah Mahmood
            </h2>
            <p className="mt-2 text-sm text-[#A3A8B2]">
              Front-End Developer | React Developer
            </p>

            {/* LIVE TIME */}
            <div className="mt-5 inline-flex flex-col gap-1.5 rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-left">
              <p className="flex items-center gap-2 text-xs text-[#A3A8B2]">
                <FaMapMarkerAlt className="text-[#FEC544]" />
                Khall, Lower Dir, Pakistan
              </p>
              <p className="text-lg font-semibold text-white">
                {pkt.time} <span className="text-xs font-normal text-[#A3A8B2]">PKT</span>
              </p>
              <p className="flex items-center gap-2 text-xs text-white">
                <span className="relative flex h-2 w-2">
                  {pkt.online && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
                  )}
                  <span
                    className={`relative inline-flex h-2 w-2 rounded-full ${
                      pkt.online ? "bg-green-400" : "bg-gray-500"
                    }`}
                  />
                </span>
                {pkt.online ? "Online now" : "Probably away"}
              </p>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className={colTitle}>Quick links</h4>
            <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3 min-[773px]:flex-col min-[773px]:gap-y-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className={`text-sm text-white/90 transition hover:text-[#FEC544] ${focusRing}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIALS */}
          <div>
            <h4 className={colTitle}>Let&apos;s connect</h4>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5 min-[773px]:justify-start">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={iconBtn}
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center min-[773px]:flex-row min-[773px]:text-left">
          <p className="text-xs text-[#6B7280] min-[438px]:text-sm">
            © {new Date().getFullYear()} Abdullah Mahmood. All rights reserved.
          </p>

          <p className="text-xs text-[#6B7280] min-[438px]:text-sm">
            Built with React &amp; Tailwind CSS
          </p>

          <button
            type="button"
            onClick={scrollTop}
            aria-label="Back to top"
            className={`flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#A3A8B2] transition hover:border-[#FEC544] hover:text-[#FEC544] min-[438px]:text-sm ${focusRing}`}
          >
            Back to top
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;