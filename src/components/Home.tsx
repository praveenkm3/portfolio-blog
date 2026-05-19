import { Link } from "react-router-dom";
import data from "../data.ts";
import Blog from "./Blog.tsx";
export default function Home() {
  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <section className="py-16 px-6 md:px-12">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
                Hi, I'm Praveen
              </h1>
              <h4 className=" md:text-2xl text-gray-800 mb-4">
                connect with me
              </h4>
            <div className="mt-5 flex gap-4 text-gray-800 ">
              <a href="https://www.linkedin.com/in/praveen-kumar-87277021a" className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">Linked In</a>
              <a href="mailto:praveenmekala777@gmail.com" className="px-5 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition">Gmail</a>
              <a href="https://github.com/praveenkm3" className="px-5 py-2 bg-gray-800 text-white rounded-lg shadow hover:bg-black transition">Git Hub</a>
            </div>
          </div>
             
            <div className="flex-1 flex justify-center">
              <img
                src="/public/profile.jpeg"
                alt="Praveen"
                className="w-70 h-90 object-cover rounded-full shadow-lg"
              />
            </div>
          </div>
        </section>
        <section className="py-12">
          <h2 className="text-2xl font-bold mb-4">About Me</h2>
          <p className="text-gray-600 leading-relaxed">
            I’m a passionate JavaScript developer specializing in building
            modern, scalable web applications using Java Script and I also have
            experience working with Python and Django for backend development.
          </p>
        </section>
 
        <section id="projects" className="py-12">
          <h2 className="text-2xl font-bold mb-6">Explore Projects</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {data.projects.map((item) => (
              <Link key={item.id} to={`/projects/${item.id}`}>
                <div className="p-5 border rounded-xl shadow hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <p className="text-gray-600 mt-2">{item.description[0]}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        
      </div>
      <Blog/>
    </>
  );
}
