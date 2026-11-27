import React from 'react';
import { NavLink } from 'react-router-dom';
import './index.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">

                {/* Airport Brand */}
                <div className="logo">
                    {/* <img src="/logo.png" alt="Indian Airport Logo" /> */}
                    <i className="fa-solid fa-plane" style={{color: "#6aade3", fontSize: "50px" }}></i>

                    <div className="logo-text">
                        <h2>Indian <span>Airport</span></h2>
                        <p>Fly Safe · Fly Better</p>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="nav-links">
                      <NavLink to="/registeration" end>
                        {/* <i className="fas fa-home"></i> */}
                        <span>Register</span>
                    </NavLink>

                      <NavLink to="/login" end>
                        {/* <i className="fas fa-home"></i> */}
                        <span>Login</span>
                    </NavLink>



                    <NavLink to="/" end>
                        <i className="fas fa-home"></i>
                        <span>Home</span>
                    </NavLink>

                    <NavLink to="/about">
                        <i className="fas fa-info-circle"></i>
                        <span>About</span>
                    </NavLink>

                    <NavLink to="/services">
                        <i className="fas fa-concierge-bell"></i>
                        <span>Services</span>
                    </NavLink>

                    <NavLink to="/contact">
                        <i className="fas fa-envelope"></i>
                        <span>Contact</span>
                    </NavLink>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;