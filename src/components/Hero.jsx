import React, { useEffect, useRef } from 'react';
import './Hero.css';

// ─── Particle System ────────────────────────────────
function initParticles(canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  const resize = () => {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  class P {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.38;
      this.vy = (Math.random() - 0.5) * 0.38;
      this.r  = Math.random() * 1.6 + 0.3;
      this.a  = Math.random() * 0.45 + 0.08;
      this.c  = Math.random() > 0.55 ? '#00ffff' : '#8b5cf6';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.a;
      ctx.fillStyle   = this.c;
      ctx.shadowBlur  = 10;
      ctx.shadowColor = this.c;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new P());

  let raf;
  const loop = () => {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 110) {
          ctx.save();
          ctx.globalAlpha = (1 - d / 110) * 0.1;
          ctx.strokeStyle = '#00ffff';
          ctx.lineWidth   = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
      particles[i].update();
      particles[i].draw();
    }
    raf = requestAnimationFrame(loop);
  };
  loop();
  return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
}

// ─── Wave System ────────────────────────────────────
function initWave(canvas) {
  const ctx = canvas.getContext('2d');
  let W, H;
  const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
  resize();
  window.addEventListener('resize', resize);

  let t = 0, raf;
  const loop = () => {
    ctx.clearRect(0, 0, W, H);
    const waves = [
      { amp: 28, freq: 0.008, speed: 0.018, color: 'rgba(0,255,255,0.04)', y: H * 0.5 },
      { amp: 18, freq: 0.012, speed: 0.025, color: 'rgba(139,92,246,0.04)', y: H * 0.6 },
      { amp: 22, freq: 0.006, speed: 0.012, color: 'rgba(244,114,182,0.025)', y: H * 0.4 },
    ];
    waves.forEach(w => {
      ctx.beginPath();
      ctx.moveTo(0, w.y);
      for (let x = 0; x <= W; x += 4) {
        const y = w.y + Math.sin(x * w.freq + t * w.speed * 60) * w.amp
                      + Math.sin(x * w.freq * 2.1 + t * w.speed * 40) * (w.amp * 0.4);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fillStyle = w.color;
      ctx.fill();
    });
    t++;
    raf = requestAnimationFrame(loop);
  };
  loop();
  return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
}

// ─── Hero Component ─────────────────────────────────
export default function Hero() {
  const particleRef = useRef(null);
  const waveRef     = useRef(null);

  useEffect(() => {
    const cleanP = initParticles(particleRef.current);
    const cleanW = initWave(waveRef.current);
    return () => { cleanP(); cleanW(); };
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas ref={waveRef}    className="hero-canvas hero-canvas--wave" />
      <canvas ref={particleRef} className="hero-canvas hero-canvas--particle" />

      {/* Blueprint grid */}
      <div className="hero-grid" />

      {/* Floating orbs */}
      <div className="orb orb--teal" />
      <div className="orb orb--purple" />

      {/* Orbit rings */}
      <div className="orbit-wrap" aria-hidden="true">
        <div className="orbit-ring orbit-ring--1"><div className="orbit-dot" /></div>
        <div className="orbit-ring orbit-ring--2" />
        <div className="orbit-ring orbit-ring--3" />
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Autonomous Materials Innovation
        </div>

        <h1 className="hero-title">
          Discovery to Scale
          <br />
          <span className="hero-title-accent">(D2S) Lab</span>
        </h1>

        <p className="hero-sub">
          Autonomous Discovery and Validation of Manufacturing
          Scale-up for Advanced Materials
        </p>

        <div className="hero-cta-row">
          <a href="#mission" className="btn btn--primary">Explore Our Work</a>
          <a href="#contact" className="btn btn--glass">Get In Touch</a>
        </div>
      </div>

      {/* Feature cards */}
      <div className="hero-cards">
        {[
          {
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            ),
            title: 'Modeling',
            desc:  'Multi-scale simulations bridging length and time scales',
            delay: 0,
          },
          {
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ),
            title: 'Validation',
            desc:  'AI-driven search to identify promising candidates',
            delay: 0.15,
          },
          {
            icon: (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            ),
            title: 'Scale-Up',
            desc:  'Robotic fabrication for real-world testing',
            delay: 0.3,
          },
        ].map(({ icon, title, desc, delay }) => (
          <div
            key={title}
            className="glass-card hero-card"
            style={{ animationDelay: `${0.9 + delay}s` }}
          >
            <div className="hero-card-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <a href="#mission" className="scroll-indicator" aria-label="Scroll down">
        <span className="scroll-label">Scroll</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
      </a>
    </section>
  );
}
