import React from 'react';
import { Link } from 'react-router-dom';
import "./Navbar.css";

function Navbar() {
  return (
    <header className="toolbar">
      <div className="brand">Blog Space</div>
      <nav>
        <ul className="toolbarList">
          <li>
            <Link className="toolbarLink" to="/Home">Home</Link>
          </li>
          <li>
            <Link className="toolbarLink" to="/Send">Send</Link>
          </li>
          <li>
            <Link className="toolbarLink" to="/Update">Update</Link>
          </li>
          <li>
            <Link className="toolbarLink" to="/Delete">Delete</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;