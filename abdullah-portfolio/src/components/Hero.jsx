import { FaWhatsapp, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import photo from "../assets/image.png";

// ---------- DATA ----------
const greeting = "Hello, I'm";
const firstName = "Abdullah";
const lastName = "Mahmood";
const name = `${firstName} ${lastName}`; // alt text ke liye
const role = "MERN Stack Developer";

const socials = [
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    link: "https://wa.me/923138056055",
  },
  {
    name: "LinkedIn",
    icon: <FaLinkedinIn />,
    link: "https://linkedin.com/in/your-name",
    open: true,
  },
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    link: "https://facebook.com/your-name",
  },
  {
    name: "X",
    icon: <FaXTwitter />,
    link: "https://x.com/your-name",
  },
];

// ---------- ANIMATION ----------

// Letters (spaces ke bina) ginne ke liye
const countLetters = (text) => text.replace(/ /g, "").length;

// Har line ka start index, taake letters ek line ke baad dusri line me aayen
const greetingStart = 0;
const firstNameStart = greetingStart + countLetters(greeting);
const lastNameStart = firstNameStart + countLetters(firstName);
const roleStart = lastNameStart + countLetters(lastName);

// Har letter ek ek karke aata hai (laptop par), baqi screens par seedha
function AnimatedText({ text, start = 0 }) {
  let count = start;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w, arr) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((char, i) => {
                const index = count++;
                return (
                  <span key={i} className="letter" style={{ "--i": index }}>
                    {char}
                  </span>
                );
              })}
            </span>
            {w < arr.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </>
  );
}

// ---------- STYLES ----------

// Poora section
const sectionStyle = [
  "flex min-h-screen flex-col items-center justify-center gap-10",
  "px-[6vw] pt-28 pb-10",
  "min-[431px]:pt-36",
  "min-[438px]:px-6",
  "min-[773px]:flex-row min-[773px]:justify-between min-[773px]:gap-6 min-[773px]:px-6 min-[773px]:pt-28 min-[773px]:pb-16",
  "xl:px-20",
  "min-[1920px]:px-32 min-[1920px]:pt-40 min-[1920px]:pb-24",
  "min-[2560px]:px-56 min-[2560px]:pt-56 min-[2560px]:pb-32",
].join(" ");

// Text wala hissa
const textBoxStyle =
  "order-2 w-full min-[773px]:order-1 min-[773px]:w-1/2";

// Greeting
const greetingStyle = [
  "hero-greeting",
  "text-accent",
  "min-[438px]:text-[length:clamp(1.5rem,2.2vw_+_0.6rem,3.5rem)]",
].join(" ");

// Naam
const nameStyle = [
  "hero-name",
  "mt-3 font-bold leading-tight whitespace-nowrap",
  "min-[438px]:text-[length:calc((100vw_-_3rem)/9.8)]",
  "min-[773px]:text-[length:clamp(2.5rem,5.5vw_+_0.5rem,7rem)]",
].join(" ");

// "Abdullah" wala hissa
const firstNameStyle = "block min-[438px]:inline min-[773px]:block";

// Role
const roleStyle = [
  "hero-role",
  "mt-5 mb-10 text-slate-300",
  "min-[438px]:text-[length:clamp(1.5rem,2.2vw_+_0.6rem,3.5rem)]",
].join(" ");

// Social icons row
const socialRowStyle = [
  "hero-socials",
  "mt-8 flex flex-wrap",
  "gap-[2.75vw]",
  "min-[438px]:gap-3",
  "min-[2560px]:gap-6",
].join(" ");

// Social button
const socialStyle = [
  "group flex items-center rounded-full border border-white/20",
  "h-[10.07vw] px-[2.97vw] text-[length:4.12vw]",
  "min-[438px]:h-11 min-[438px]:px-[13px] min-[438px]:text-lg",
  "min-[1920px]:h-16 min-[1920px]:px-5 min-[1920px]:text-2xl",
  "min-[2560px]:h-24 min-[2560px]:px-[30px] min-[2560px]:text-4xl",
].join(" ");

// Hover pe show hone wala naam
const socialNameStyle = [
  "max-w-0 overflow-hidden whitespace-nowrap text-white",
  "text-[length:3.66vw]",
  "transition-all duration-300",
  "group-hover:ml-[1.83vw] group-hover:max-w-[25.6vw]",
  "min-[438px]:text-base",
  "min-[438px]:group-hover:ml-2 min-[438px]:group-hover:max-w-28",
  "min-[1920px]:text-2xl min-[1920px]:group-hover:max-w-40",
  "min-[2560px]:text-4xl min-[2560px]:group-hover:max-w-60",
].join(" ");

// LinkedIn ka naam hamesha open
const socialNameOpenStyle = [
  "ml-[1.83vw] max-w-[25.6vw] overflow-hidden whitespace-nowrap text-white",
  "text-[length:3.66vw]",
  "min-[438px]:ml-2 min-[438px]:max-w-28 min-[438px]:text-base",
  "min-[1920px]:max-w-40 min-[1920px]:text-2xl",
  "min-[2560px]:max-w-60 min-[2560px]:text-4xl",
].join(" ");

// Photo wala hissa
const photoBoxStyle =
  "order-1 flex w-full justify-center min-[773px]:order-2 min-[773px]:w-1/2 min-[773px]:justify-end";

// Photo (transparent PNG + dark gradient card)
const photoStyle = [
  // 437px tak: circle
  "w-full aspect-square object-cover object-top rounded-full",

  // 438px se 772px tak: rectangle
  "min-[438px]:aspect-auto min-[438px]:h-auto min-[438px]:rounded-2xl",

  // Laptop (773px+)
  "min-[773px]:max-w-[clamp(300px,32vw,480px)]",
  "min-[773px]:rounded-3xl",

  // Bari screens
  "min-[1920px]:max-w-[640px]",
  "min-[2560px]:max-w-[880px]",

  // Peeche dark card
  "bg-gradient-to-b from-slate-800 to-slate-950",

  
].join(" ");

// ---------- COMPONENT ----------
export default function Hero() {
  return (
    <section id="home" className={sectionStyle}>
      {/* Text */}
      <div className={textBoxStyle}>
        <p className={greetingStyle}>
          <AnimatedText text={greeting} start={greetingStart} />
        </p>

        <h1 className={nameStyle}>
          <span className={firstNameStyle}>
            <AnimatedText text={firstName} start={firstNameStart} />
          </span>{" "}
          <span>
            <AnimatedText text={lastName} start={lastNameStart} />
          </span>
        </h1>

        <p className={roleStyle}>
          <AnimatedText text={role} start={roleStart} />
        </p>

        {/* Social Icons */}
        <div className={socialRowStyle}>
          {socials.map((item) => (
            <a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className={socialStyle}
            >
              {item.icon}

              <span
                className={
                  item.open ? socialNameOpenStyle : socialNameStyle
                }
              >
                {item.name}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Photo */}
      <div className={photoBoxStyle}>
        <img src={photo} alt={name} className={photoStyle} />
      </div>
    </section>
  );
}