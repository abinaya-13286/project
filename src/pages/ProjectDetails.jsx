import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) return <p className="p-10 text-center">Project not found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <img src={project.image} alt={project.title} className="rounded-md mb-4" />
      <h2 className="text-3xl font-bold mb-2">{project.title}</h2>
      <p className="text-gray-600 mb-4">{project.description}</p>
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline"
      >
        Live Demo
      </a>
      <br />
      <Link to="/" className="text-gray-500 hover:underline mt-4 inline-block">
        ← Back to Home
      </Link>
    </div>
  );
};

export default ProjectDetails;
