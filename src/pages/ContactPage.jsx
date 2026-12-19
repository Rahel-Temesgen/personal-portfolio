import Contact from "../components/Contact";
import Reveal from "../components/Reveal";

const ContactPage = () => {
  return (
    <section className="relative pt-28 md:pt-36 pb-20 md:pb-28 overflow-hidden">
      <div className="pointer-events-none absolute -top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-lime/5 blur-3xl" />

      <div className="section-wrap relative z-10">
        <Reveal className="max-w-2xl mx-auto text-center mb-12">
          <p className="section-kicker mb-4 flex items-center justify-center gap-3">
            <span className="inline-block h-px w-8 bg-lime" />
            Say hello
          </p>
          <h1 className="section-title">
            Let&apos;s <span className="text-lime">talk.</span>
          </h1>
          <p className="body-text mt-5">
            Have a question, an idea, or an opportunity? Pick the channel that
            works best for you — I&apos;d love to hear from you.
          </p>
        </Reveal>

        <div className="mx-auto max-w-xl">
          <Contact />
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
