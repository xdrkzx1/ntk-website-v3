import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <Link to="/" className="brand-logo footer-logo">
                        <div className="logo-icon">N</div>
                        <span>Noshtek</span>
                    </Link>
                    <p className="footer-desc">
                        Boutique AI & SAP financial transformation consultancy. Helping enterprise CFOs automate processes and gain deeper insights.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-btn"><Linkedin size={20} /></a>
                        <a href="#" className="social-btn"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-group">
                    <h4 className="footer-heading">Services</h4>
                    <ul className="footer-list">
                        <li><Link to="/solutions#finance">S/4HANA Finance</Link></li>
                        <li><Link to="/solutions#ai">AI & Analytics</Link></li>
                        <li><Link to="/solutions#billing">Billing & Revenue</Link></li>
                        <li><Link to="/solutions#risk">Risk & Compliance</Link></li>
                    </ul>
                </div>

                <div className="footer-group">
                    <h4 className="footer-heading">Industries</h4>
                    <ul className="footer-list">
                        <li><Link to="/industries/utilities">Utilities</Link></li>
                        <li><Link to="/industries/telecom">Telecommunications</Link></li>
                        <li><Link to="/industries/insurance">Insurance</Link></li>
                    </ul>
                </div>

                <div className="footer-group">
                    <h4 className="footer-heading">Contact Us</h4>
                    <ul className="footer-list contact-list">
                        <li><MapPin size={18} className="text-secondary" /> <span>Global Headquarters, USA</span></li>
                        <li><Phone size={18} className="text-secondary" /> <span>+1 (800) 123-NOSH</span></li>
                        <li><Mail size={18} className="text-secondary" /> <span>contact@noshtek.com</span></li>
                    </ul>
                </div>
            </div>
            <div className="container footer-bottom">
                <p>&copy; {new Date().getFullYear()} Noshtek. All rights reserved. <span className="footer-badges">SAP Partner Edge Silver | Convista Group</span></p>
                <div className="footer-legal">
                    <Link to="/privacy">Privacy Policy</Link>
                    <Link to="/terms">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
