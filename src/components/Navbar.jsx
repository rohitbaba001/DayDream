import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src="/VlogoNavbar.png" alt="Logo" />
      </div>
      <div className="navbar-profile">
        <div className="profile-avatar">U</div>
      </div>
    </nav>
  );
}

export default Navbar;
