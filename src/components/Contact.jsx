import { contacts } from "../data";
import Reveal from "./Reveal";

const Contact = () => {
  return (
    <aside className="w-full">
      <Reveal className="glass-panel rounded-2xl p-7 md:p-8">
        <p className="section-kicker mb-3">Get in touch</p>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-cloud tracking-tight mb-3">
          Find me online<span className="text-lime">.</span>
        </h2>
        <p className="text-sm md:text-base text-cloud-muted leading-relaxed mb-8">
          I&apos;m always open to discussing new opportunities, collaborating on
          projects, or simply connecting with fellow developers. Feel free to
          reach out!
        </p>

        <ul className="space-y-4">
          {contacts.map((contact) => {
            const { name, url, icon, handle } = contact;
            return (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex cursor-default items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-all duration-300 hover:border-lime/25 hover:bg-lime/[0.04]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900/80 text-lime text-lg border border-white/5">
                    {icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-cloud group-hover:text-lime transition-colors duration-300">
                      {name}
                    </span>
                    <span className="block text-xs text-cloud-dim truncate">
                      {handle}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </aside>
  );
};

export default Contact;


