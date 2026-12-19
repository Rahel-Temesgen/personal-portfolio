import Projects from "../components/Projects";
import Reveal from "../components/Reveal";

const ProjectPage = () => {
  return (
    <div className="pt-28 md:pt-36">
      <div className="section-wrap">
        <Reveal className="max-w-2xl">
          <p className="section-kicker mb-4 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-lime" />
            My work
          </p>
          <h1 className="section-title">
            Projects that shaped my{" "}
            <span className="text-lime">journey.</span>
          </h1>
          <p className="body-text mt-5">
            Each project here is a piece of my learning story — from small
            experiments to fuller interfaces, built with curiosity and care.
          </p>
        </Reveal>
      </div>
      <Projects showHeading={false} />
    </div>
  );
};

export default ProjectPage;
