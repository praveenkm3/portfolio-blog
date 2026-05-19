import data from "../data";
import Navbar from "./Navbar";
const projects=data.projects;
function About() {
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 space-y-10">
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Profile Summary</h2>
          <p className="text-gray-600">
            I’m a passionate JavaScript developer specializing in building
            modern, scalable web applications using React.js and Node.js. I also
            have experience working with Python and Django for backend
            development.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Tech Skills</h2>

          <div className="flex flex-wrap gap-3">
            {data.techskills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Projects</h2>

          <div className="space-y-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {project.name}
                </h3>

                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1 mb-4">
                  {project.description.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.techskills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-600 px-2 py-1 text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Connect</h2>

          <div className="flex gap-6 text-blue-600 font-medium">
            <a href="https://www.linkedin.com/in/praveen-kumar-87277021a" className="hover:underline">
              LinkedIn
            </a>
            <a href="https://github.com/praveenkm3" className="hover:underline">
              GitHub
            </a>
            <a href="mailto:praveenmekala777@gmail.com" className="hover:underline">
              Gmail
            </a>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}

export default About;

            
