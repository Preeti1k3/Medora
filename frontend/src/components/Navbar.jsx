import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>MEDORA</h2>

      <Link to="/dashboard">Dashboard</Link>
      <Link to="/doctors">Doctors</Link>
      <Link to="/medicines">Medicines</Link>
      <Link to="/calendar">Calendar</Link>
      <Link to="/reports">Reports</Link>
      <Link to="/profile">Profile</Link>
    </nav>
  );
}

export default Navbar;