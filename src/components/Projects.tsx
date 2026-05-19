import Navbar from "../components/Navbar";
import data from "../data";

function Projects() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 py-10 px-4">
        <div className="max-w-4xl mx-auto space-y-8">

          {data.projects.map((project) => (
            <div
              key={project.id}
              className="bg-white shadow-lg rounded-2xl p-8"
            >
              {/* title */}
              <h1 className="text-2xl font-bold text-gray-800 mb-4">
                {project.name}
              </h1>

              {/* description */}
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                Description
              </h2>

              <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
                {project.description.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              {/* Tech Skills */}
              <h2 className="text-lg font-semibold text-gray-700 mb-2">
                Tech Skills
              </h2>

              <div className="flex flex-wrap gap-2">
                {project.techskills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}

export default Projects;