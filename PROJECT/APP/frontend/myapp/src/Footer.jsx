import React from 'react';
import { Link } from 'react-router-dom';
import './index.css'
// import './Footer.css';
// import '@fortawesome/fontawesome-free/css/all.min.css';

const Footer =()=> {
    return (
        <footer className="airport_footer">

            <div className="footer_container">

                {/* Airport Branding */}
                <div className="footer_brand">

                    <h2>
                        <i className="fas fa-plane"></i>
                        Indian <span>Airport</span>
                    </h2>

                    <h4>Fly Safe · Fly Better</h4>

                    <p>Connecting India to the World.</p>

                    <div className="footer_social">

                        <a href="#facebook" aria-label="Facebook">
                            <i className="fab fa-facebook-f"></i>
                        </a>

                        <a href="#x" aria-label="X">
                            <i className="fab fa-x-twitter"></i>
                        </a>

                        <a href="#youtube" aria-label="YouTube">
                            <i className="fab fa-youtube"></i>
                        </a>

                        <a href="#linkedin" aria-label="LinkedIn">
                            <i className="fab fa-linkedin-in"></i>
                        </a>

                        <a href="#instagram" aria-label="Instagram">
                            <i className="fab fa-instagram"></i>
                        </a>

                    </div>

                </div>

                {/* Quick Links */}
                <div className="footer_links">

                    <h3>Quick Links</h3>

                    <Link to="/">› Home</Link>
                    <Link to="/about">› About</Link>
                    <Link to="/services">› Services</Link>
                    <Link to="/contact">› Contact</Link>

                </div>

                {/* Airport Services */}
                <div className="footer_services">

                    <h3>Our Services</h3>

                    <p>› Flight Information</p>
                    <p>› Baggage Services</p>
                    <p>› Parking</p>
                    <p>› Lounge Access</p>

                </div>

                {/* Contact Information */}
                <div className="footer_contact">

                    <h3>Contact Us</h3>

                    <p>
                        <i className="fas fa-map-marker-alt"></i>
                        Indian International Airport
                    </p>

                    <p>
                        <i className="fas fa-phone"></i>
                        +91 11 2567 8900
                    </p>

                    <p>
                        <i className="fas fa-envelope"></i>
                        IndianAirport9999@gmail.com
                    </p>

                </div>

            </div>

            {/* Copyright */}
            <div className="footer_bottom">

                <p>
                    © 2026 Indian Airport. All Rights Reserved.
                </p>

                <p>
                    Designed for a Better Travel Experience ✈️
                </p>

            </div>

        </footer>
    );
}

export default Footer;