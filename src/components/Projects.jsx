import { Link } from "react-router-dom";
import projects from "../data/projects";

const Projects = () => (
  <section id="projects" className="py-16 bg-gray-100 text-center">
    <h3 className="text-3xl font-semibold mb-8">Projects</h3>
    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {projects.map((proj) => (
        <div key={proj.id} className="bg-white rounded-lg shadow-md p-4">
          <img src={proj.image} alt={proj.title} className="rounded-md mb-4" />
          <h4 className="text-xl font-bold">{proj.title}</h4>
          <p className="text-gray-600 mb-4">{proj.description}</p>
          <Link
            to={`/project/${proj.id}`}
            className="text-blue-500 hover:underline"
          >
            View Details →
          </Link>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
