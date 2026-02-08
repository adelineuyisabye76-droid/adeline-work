import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="dashboard-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <p><Mail size={16} /> info@gardenadmin.com</p>
                    <p><Phone size={16} /> +1 (234) 567-890</p>
                    <p><MapPin size={16} /> 123 Green St, Botany City</p>
                </div>
                <div className="footer-section">
                    <h4>Follow Us</h4>
                    <div className="social-icons">
                        <a href="https://www.facebook.com/adeline.uyisabye.2025"><Facebook size={24} /></a>
                        <a href="#"><Instagram size={24} /></a>
                        <a href="#"><Twitter size={24} /></a>
                    </div>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <a href="/about">About Us</a>
                    <a href="/team">Our Team</a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 Garden Admin. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
