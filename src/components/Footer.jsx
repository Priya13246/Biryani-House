import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="container">

        <div className="row g-5">

          {/* Brand */}
          <div className="col-lg-4">

            <h2 className="brand-name">
              Biryani House
            </h2>

            <p className="mt-3 text-light">
              Experience the authentic taste of royal biryani,
              crafted with aromatic basmati rice, premium spices,
              and love in every bite.
            </p>

            <h5 className="mt-4 text-warning">
              ⭐⭐⭐⭐⭐ 4.9 Customer Rating
            </h5>

          </div>

          {/* Quick Links */}
          <div className="col-lg-2">

            <h4>Quick Links</h4>

            <Link to="/">Home</Link>

            <Link to="/variety">Menu</Link>

            <Link to="/about-us">About</Link>

            <Link to="/contact-us">Contact</Link>

          </div>

          {/* Contact */}
          <div className="col-lg-3">

            <h4>Contact</h4>

            <p>
              📍 Kandivali West, Mumbai
            </p>

            <p>
              ☎ +91 8080801984
            </p>

            <p>
              ✉ customercare@biryanihouse.in
            </p>

            <p>
              🚚 Free Delivery Available
            </p>

          </div>

          {/* Hours */}
          <div className="col-lg-3">

            <h4>Opening Hours</h4>

            <p>Monday - Sunday</p>

            <h5 className="text-warning">
              11:00 AM - 11:30 PM
            </h5>

            <div className="social-icons mt-4">

              <i className="fa-brands fa-facebook-f"></i>

              <i className="fa-brands fa-instagram"></i>

              <i className="fa-brands fa-whatsapp"></i>

              <i className="fa-brands fa-x-twitter"></i>

            </div>

          </div>

        </div>

        <hr />

        <div className="copyright">
          © 2026 Biryani House. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;