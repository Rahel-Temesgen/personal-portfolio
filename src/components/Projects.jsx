import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { projects } from "../data";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const Projects = ({ limit, showHeading = true }) => {
  const displayed = limit ? projects.slice(0, limit) : projects;

  return (
    <section className={`relative ${showHeading ? "py-20 md:py-28" : "pb-20 md:pb-28 pt-6"}`}>
      <div className="section-wrap">
        {showHeading && (
          <Reveal className="max-w-2xl mb-14">
            <p className="section-kicker mb-4 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-lime" />
              Selected work
            </p>
            <h2 className="section-title">
              Projects built with{" "}
              <span className="text-lime">care &amp; curiosity.</span>
            </h2>
            <p className="body-text mt-5">
              A collection of projects I&apos;ve built while learning and
              sharpening my frontend craft — each one a step forward.
            </p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
          {displayed.map((project, index) => {
            const { id, image, name, onlineAddress, githubLink, description, tags } =
              project;
            return (
              <Reveal key={id} delay={(index % 3) + 1}>
                <TiltCard className="group h-full">
                  <article className="relative flex flex-col h-full rounded-2xl bg-navy-800/70 border border-white/[0.07] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:border-lime/30 hover:shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition-[border-color,box-shadow] duration-300">
                    {/* image */}
                    <a
                      href={onlineAddress}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block overflow-hidden bg-navy-950/60 aspect-[16/10]"
                      aria-label={`Open ${name} live demo`}
                    >
                      <img
                        src={image}
                        alt={`${name} preview`}
                        loading="lazy"
                        className="w-full h-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <span className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/80 border border-white/10 text-cloud-muted opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <FaExternalLinkAlt className="text-sm" />
                      </span>
                    </a>

                    <div className="flex flex-col flex-1 p-6">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {tags?.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium tracking-wide uppercase text-lime/90 bg-lime/[0.08] border border-lime/15 px-2.5 py-1 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-cloud mb-2 tracking-tight">
                        <a
                          href={onlineAddress}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-lime transition-colors duration-300"
                        >
                          {name}
                        </a>
                      </h3>

                      <p className="text-sm text-cloud-muted leading-relaxed mb-6 line-clamp-3">
                        {description}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-4 pt-4 border-t border-white/5">
                        <a
                          href={githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-cloud-muted hover:text-lime transition-colors duration-300"
                        >
                          <FaGithub className="text-base" />
                          <span>Source</span>
                        </a>
                        <a
                          href={onlineAddress}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-cloud hover:text-lime transition-colors duration-300"
                        >
                          <span>Live demo</span>
                          <FaExternalLinkAlt className="text-[11px]" />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
