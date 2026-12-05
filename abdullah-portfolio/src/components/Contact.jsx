import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaGithub,
  FaPaperPlane,
  FaClock,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiFiverr } from "react-icons/si";

// ---------- DATA ----------
const EMAIL = "abdullah277388@gmail.com";
const PHONE_DISPLAY = "+92 313 8056055";
const PHONE_LINK = "+923138056055";
const WHATSAPP_NUMBER = "923138056055"; // + ke bagair, country code ke saath

// href nahi to card clickable nahi hoga (jaise address)
const info = [
  {
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: FaEnvelope,
  },
  {
    label: "Phone / WhatsApp",
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_LINK}`,
    icon: FaPhoneAlt,
  },
  {
    label: "Location",
    value: "Khall Kadarow, Lower Dir, KPK, Pakistan",
    icon: FaMapMarkerAlt,
  },
];

const services = ["Web development", "MERN apps", "Landing pages", "REST APIs"];

// YOUR_USERNAME ki jagah apna asli username likho
const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/YOUR_USERNAME",
    icon: FaInstagram,
  },
  {
    label: "X",
    href: "https://x.com/YOUR_USERNAME",
    icon: FaXTwitter,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/YOUR_USERNAME",
    icon: FaFacebookF,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    icon: FaWhatsapp,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/YOUR_USERNAME",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/abdullah-fs",
    icon: FaGithub,
  },
  {
    label: "Fiverr",
    href: "https://www.fiverr.com/users/abdullah_fs22/",
    icon: SiFiverr,
  },
];

// ---------- STYLES ----------
const sectionStyle = [
  "min-h-screen scroll-mt-16 min-[1024px]:scroll-mt-0 bg-[#0A101E] text-white",
  "px-[6vw] pt-10 pb-20",
  "min-[438px]:px-6 min-[438px]:pt-12",
  "xl:px-20 xl:pt-20",
  "min-[1920px]:px-32 min-[1920px]:pt-28",
  "min-[2560px]:px-56",
].join(" ");

const cardStyle = "rounded-xl border border-white/10 bg-[#111827]";

const inputStyle = [
  "w-full rounded-lg border border-white/10 bg-[#0A101E]",
  "px-4 py-3 text-sm text-white placeholder:text-[#6B7280]",
  "outline-none transition",
  "focus:border-[#FEC544] focus:ring-1 focus:ring-[#FEC544]",
].join(" ");

const labelStyle = "mb-1.5 block text-xs font-medium text-[#A3A8B2]";

const iconCircle = [
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
  "border border-white/10 bg-[#0A101E] text-[#FEC544] transition",
].join(" ");

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FEC544]";

// ---------- COMPONENT ----------
const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [website, setWebsite] = useState(""); // honeypot (sirf bots bharte hain)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  // name aur message zaroori hain
  const validate = () => {
    if (!form.name.trim() || !form.message.trim()) {
      setError("Please enter your name and message.");
      return false;
    }
    return true;
  };

  const buildText = () =>
    `Hello, my name is ${form.name}\n\n` +
    `Email: ${form.email || "-"}\n` +
    `Subject: ${form.subject || "-"}\n\n` +
    `Message:\n${form.message}`;

  // MAIN: message database me save karo
  const saveMessage = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website }),
      });
      if (!res.ok) throw new Error("Failed");

      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  // OPTIONAL: WhatsApp se bhejo
  const sendToWhatsApp = () => {
    if (!validate()) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      buildText()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // OPTIONAL: Email se bhejo
  const sendToEmail = () => {
    if (!validate()) return;
    const subject = form.subject || `Message from ${form.name}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildText())}`;
  };

  return (
    <section id="contact" className={sectionStyle}>
      {/* HEADING */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-[#FEC544] md:text-5xl">
          Contact
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-[#A3A8B2] min-[438px]:text-base">
          Have a project in mind or want to work together? Send me a message
          and I will get back to you soon.
        </p>

        <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111827] px-4 py-1.5 text-xs text-white min-[438px]:text-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
          </span>
          Available for freelance work
        </span>
      </div>

      <div className="mx-auto mt-12 grid max-w-[1100px] grid-cols-1 gap-6 min-[773px]:mt-16 min-[900px]:grid-cols-5">
        {/* LEFT: INFO */}
        <div className="flex flex-col gap-3 min-[900px]:col-span-2">
          {info.map(({ label, value, href, icon: Icon }) => {
            const body = (
              <>
                <div
                  className={`${iconCircle} ${
                    href ? "group-hover:border-[#FEC544]" : ""
                  }`}
                >
                  <Icon />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#FEC544] min-[438px]:text-sm">
                    {label}
                  </p>
                  <p className="break-words text-sm text-white min-[438px]:text-base">
                    {value}
                  </p>
                </div>
              </>
            );

            const cls = `${cardStyle} group flex flex-1 items-center gap-4 px-4 py-4 min-[438px]:px-5`;

            return href ? (
              <a
                key={label}
                href={href}
                className={`${cls} transition hover:border-[#FEC544]/60 ${focusRing}`}
              >
                {body}
              </a>
            ) : (
              <div key={label} className={cls}>
                {body}
              </div>
            );
          })}

          {/* RESPONSE TIME */}
          <div
            className={`${cardStyle} flex flex-1 items-center gap-4 px-4 py-4 min-[438px]:px-5`}
          >
            <div className={iconCircle}>
              <FaClock />
            </div>
            <div>
              <p className="text-xs text-[#FEC544] min-[438px]:text-sm">
                Response time
              </p>
              <p className="text-sm text-white min-[438px]:text-base">
                Usually within 24 hours
              </p>
            </div>
          </div>

          {/* SERVICES */}
          <div
            className={`${cardStyle} flex flex-1 flex-col justify-center px-4 py-4 min-[438px]:px-5`}
          >
            <p className="text-xs text-[#FEC544] min-[438px]:text-sm">
              What I can help with
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {services.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/20 px-3 py-1 text-xs text-[#A3A8B2] min-[438px]:text-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* SOCIALS */}
          <div
            className={`${cardStyle} flex flex-1 flex-col justify-center px-4 py-4 min-[438px]:px-5`}
          >
            <p className="text-xs text-[#FEC544] min-[438px]:text-sm">
              Find me on
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#A3A8B2] transition hover:-translate-y-0.5 hover:border-[#FEC544] hover:text-[#FEC544] ${focusRing}`}
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: FORM */}
        <form
          onSubmit={saveMessage}
          noValidate
          className={`${cardStyle} p-5 min-[438px]:p-6 min-[900px]:col-span-3`}
        >
          <h3 className="text-xl font-bold text-white min-[438px]:text-2xl">
            Just say Hello
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelStyle}>
                Your name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="email" className={labelStyle}>
                Your email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={inputStyle}
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="subject" className={labelStyle}>
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="Website for my business"
              className={inputStyle}
            />
          </div>

          <div className="mt-4">
            <label htmlFor="message" className={labelStyle}>
              Your message *
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              className={`${inputStyle} resize-none`}
            />
          </div>

          {/* HONEYPOT: screen par nahi dikhta, sirf bots bharte hain */}
          <input
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          {error && (
            <p role="alert" className="mt-3 text-sm text-red-400">
              {error}
            </p>
          )}
          {status === "success" && (
            <p role="status" className="mt-3 text-sm text-green-400">
              Thank you! Your message has been sent. I will reply soon.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-3 text-sm text-red-400">
              Could not send your message. Please try WhatsApp or email instead.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FEC544] px-6 py-3 font-semibold text-[#0A101E] transition hover:scale-[1.02] disabled:opacity-60 ${focusRing}`}
          >
            <FaPaperPlane />
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          <div className="mt-3 flex flex-col gap-3 min-[600px]:flex-row">
            <button
              type="button"
              onClick={sendToWhatsApp}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full border border-[#FEC544] px-6 py-3 text-sm font-semibold text-[#FEC544] transition hover:bg-[#FEC544] hover:text-[#0A101E] ${focusRing}`}
            >
              <FaWhatsapp className="text-lg" />
              Or WhatsApp
            </button>
            <button
              type="button"
              onClick={sendToEmail}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-[#A3A8B2] transition hover:border-[#FEC544] hover:text-[#FEC544] ${focusRing}`}
            >
              <FaEnvelope />
              Or Email
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;