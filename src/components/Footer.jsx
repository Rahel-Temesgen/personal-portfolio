import { contacts } from "../data";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 bg-navy-950/40">
      <div className="section-wrap py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex cursor-default items-center gap-2 font-display text-lg font-semibold text-cloud">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-lime text-navy-900 text-xs font-bold">
                R
              </span>
              <span>Rahel Temesgen</span>
            </div>
            <p className="mt-3 text-sm text-cloud-dim max-w-xs leading-relaxed">
              Designing &amp; building thoughtful web experiences.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            <div className="flex items-center gap-4">
              {contacts.map((contact) => (
                <a
                  key={contact.name}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={contact.name}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 text-cloud-muted text-lg transition-all duration-300 hover:text-lime hover:border-lime/40 hover:-translate-y-1"
                >
                  {contact.icon}
                </a>
              ))}
            </div>
            <p className="text-sm text-cloud-dim">
              &copy; {year} Rahel Temesgen. Built with care.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
