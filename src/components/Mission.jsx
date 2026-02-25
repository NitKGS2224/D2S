import React, { useEffect, useRef } from 'react';
import './Mission.css';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const io  = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Mission() {
  useReveal();

  return (
    <section className="section section--alt" id="mission">
      <div className="container">
        {/* Section header */}
        <div className="section-header reveal">
          <span className="section-tag">Who We Are</span>
          <h2 className="section-title">
            Driving the Future of <span className="text-gradient">Materials Science</span>
          </h2>
          <p className="section-sub">
            We bridge the gap between laboratory discovery and industrial scale — combining AI, robotics,
            and multi-scale modeling into one seamless innovation engine.
          </p>
        </div>

        {/* Mission / Vision cards */}
        <div className="mv-grid">
          <div className="glass-card mv-card reveal-left">
            <div className="mv-accent mv-accent--teal" />
            <div className="mv-icon mv-icon--teal">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 2a14.5 14.5 0 000 20 14.5 14.5 0 000-20M2 12h20"/>
              </svg>
            </div>
            <div className="mv-label">Mission</div>
            <h3>Our Mission</h3>
            <p>
              To accelerate materials discovery and scale-up by integrating modeling, AI, robotics, testing,
              and manufacturing readiness into one seamless innovation pipeline.
            </p>
            <ul className="mv-list">
              <li>AI-driven candidate screening</li>
              <li>Automated synthesis & testing</li>
              <li>Closed-loop optimization</li>
            </ul>
          </div>

          <div className="glass-card mv-card reveal-right">
            <div className="mv-accent mv-accent--purple" />
            <div className="mv-icon mv-icon--purple">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
            </div>
            <div className="mv-label mv-label--purple">Vision</div>
            <h3>Our Vision</h3>
            <p>
              To shape a future where advanced materials move rapidly from discovery to deployment,
              enabling breakthrough technologies and scalable real-world impact.
            </p>
            <ul className="mv-list">
              <li>10× faster time to market</li>
              <li>Manufacturing-ready outputs</li>
              <li>Global research partnerships</li>
            </ul>
          </div>
        </div>

        {/* Pillars row */}
        <div className="pillars reveal">
          {[
            { num: '01', title: 'Discover',    desc: 'AI screens vast design spaces' },
            { num: '02', title: 'Synthesize',  desc: 'Robots fabricate and iterate' },
            { num: '03', title: 'Validate',    desc: 'Automated testing & analysis' },
            { num: '04', title: 'Scale',       desc: 'Manufacturing-ready transfer' },
          ].map(({ num, title, desc }) => (
            <div className="pillar" key={num}>
              <span className="pillar-num">{num}</span>
              <h4 className="pillar-title">{title}</h4>
              <p className="pillar-desc">{desc}</p>
              <div className="pillar-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
