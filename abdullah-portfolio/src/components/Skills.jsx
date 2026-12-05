import React, { useEffect, useRef, useState } from "react";

// ---------- DATA ----------
// type "bars": har skill ke sath level (1 = Learning, 2 = Comfortable, 3 = Strong)
// type "chips": sirf naam, koi level nahi
// link: card ke neeche ek link (optional)
// Skills aur levels placeholder hain, apne hisaab se badal lena.
const LEVELS = ["Learning", "Comfortable", "Strong"];

const categories = [
  {
    title: "Frontend",
    type: "bars",
    skills: [
      { name: "React", level: 3 },
      { name: "JavaScript", level: 3 },
      { name: "Tailwind CSS", level: 3 },
      { name: "HTML and CSS", level: 3 },
      { name: "Next.js", level: 1 },
    ],
  },
  {
    title: "Backend",
    type: "bars",
    skills: [
      { name: "Node.js", level: 3 },
      { name: "Express", level: 3 },
      { name: "REST APIs", level: 2 },
      { name: "JWT auth", level: 2 },
      { name: "Socket.io", level: 1 },
    ],
  },
  {
    title: "Database",
    type: "bars",
    skills: [
      { name: "MongoDB", level: 3 },
      { name: "Mongoose", level: 3 },
      { name: "Atlas", level: 2 },
      { name: "Firebase", level: 1 },
    ],
  },
  {
    title: "Tools",
    type: "bars",
    skills: [
      { name: "Git and GitHub", level: 3 },
      { name: "VS Code", level: 3 },
      { name: "Postman", level: 2 },
      { name: "Vercel", level: 2 },
      { name: "Figma", level: 1 },
    ],
  },
  {
    title: "System design",
    type: "chips",
    // PLACEHOLDER: inhe apne repo ke asli topics se badlo
    skills: [
      "Load balancing",
      "Caching",
      "CAP theorem",
      "Sharding",
      "Message queues",
      "API gateway",
    ],
    link: {
      label: "Read my notes on GitHub",
      href: "https://github.com/abdullah-fs/System-Design-Notes",
    },
  },
  {
    title: "Soft skills",
    type: "chips",
    skills: [
      "Problem solving",
      "Communication",
      "Teamwork",
      "Time management",
      "Adaptability",
    ],
  },
];

// ---------- STYLES ----------
const sectionStyle = [
  "min-h-screen scroll-mt-16 min-[1024px]:scroll-mt-0 bg-[#0A101E] text-white",
  "px-[6vw] pt-6 pb-20",
  "min-[438px]:px-6 min-[438px]:pt-8",
  "min-[773px]:pt-10 min-[773px]:pb-8",
  "xl:px-20 xl:pt-20",
  "min-[1920px]:px-32 min-[1920px]:pt-28",
  "min-[2560px]:px-56",
].join(" ");

const titleStyle = "text-4xl md:text-5xl font-bold text-center text-[#FEC544]";

const gridStyle = [
  "mx-auto mt-10 grid max-w-[1100px] grid-cols-1 gap-5",
  "min-[438px]:gap-6",
  "min-[773px]:mt-14 min-[773px]:grid-cols-2",
].join(" ");

const cardStyle = [
  "group rounded-3xl border border-transparent bg-[#111827]",
  "p-6 min-[438px]:p-8",
  "transition duration-300 hover:border-[#FEC544]/40",
  "motion-reduce:!transition-none",
].join(" ");

const cardTitleStyle = [
  "font-bold text-[#FEC544]",
  "text-xl min-[438px]:text-3xl",
].join(" ");

const skillNameStyle = [
  "w-28 shrink-0 text-[#A3A8B2] text-sm",
  "min-[438px]:w-36 min-[438px]:text-lg",
].join(" ");

const chipStyle = [
  "rounded-full border border-white/20 text-[#A3A8B2]",
  "px-4 py-1.5 text-sm",
  "min-[438px]:px-5 min-[438px]:py-2 min-[438px]:text-xl",
  "transition duration-300 group-hover:border-[#FEC544]/50",
].join(" ");

const linkStyle = [
  "mt-5 inline-flex items-center gap-2 text-[#FEC544]",
  "text-sm min-[438px]:text-lg",
  "underline-offset-4 hover:underline",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEC544]",
].join(" ");

// ---------- HELPERS ----------
const reveal = (show, i) => ({
  opacity: show ? 1 : 0,
  transform: show ? "translateY(0)" : "translateY(8px)",
  transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
  transitionDelay: `${i * 150 + 200}ms`,
});

// 3 segments wali bar
const LevelBar = ({ name, level }) => (
  <div
    className="flex flex-1 gap-1"
    role="img"
    aria-label={`${name}: ${LEVELS[level - 1]}`}
  >
    {[1, 2, 3].map((n) => (
      <span
        key={n}
        className={`h-1.5 flex-1 rounded-full min-[438px]:h-2 ${
          n <= level ? "bg-[#FEC544]" : "bg-[#2A3344]"
        }`}
      />
    ))}
  </div>
);

// ---------- COMPONENT ----------
const Skills = () => {
  const [show, setShow] = useState(false);
  const ref = useRef(null);

  // Scroll par screen me aate hi animation chalay
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className={sectionStyle} ref={ref}>
      {/* TITLE */}
      <h2 className={titleStyle}>Skills</h2>

      {/* CARDS */}
      <div className={gridStyle}>
        {categories.map((c, i) => (
          <div key={c.title} className={cardStyle} style={reveal(show, i)}>
            <h3 className={cardTitleStyle}>{c.title}</h3>

            {c.type === "bars" ? (
              <div className="mt-5 flex flex-col gap-3 min-[438px]:gap-4">
                {c.skills.map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <span className={skillNameStyle}>{s.name}</span>
                    <LevelBar name={s.name} level={s.level} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap gap-2 min-[438px]:gap-3">
                {c.skills.map((s) => (
                  <span key={s} className={chipStyle}>
                    {s}
                  </span>
                ))}
              </div>
            )}

            {c.link && (
              <a
                href={c.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkStyle}
              >
                {c.link.label}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        ))}
      </div>

      {/* LEGEND (sirf bars wale cards ke liye) */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#A3A8B2] min-[438px]:text-base">
        <span>1 bar: learning</span>
        <span>2 bars: comfortable</span>
        <span>3 bars: strong</span>
      </div>
    </section>
  );
};

export default Skills;