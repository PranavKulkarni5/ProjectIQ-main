import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-transparent shadow-none">
      <h1 className="text-2xl font-bold text-blue-600">
        ProjectIQ
      </h1>
      <div className="space-x-4">
        <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
        <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
        <Link to="/loginAsignup" className="text-gray-700 hover:text-blue-600">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
