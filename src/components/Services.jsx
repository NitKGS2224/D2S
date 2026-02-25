import React, { useEffect, useRef } from 'react';
import './Services.css';

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
      </svg>
    ),
    tag: 'Phase 01',
    title: 'Discovery',
    desc: 'AI-driven search and screening to rapidly identify promising materials from vast design spaces using graph neural networks and Bayesian optimization.',
    features: ['Graph neural networks', 'Bayesian optimization', 'High-throughput screening'],
    href: '#rd',
    color: 'teal',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
      </svg>
    ),
    tag: 'Phase 02',
    title: 'Scale-Up',
    desc: 'Robot-assisted fabrication and validation for manufacturing readiness. Closed-loop synthesis systems that iterate autonomously until specs are met.',
    features: ['Robotic synthesis pods', 'Closed-loop feedback', 'TRL 4→7 acceleration'],
    href: '#rd',
    color: 'purple',
    featured: true,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-8.038 0l-2.387.477a2 2 0 00-1.022.547M12 12a4 4 0 100-8 4 4 0 000 8z"/>
      </svg>
    ),
    tag: 'Our People',
    title: 'Expert Team',
    desc: 'PhD scientists and technicians with deep experience in synthesis, characterization, and automation — spanning chemistry, physics, and engineering.',
    features: ['Multidisciplinary PhDs', 'Industry partnerships', 'Global collaborators'],
    href: '#team',
    color: 'pink',
  },
];

export default function Services() {
  useEffect(() => {
    const els = document.querySelectorAll('.svc-card');
    const io  = new IntersectionObserver(
      entries => entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 120);
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.1 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section services-section" id="services">
      {/* Background effect */}
      <div className="services-bg" />

      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">What We Do</span>
          <h2 className="section-title">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="section-sub">
            From first principles to factory floor — a fully integrated
            materials innovation platform built for speed and reliability.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map(({ icon, tag, title, desc, features, href, color, featured }) => (
            <div
              className={`glass-card svc-card svc-card--${color} ${featured ? 'svc-card--featured' : ''}`}
              key={title}
            >
              {featured && <div className="svc-featured-badge">Most Requested</div>}
              <div className="svc-top">
                <div className={`svc-icon svc-icon--${color}`}>{icon}</div>
                <span className={`svc-tag svc-tag--${color}`}>{tag}</span>
              </div>
              <h3 className="svc-title">{title}</h3>
              <p className="svc-desc">{desc}</p>
              <ul className="svc-features">
                {features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <a href={href} className={`svc-link svc-link--${color}`}>
                Learn More
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA band */}
        <div className="services-cta reveal">
          <div className="services-cta-inner glass-card">
            <div className="services-cta-text">
              <h3>Ready to accelerate your materials research?</h3>
              <p>Join leading institutions already using D2S Lab's platform to cut discovery time by 10×.</p>
            </div>
            <div className="services-cta-actions">
              <a href="#contact" className="btn btn--primary">Start a Collaboration</a>
              <a href="#rd" className="btn btn--glass">View Research</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
