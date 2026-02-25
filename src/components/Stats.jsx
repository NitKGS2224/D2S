import React, { useEffect, useRef, useState } from 'react';
import './Stats.css';

const STATS = [
  { value: 10,  suffix: 'x',  label: 'Faster Discovery',    desc: 'vs traditional methods' },
  { value: 100, suffix: '%',  label: 'Integrated Pipeline', desc: 'end-to-end automation' },
  { value: 5,   suffix: '+',  label: 'Scale Disciplines',   desc: 'bridged seamlessly' },
  { value: 24,  suffix: '/7', label: 'Autonomous Pods',     desc: 'always-on fabrication' },
];

function Counter({ value, suffix, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = value / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, step);
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return <>{count}{suffix}</>;
}

export default function Stats() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={ref} id="stats">
      {/* Glow bar */}
      <div className="stats-glow-bar" />

      <div className="container">
        <div className="stats-inner">
          <div className="stats-label-col">
            <span className="section-tag">By the Numbers</span>
            <h2 className="stats-heading">
              Impact at<br />
              <span className="text-gradient">Every Scale</span>
            </h2>
          </div>

          <div className="stats-grid" id="stats-grid">
            {STATS.map(({ value, suffix, label, desc }, i) => (
              <div className="stat-item" key={label} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="stat-number">
                  <Counter value={value} suffix={suffix} isVisible={visible} />
                </div>
                <div className="stat-label">{label}</div>
                <div className="stat-desc">{desc}</div>
                <div className="stat-bar">
                  <div
                    className="stat-bar-fill"
                    style={{ width: visible ? '100%' : '0%', transitionDelay: `${0.4 + i * 0.15}s` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stats-glow-bar stats-glow-bar--bottom" />
    </section>
  );
}
