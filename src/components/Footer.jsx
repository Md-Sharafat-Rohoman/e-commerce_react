import React from 'react';

const Footer = () => {
    return (
        <footer className="footer-container">
            <div className="footer-content">

                <div className="footer-section">
                    <h2 className="footer-logo">ShopHub</h2>
                    <p className="footer-description">
                        Your one-stop destination for the best tech gadgets and accessories at affordable prices.
                    </p>
                </div>

                <div className="footer-section">
                    <h3 className="section-title">Quick Links</h3>
                    <ul className="footer-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/cart">Cart</a></li>
                        <li><a href="/login">Login</a></li>
                        <li><a href="/signup">Signup</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3 className="section-title">Contact Us</h3>
                    <p className="contact-item">Email: sharafat508e@gmail.com</p>
                    <p className="contact-item">Phone: +880 1615879508</p>
                    <p className="contact-item">Address: Lakshmipur, Bangladesh</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} ShopHub. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;