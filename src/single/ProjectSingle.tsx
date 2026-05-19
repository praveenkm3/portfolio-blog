
import data from "../data";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function ProjectSingle(){
    const {id}=useParams();

    const matchProject=data.projects.find((item,key)=>Number(id)===key )
    // console.log(matchProject);
return(
    <>
    <Navbar/>
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          {matchProject.name}
        </h1>

        {/* Description */}
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          Description
        </h2>

        <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
          {matchProject.description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        {/* Tech Skills */}
        <h2 className="text-lg font-semibold text-gray-700 mb-2">
          Tech Skills
        </h2>

        <div className="flex flex-wrap gap-2">
          {matchProject.techskills.map((skill, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>

      </div>
    </div>
    </>

)

}
export default ProjectSingle;
