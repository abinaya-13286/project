import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="flex justify-between items-center p-4 bg-white shadow-md">
    <h1 className="text-xl font-bold">MyPortfolio</h1>
    <div className="space-x-4">
      <Link to="/">Home</Link>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>
);

export default Navbar;
