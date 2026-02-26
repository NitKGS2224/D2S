import React from 'react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Glow top edge */}
      <div className="footer-glow" />

      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#hero" className="footer-logo">
              <span className="logo-d2s">D2S</span>
              <span className="logo-lab">LAB</span>
            </a>
            <p className="footer-tagline">
              Autonomous Discovery and Validation of Manufacturing Scale-up for Advanced Materials
            </p>
            <div className="footer-socials">
              {['LinkedIn', 'ResearchGate', 'GitHub'].map(s => (
                <a key={s} href="#" className="social-link">{s}</a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links">
              {['About', 'R&D', 'Team', 'News', 'Careers', 'Contact'].map(l => (
                <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Research */}
          <div className="footer-col">
            <h4 className="footer-col-title">Research Areas</h4>
            <ul className="footer-links">
              {['Multi-Scale Modeling', 'Materials Informatics', 'Autonomous Fabrication', 'Validation & Testing', 'Scale-Up Engineering'].map(l => (
                <li key={l}><a href="#rd">{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact</h4>
            <div className="footer-contact">
              <p>Interested in collaboration?</p>
              <a href="#contact" className="btn btn--primary footer-cta">Get In Touch</a>
              <div className="footer-contact-info">
                <span>📍 Advanced Materials Research Center</span>
                <span>✉️ hello@d2slab.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} D2S Lab. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Use</a>
            <a href="#accessibility">Accessibility</a>
          </div>
          <span className="footer-version">v2.0 · Built with precision</span>
        </div>
      </div>
    </footer>
  );
}
