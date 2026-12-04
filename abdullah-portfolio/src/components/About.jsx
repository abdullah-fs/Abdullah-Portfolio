import React from "react";
import { FiDownload } from "react-icons/fi";
import abdullah from "../assets/image.png";

// ---------- DATA ----------
const name = "Abdullah Mahmood";
const role = "MERN Stack Developer";

const description =
  "I am a passionate developer who builds fast, responsive and user-friendly web applications. I work with React, Node.js, Express and MongoDB, and I focus on clean code, smooth animations and practical solutions that solve real problems.";

const info = [
  { label: "Freelance:", value: "Available" },
  { label: "Location:", value: "Peshawar, Pakistan" },
  { label: "Education:", value: "BS Computer Science" },
  { label: "Languages:", value: "English, Urdu" },
  { label: "Availability:", value: "Open to Work" },
];

// ---------- STYLES ----------

// Poora section
// Top padding kam (Hero se gap kam), scroll-mt navbar ke liye
const sectionStyle = [
  "min-h-screen scroll-mt-24 bg-[#0A101E] text-white",
  "px-[6vw] pt-6 pb-20",
  "min-[438px]:px-6 min-[438px]:pt-8",
  "min-[773px]:pt-10 min-[773px]:pb-8",
  "xl:px-20 xl:pt-24",
  "min-[1920px]:px-32 min-[1920px]:pt-28",
  "min-[2560px]:px-56",
].join(" ");

// Title
const titleStyle =
  "text-4xl md:text-5xl font-bold text-center text-[#FEC544]";

// Content: 772px tak column, 773px+ row
const contentStyle = [
  "mt-10 flex flex-col items-center gap-10",
  "min-[773px]:mt-14 min-[773px]:flex-row min-[773px]:items-stretch min-[773px]:justify-between",
  "min-[773px]:gap-12 min-[1024px]:gap-16 min-[1280px]:gap-20 min-[1920px]:gap-28",
].join(" ");

// Image wala hissa
const imageBoxStyle = [
  "relative flex w-full justify-center",
  "min-[773px]:block min-[773px]:w-5/12",
].join(" ");

// Image
const imageStyle = [
  // 437px tak: rounded rectangle (4:5)
  "w-full aspect-[4/5] object-cover object-top rounded-2xl",

  // 438px se 772px: rectangle
  "min-[438px]:aspect-auto min-[438px]:h-auto",

  // 773px+: text ki height ke barabar
  "min-[773px]:absolute min-[773px]:inset-0",
  "min-[773px]:h-full min-[773px]:w-full",
  "min-[773px]:rounded-3xl",

  // Peeche dark card
  "bg-gradient-to-b from-slate-800 to-slate-950",
].join(" ");

// Text wala hissa
const textBoxStyle = "w-full min-[773px]:w-7/12";

// Heading (bara text sirf 438px se 772px, 773px+ par chhota)
const headingStyle =
  "text-2xl min-[438px]:text-5xl min-[773px]:text-3xl font-semibold";

// Role
const roleStyle =
  "mt-2 text-[#FEC544] text-xl min-[438px]:text-4xl min-[773px]:text-xl";

// Paragraph
// Mobile: justify + hyphenation (gaps kam) | iPad: left | Laptop: justify
const paragraphStyle = [
  "mt-4 min-[773px]:mt-3 leading-relaxed text-[#A3A8B2]",

  // Mobile (437px tak)
  "text-justify [hyphens:auto] [overflow-wrap:break-word] text-[15px]",

  // iPad (438px se 772px)
  "min-[438px]:text-left min-[438px]:text-2xl",

  // Laptop (773px+)
  "min-[773px]:text-justify min-[773px]:text-base",
].join(" ");

// Info list
const infoListStyle = [
  "mt-8 flex flex-col gap-3 text-[#A3A8B2]",
  "min-[438px]:gap-5 min-[438px]:text-2xl",
  "min-[773px]:mt-5 min-[773px]:gap-2 min-[773px]:text-base",
].join(" ");

// Info label
const labelStyle = "w-32 min-[438px]:w-56 min-[773px]:w-32 shrink-0";

// Download CV button
const buttonStyle = [
  "group inline-flex items-center gap-2 rounded-full bg-[#FEC544] px-8 py-3 font-semibold text-black",
  "shadow-[0_0_20px_rgba(254,197,68,0.25)] transition duration-300",
  "hover:-translate-y-0.5 hover:bg-[#ffd36b] hover:shadow-[0_0_30px_rgba(254,197,68,0.45)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEC544]",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101E]",
  "min-[438px]:px-14 min-[438px]:py-5 min-[438px]:text-2xl",
  "min-[773px]:px-8 min-[773px]:py-3 min-[773px]:text-base",
].join(" ");

// ---------- COMPONENT ----------
const About = () => {
  return (
    <section id="about" className={sectionStyle}>
      {/* TITLE */}
      <h2 className={titleStyle}>About Me</h2>

      {/* CONTENT */}
      <div className={contentStyle}>
        {/* IMAGE */}
        <div className={imageBoxStyle}>
          <img src={abdullah} alt={name} className={imageStyle} />
        </div>

        {/* TEXT */}
        <div className={textBoxStyle}>
          <h3 className={headingStyle}>Hi There! I'm {name}</h3>

          <p className={roleStyle}>{role}</p>

          <p className={paragraphStyle}>{description}</p>

          {/* INFO LIST */}
          <div className={infoListStyle}>
            {info.map((item) => (
              <p key={item.label} className="flex">
                <span className={labelStyle}>{item.label}</span>
                <span>{item.value}</span>
              </p>
            ))}
          </div>

          {/* BUTTON */}
          <div className="mt-8 min-[773px]:mt-5">
            <a href="/cv.pdf" download className={buttonStyle}>
              Download CV
              <FiDownload className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;