import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="bg-gray-800 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold text-bold text-blue-400">Roblox Hub</h1>
      <div className="flex gap-6">
        <Link to="/" className="hover:text-blue-300">Home</Link>
        <Link to="/players" className="hover:text-blue-300">Players</Link>
        <Link to="/players" className="hover:text-blue-300">About</Link>
        </div>      
        </nav>
    );
}