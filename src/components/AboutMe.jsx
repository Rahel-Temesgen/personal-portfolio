import { NavLink } from "react-router-dom";
import Skills from "./Skills";
import ProfileCard from "./ProfileCard";
import Reveal from "./Reveal";
import { FaArrowRight } from "react-icons/fa";

const AboutMe = () => {
  return (
    <section className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      {/* ambient */}
      <div className="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-lime/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-0 h-64 w-64 rounded-full bg-[#6C8CFF]/5 blur-3xl" />

      <div className="section-wrap relative z-10">
        <Reveal className="max-w-3xl mb-14">
          <p className="section-kicker mb-4 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-lime" />
            About me
          </p>
          <h1 className="section-title">
            A developer who loves the{" "}
            <span className="text-lime">details.</span>
          </h1>
          <p className="body-text mt-5 max-w-2xl">
            I&apos;m Rahel Temesgen — a Software Engineering student and
            frontend developer passionate about building web experiences that
            are clear, useful, and genuinely enjoyable to use.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <ProfileCard />
          </div>

          <div className="space-y-10">
            <Reveal delay={1}>
              <div className="space-y-5 text-base text-cloud-muted leading-relaxed">
                <p>
                  I&apos;m currently studying Software Engineering at{" "}
                  <span className="text-cloud font-medium">Bahir Dar University</span>,
                  where I&apos;ve been building a strong foundation in software
                  development and problem solving.
                </p>
                <p>
                  My focus is frontend development — bringing ideas to life in
                  the browser with clean code, thoughtful layouts, and
                  interactions that feel natural. I care about the small things:
                  spacing, rhythm, accessibility, and the way a product makes
                  someone feel.
                </p>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className="border-t border-white/5 pt-8">
                <Skills />
              </div>
            </Reveal>

            <Reveal delay={3}>
              <div className="space-y-5 text-base text-cloud-muted leading-relaxed border-t border-white/5 pt-8">
                <p>
                  Through personal projects, I&apos;ve been sharpening my skills
                  in building responsive, user-friendly websites while
                  strengthening my problem-solving abilities.
                </p>
                <p>
                  I&apos;m continuing to grow as a frontend developer while
                  exploring full-stack development, with the goal of building
                  high-quality web applications that are both functional and
                  intuitive.
                </p>
                <p>
                  I&apos;m open to{" "}
                  <span className="text-cloud font-medium">
                    internship opportunities
                  </span>{" "}
                  and collaborations where I can contribute, learn from others,
                  and grow as a software engineer.
                </p>

                <div className="pt-4">
                  <NavLink to="/projects" className="btn-primary group inline-flex">
                    <span>See my projects</span>
                    <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
                  </NavLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
