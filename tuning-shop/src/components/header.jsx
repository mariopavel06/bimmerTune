import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

import Logo from "../assets/images/logo.svg";

function Header({ user }) {
  return (
    <div className="top">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-3">
            <img src={Logo} className="logo" alt="Logo" />
          </div>

          <div className="col-md-6">
            <ul className="navigation">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/book">Book Now</Link>
              </li>
              <li>
                <Link to="/parts">Parts</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="col-md-3 d-flex justify-content-end">
            <Link to={user === null ? "/account" : "/myaccount" } className="account-icon" aria-label="Account">
              <FaUserCircle />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
