import { Link } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🌱 AgroPulse</h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/crop">Crop Advisor</Link></li>
        <li><Link to="/weather">Weather</Link></li>
        <li><Link to="/market">Market</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;