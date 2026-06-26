import React from "react";
import { Link } from "react-router-dom";
import logoImage from "../images/logo.png";

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark shadow-lg sticky-top py-3"
      style={{ borderBottom: "2px solid #ffc107" }}
    >
      <div className="container">

        {/* Logo */}

        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src={logoImage}
            alt="Biryani House Logo"
            width="55"
            height="55"
            className="rounded-circle me-2"
          />

          <span className="fw-bold fs-3 text-warning">
            Biryani House
          </span>
        </Link>


        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav mx-auto gap-3">

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/variety">
                Menu
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/about-us">
                About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/contact-us">
                Contact Us
              </Link>
            </li>

          </ul>

          <form className="d-flex">
            <input
              className="form-control rounded-pill me-2"
              type="search"
              placeholder="Search Biryani..."
            />

            <button className="btn btn-warning rounded-pill px-4">
              Search
            </button>
          </form>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;