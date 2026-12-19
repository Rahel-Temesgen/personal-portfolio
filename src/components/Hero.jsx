import { contacts } from "../data";
import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grain-overlay">
      {/* background layers */}
      <div className="absolute inset-0 bg-navy-900" />
      <div className="absolute inset-0 bg-grid opacity-70" />
      <div className="pointer-events-none absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-lime/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#6C8CFF]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-lime/5 blur-3xl" />

      <div className="section-wrap relative z-10 flex items-center pt-28 pb-20 md:pt-32">
        <div className="max-w-3xl">
          <p className="hero-animate hero-delay-1 section-kicker mb-5 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-lime" />
            Frontend Developer
          </p>

          <h1 className="hero-animate hero-delay-2 font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-cloud leading-[1.05]">
            Hi, I&apos;m{" "}
            <span className="relative inline-block text-lime">
              Rahel
              <span className="absolute -bottom-1 left-0 h-[6px] w-full rounded-full bg-lime/20" />
            </span>
            <span className="block text-cloud mt-1">Temesgen.</span>
          </h1>

          <p className="hero-animate hero-delay-3 mt-6 text-lg md:text-xl text-cloud-muted leading-relaxed max-w-xl">
            I craft responsive, thoughtful web experiences that feel as good as
            they look. Turning ideas into clean, modern, and interactive digital
            products.
          </p>

          <div className="hero-animate hero-delay-4 mt-9 flex flex-wrap items-center gap-4">
            <NavLink to="/projects" className="btn-primary group">
              <span>View my work</span>
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>
            <NavLink to="/about" className="btn-outline">
              About me
            </NavLink>
          </div>

          <div className="hero-animate hero-delay-5 mt-10 flex items-center gap-5">
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-cloud-dim">
              Find me
            </span>
            <span className="h-px w-10 bg-white/10" />
            <div className="flex items-center gap-4">
              {contacts.map((contact) => (
                <a
                  key={contact.name}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={contact.name}
                  className="text-cloud-muted text-[1.35rem] transition-all duration-300 hover:text-lime hover:-translate-y-1"
                >
                  {contact.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-cloud-dim">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-lime/70 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
