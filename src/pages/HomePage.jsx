import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Reveal from "../components/Reveal";
import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

const HomePage = () => {
  return (
    <div>
      <Hero />

      {/* Featured projects teaser */}
      <div className="relative border-t border-white/5 bg-navy-950/30">
        <div className="section-wrap pt-20 md:pt-28 pb-6">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="section-kicker mb-4 flex items-center gap-3">
                <span className="inline-block h-px w-8 bg-lime" />
                Selected work
              </p>
              <h2 className="section-title">
                Things I&apos;ve <span className="text-lime">built.</span>
              </h2>
              <p className="body-text mt-4">
                A handful of projects that reflect how I think, learn, and build
                for the web.
              </p>
            </div>
            <NavLink
              to="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-lime self-start md:self-auto"
            >
              <span>See all projects</span>
              <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
            </NavLink>
          </Reveal>
        </div>
        <Projects limit={3} showHeading={false} />
      </div>

      {/* CTA band */}
      <section className="relative py-20 md:py-24">
        <div className="section-wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-br from-navy-800/90 to-navy-900/90 px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-lime/10 blur-3xl" />
              <div className="pointer-events-none absolute bottom-0 left-10 h-32 w-32 rounded-full bg-lime/5 blur-2xl" />
              <div className="relative max-w-xl">
                <p className="section-kicker mb-3">Let&apos;s build something</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-cloud tracking-tight">
                  Got an idea or an opportunity?
                </h2>
                <p className="body-text mt-4">
                  I&apos;m open to internships, collaborations, and interesting
                  projects. Let&apos;s make something great together.
                </p>
              </div>
              <div className="relative flex flex-wrap gap-4">
                <a href="mailto:racheltemesgen13716@gmail.com" className="btn-primary">
                  Say hello
                </a>
                <NavLink to="/about" className="btn-outline">
                  More about me
                </NavLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
