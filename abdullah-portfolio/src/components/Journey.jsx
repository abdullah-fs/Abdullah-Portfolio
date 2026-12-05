import React, { useEffect, useRef, useState } from "react";

// ---------- DATA ----------
// note = chhoti description | chips = marks / status
const education = [
  {
    title: "Secondary School Certificate",
    years: "2007 - 2022",
    place: "The Knowledge School Khall",
    note: "Completed Matric with strong results.",
    chips: ["1054 / 1100", "95.8%"],
  },
  {
    title: "Higher Secondary School",
    years: "2022 - 2024",
    place: "The Knowledge College Khall",
    note: "Completed Intermediate (FSc).",
    chips: ["1014 / 1200", "84.5%"],
  },
  {
    title: "BS Software Engineering",
    years: "Nov 2024 - Nov 2028",
    place: "University of Peshawar",
    note: "Learning software engineering alongside freelancing.",
    chips: ["4-year degree", "In progress"],
  },
];

// meta = gold line (jahan se seekha ya kab kiya)
// tech = chips (3-4 se zyada na rakho warna box bada ho jata hai)
// link = card ke neeche link
const journey = [
  {
    title: "Frontend",
    meta: "Apna College on YouTube",
    desc: "Learned to build the frontend of web apps.",
    tech: ["HTML", "CSS", "JavaScript", "React"],
    link: {
      label: "View on GitHub",
      href: "https://github.com/abdullah-fs",
    },
  },
  {
    title: "Backend and database",
    meta: "Sheryians Coding School on YouTube",
    desc: "Learned server-side code and databases.",
    tech: ["Node.js", "Express", "MongoDB"],
    link: {
      label: "View on GitHub",
      href: "https://github.com/abdullah-fs",
    },
  },
  {
    title: "System design",
    meta: "GitHub",
    desc: "Learned system design and wrote my own notes.",
    tech: ["Scalability", "APIs", "Databases"],
    link: {
      label: "Read my notes",
      href: "https://github.com/abdullah-fs/System-Design-Notes",
    },
  },
  {
    title: "Projects",
    meta: "Hands-on practice",
    desc: "Built full-stack projects using everything I learned.",
    tech: ["React", "Node.js", "MongoDB"],
    link: {
      label: "See my projects",
      href: "https://github.com/abdullah-fs",
    },
  },
  {
    title: "CodeAlpha internship",
    meta: "September - October",
    desc: "Worked on 3 projects during my 1.5-month internship.",
    tech: ["3 projects", "1.5 months"],
    link: {
      label: "View on GitHub",
      href: "https://github.com/abdullah-fs",
    },
  },
  {
    title: "Freelancing",
    meta: "November - Present",
    desc: "Started freelancing in November.",
    tech: ["Fiverr", "Web development", "Clients"],
    link: {
      label: "View my Fiverr profile",
      href: "https://www.fiverr.com/users/abdullah_fs22/",
    },
  },
];

// ---------- STYLES ----------
// Sab cards ki minimum height yahan se control hoti hai
const CARD_MIN_H = "min-h-[180px]";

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

const subTitleStyle = [
  "flex items-center gap-2 font-bold text-[#FEC544]",
  "text-xl min-[438px]:text-2xl",
].join(" ");

const cardStyle = [
  "flex h-full flex-col rounded-xl border border-white/10 bg-[#111827]",
  "px-4 py-3 min-[438px]:px-5 min-[438px]:py-4",
  CARD_MIN_H,
].join(" ");

const metaStyle = "text-xs text-[#FEC544] min-[438px]:text-sm";
const cardTitleStyle =
  "mt-0.5 font-medium text-white text-base min-[438px]:text-lg";
const mutedStyle = "text-xs text-[#A3A8B2] min-[438px]:text-sm";
const noteStyle = "mt-1 text-xs text-white/80 min-[438px]:text-sm";

const chipStyle = [
  "rounded-full border border-white/20 text-[#A3A8B2]",
  "px-2.5 py-0.5 text-xs min-[438px]:text-sm",
].join(" ");

const linkStyle = [
  "mt-auto pt-2 inline-block text-[#FEC544] text-sm",
  "underline-offset-4 hover:underline",
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEC544]",
].join(" ");

// ---------- ICONS ----------
const CapIcon = () => (
  <svg
    width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true"
  >
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c3 2 9 2 12 0v-5" />
  </svg>
);

const RouteIcon = () => (
  <svg
    width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true"
  >
    <circle cx="6" cy="19" r="3" />
    <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
    <circle cx="18" cy="5" r="3" />
  </svg>
);

// ---------- HELPERS ----------
const reveal = (show, i) => ({
  opacity: show ? 1 : 0,
  transform: show ? "translateY(0)" : "translateY(8px)",
  transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
  transitionDelay: `${i * 150 + 200}ms`,
});

// Education aur MERN journey dono me same line + dot + card
const Step = ({ index, children }) => (
  <div className="relative flex flex-col border-l-2 border-[#FEC544] pb-4 pl-6 min-[773px]:border-l-0 min-[773px]:pb-0 min-[773px]:pl-0 min-[773px]:pt-5">
    {/* line (laptop / iPad: card ke upar) */}
    <span
      aria-hidden="true"
      className={`absolute top-1.5 left-0 hidden border-t-2 border-[#FEC544] min-[773px]:block ${
        index % 3 === 2 ? "right-0" : "-right-2.5"
      }`}
    />

    {/* dot */}
    <span
      aria-hidden="true"
      className="absolute -left-[8px] top-5 h-3.5 w-3.5 rounded-full border-2 border-[#0A101E] bg-[#FEC544] min-[773px]:left-3.5 min-[773px]:top-0"
    />

    <div className="flex-1">{children}</div>
  </div>
);

const gridStyle =
  "mt-6 grid grid-cols-1 gap-y-0 min-[773px]:auto-rows-fr min-[773px]:grid-cols-3 min-[773px]:gap-x-2.5 min-[773px]:gap-y-3";

// ---------- COMPONENT ----------
const Journey = () => {
  const [show, setShow] = useState(false);
  const ref = useRef(null);

  // Scroll par screen me aate hi animation chalay
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // reduced motion walon ke liye animation nahi
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(true);
      return;
    }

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
    <section id="journey" className={sectionStyle} ref={ref}>
      {/* TITLE */}
      <h2 className={titleStyle}>My journey</h2>

      <div className="mx-auto mt-10 max-w-[1100px] min-[773px]:mt-14">
        {/* EDUCATION */}
        <div style={reveal(show, 0)}>
          <h3 className={subTitleStyle}>
            <CapIcon />
            Education
          </h3>

          <div className={gridStyle}>
            {education.map((e, i) => (
              <Step key={e.title} index={i}>
                <div className={cardStyle}>
                  <p className={metaStyle}>{e.years}</p>
                  <p className={cardTitleStyle}>{e.title}</p>
                  <p className={mutedStyle}>{e.place}</p>
                  {e.note && <p className={noteStyle}>{e.note}</p>}

                  {e.chips && (
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                      {e.chips.map((c) => (
                        <span key={c} className={chipStyle}>
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Step>
            ))}
          </div>
        </div>

        {/* MERN JOURNEY */}
        <div className="mt-12" style={reveal(show, 1)}>
          <h3 className={subTitleStyle}>
            <RouteIcon />
            MERN journey
          </h3>

          <div className={gridStyle}>
            {journey.map((m, i) => (
              <Step key={m.title} index={i}>
                <div className={cardStyle}>
                  <p className={metaStyle}>{m.meta}</p>
                  <p className={cardTitleStyle}>{m.title}</p>
                  <p className={mutedStyle}>{m.desc}</p>

                  {m.tech && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.tech.map((t) => (
                        <span key={t} className={chipStyle}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {m.link && (
                    <a
                      href={m.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkStyle}
                    >
                      {m.link.label} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </Step>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;