import { skills } from "../data";

const Skills = () => {
  return (
    <div>
      <p className="text-sm font-semibold tracking-[0.18em] uppercase text-cloud-dim mb-4">
        Tools &amp; Technologies
      </p>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span key={skill} className="skill-pill">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Skills;
