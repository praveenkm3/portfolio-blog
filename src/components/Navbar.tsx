import { Link } from "react-router";
function Navbar() {
  

  return (
    <nav className="sticky top-0 bg-white shadow-md z-50 scroll-smooth">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="flex justify-between items-center py-4">
          
          <div className="text-2xl font-bold text-blue-600">
            Praveen Kumar
          </div>

          <div className="md:flex space-x-6 text-gray-700 font-medium ">
            <Link to="/" className="hover:text-blue-500 ">Home</Link>
            <Link to="/about" className="hover:text-blue-500">About</Link>
            <Link to="/projects"  className="hover:text-blue-500">Projects</Link>
            
          </div>
        </div>

      </div>
    </nav>
  );
}
export default Navbar;