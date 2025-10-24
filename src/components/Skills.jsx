const skills = ["React", "JavaScript", "Tailwind CSS", "Node.js", "Git"];

const Skills = () => (
  <section id="skills" className="py-16 text-center bg-white">
    <h3 className="text-3xl font-semibold mb-8">Skills</h3>
    <div className="flex flex-wrap justify-center gap-4">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full"
        >
          {skill}
        </span>
      ))}
    </div>
  </section>
);

export default Skills;
