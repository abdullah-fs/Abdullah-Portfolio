import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaServer,
  FaDatabase,
  FaLaptopCode,
  FaProjectDiagram,
} from "react-icons/fa";
import { SiFiverr } from "react-icons/si";

// ---------- DATA ----------
const FIVERR_LINK = "https://www.fiverr.com/your-username"; // <-- apna link likhein

const services = [
  {
    title: "Frontend Development",
    icon: <FaReact />,
    text: "Fast, responsive and pixel-perfect user interfaces built with React and Tailwind CSS.",
  },
  {
    title: "Backend Development",
    icon: <FaNodeJs />,
    text: "Secure and scalable server-side applications built with Node.js and Express.",
  },
  {
    title: "REST API Development",
    icon: <FaServer />,
    text: "Clean, well-structured APIs that connect smoothly with your frontend and third-party services.",
  },
  {
    title: "Database Design",
    icon: <FaDatabase />,
    text: "MongoDB schemas, Mongoose models and fast, optimized queries for your data.",
  },
  {
    title: "Full-Stack Web Apps",
    icon: <FaLaptopCode />,
    text: "Complete MERN applications, from the first idea to a live and working product.",
  },
  {
    title: "System Design & Architecture",
    icon: <FaProjectDiagram />,
    text: "Scalable backend planning: database schema, API structure, caching and folder structure.",
  },
];

// ---------- STYLES ----------

// Poora section (About jaisa)
const sectionStyle = [
 "min-h-screen scroll-mt-16 min-[1024px]:scroll-mt-0 bg-[#0A101E] text-white",
  "px-[6vw] pt-6 pb-20",
  "min-[438px]:px-6 min-[438px]:pt-8",
  "min-[773px]:pt-10 min-[773px]:pb-8",
  "xl:px-20 xl:pt-20",
  "min-[1920px]:px-32 min-[1920px]:pt-28",
  "min-[2560px]:px-56",
].join(" ");

// Title (About jaisa)
const titleStyle =
  "text-4xl md:text-5xl font-bold text-center text-[#FEC544]";

// Cards grid: mobile 1 | iPad 2 | laptop 3
// Title ke neeche gap About ke content jaisa (mt-10, 773px+ par mt-14)
const gridStyle = [
  "mt-10 grid grid-cols-1 gap-5",
  "min-[438px]:gap-6",
  "min-[773px]:mt-14 min-[773px]:grid-cols-2",
  "min-[1024px]:grid-cols-3 min-[1024px]:gap-6",
  "min-[1280px]:gap-8",
  "min-[1920px]:gap-10",
].join(" ");

// Card
const cardStyle = [
  "group rounded-3xl bg-[#111827] text-center",
  "p-6 min-[438px]:p-8 min-[1024px]:p-7 min-[1280px]:p-10",
  "border border-transparent",
  "transition duration-300",
  "hover:-translate-y-1 hover:border-[#FEC544]/40",
  "hover:shadow-[0_10px_40px_rgba(254,197,68,0.12)]",
].join(" ");

// Icon circle
const iconBoxStyle = [
  "mx-auto flex items-center justify-center rounded-full",
  "border border-[#1f2937] bg-[#0A101E]",
  "h-20 w-20 text-3xl",
  "min-[438px]:h-24 min-[438px]:w-24 min-[438px]:text-4xl",
  "min-[1024px]:h-20 min-[1024px]:w-20 min-[1024px]:text-3xl",
  "min-[1280px]:h-24 min-[1280px]:w-24 min-[1280px]:text-4xl",
  "transition duration-300",
  "group-hover:border-[#FEC544] group-hover:text-[#FEC544]",
].join(" ");

// Card title
const cardTitleStyle = [
  "mt-6 font-bold transition duration-300 group-hover:text-[#FEC544]",
  "text-xl min-[438px]:text-2xl",
  "min-[1024px]:text-xl min-[1280px]:text-2xl",
].join(" ");

// Card text
const cardTextStyle = [
  "mt-3 leading-relaxed text-gray-300",
  "text-[15px] min-[438px]:text-base",
  "min-[1024px]:text-[15px] min-[1280px]:text-base",
].join(" ");

// Fiverr button (About ke Download CV button jaisa)
const fiverrStyle = [
  "group inline-flex items-center gap-2 rounded-full bg-[#FEC544] px-8 py-3 font-semibold text-black",
  "shadow-[0_0_20px_rgba(254,197,68,0.25)] transition duration-300",
  "hover:-translate-y-0.5 hover:bg-[#ffd36b] hover:shadow-[0_0_30px_rgba(254,197,68,0.45)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEC544]",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101E]",
  "min-[438px]:px-14 min-[438px]:py-5 min-[438px]:text-2xl",
  "min-[773px]:px-8 min-[773px]:py-3 min-[773px]:text-base",
].join(" ");

// ---------- COMPONENT ----------
const Services = () => {
  return (
    <section id="services" className={sectionStyle}>
      {/* TITLE */}
      <h2 className={titleStyle}>Services</h2>

      {/* CARDS */}
      <div className={gridStyle}>
        {services.map((item) => (
          <div key={item.title} className={cardStyle}>
            <div className={iconBoxStyle}>{item.icon}</div>
            <h3 className={cardTitleStyle}>{item.title}</h3>
            <p className={cardTextStyle}>{item.text}</p>
          </div>
        ))}
      </div>

      {/* FIVERR BUTTON */}
      <div className="mt-8 flex justify-center min-[773px]:mt-10">
        <a
          href={FIVERR_LINK}
          target="_blank"
          rel="noreferrer"
          className={fiverrStyle}
        >
          Hire me on Fiverr
          <SiFiverr className="text-xl" />
        </a>
      </div>
    </section>
  );
};

export default Services;