import React, { useEffect, useRef, useState } from "react";
import "./Home.css";

export default function EmpireHome() {
  const heroImages = [
    "/assets/factory.jpg",
    "/assets/factory.jpg",
    "/assets/factory.jpg",
  ];

  const [currentHero, setCurrentHero] = useState(0);
  const [showTagline, setShowTagline] = useState(true);
  const heroRef = useRef(null);

  // --- START: Stats count-up ---
  const statsRef = useRef(null);
  const statsTarget = [70, 7, 14];
  const [counts, setCounts] = useState([0, 0, 0]);
  const animationDuration = 2000; // ms

  useEffect(() => {
    let rafId = null;
    let startTime = null;

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / animationDuration, 1);
      const next = statsTarget.map((t) => Math.floor(t * progress));
      setCounts(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            rafId = requestAnimationFrame(animate);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) observer.observe(statsRef.current);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect && observer.disconnect();
    };
  }, []); // run once
  // --- END: Stats count-up ---

  // Reveal on scroll (adds .in-view to elements with .reveal)
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.15 }
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const heroInterval = setInterval(() => {
      setCurrentHero((s) => (s + 1) % heroImages.length);
    }, 5000);

    const tagInterval = setInterval(() => {
      setShowTagline(false);
      setTimeout(() => setShowTagline(true), 600);
    }, 3600);

    return () => {
      clearInterval(heroInterval);
      clearInterval(tagInterval);
    };
  }, []);

  return (
    <div className="empire-container">
      {/* NAVIGATION BAR */}
      <nav className="navbar">
        <div className="navbar-top">
          <div className="navbar-top-container">
            <div className="navbar-top-links">
              <a href="/csr" className="top-link">CSR</a>
              <a href="/blog" className="top-link">Blog</a>
            </div>
            <div className="navbar-social">
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="navbar-main">
          <div className="navbar-container">
            <div className="navbar-logo">
              <img src="/assets/logo.png" alt="Empire Teas Logo" />
            </div>
            
            <div className="navbar-menu">
              <a href="/" className="nav-link active">HOME</a>
              <a href="/about" className="nav-link">ABOUT</a>
              <div className="nav-dropdown">
                <a href="/brands" className="nav-link">BRANDS ▼</a>
              </div>
              <div className="nav-dropdown">
                <a href="/services" className="nav-link">SERVICES ▼</a>
              </div>
              <a href="/certifications" className="nav-link">CERTIFICATIONS</a>
              <a href="/careers" className="nav-link">CAREERS</a>
              <a href="/news" className="nav-link">NEWS & EVENTS</a>
              <a href="/faq" className="nav-link">FAQ</a>
            </div>

            <div className="navbar-right">
              <a href="/contact" className="btn-inquire">INQUIRE NOW</a>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="hero">
        <div className="hero-background">
          <video
            src="https://assets.mixkit.co/videos/preview/mixkit-tea-field-aerial-view-4430-large.mp4"
            ref={heroRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="hero-video"
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-content reveal">
          <p className="hero-subtitle">PREMIUM TEA EXPORTER IN SRI LANKA</p>
          <h1 className="hero-title">WE BELIEVE IN PERFECTION<br/>IN THE ART OF TEA</h1>
          <div className="hero-buttons">
            <a href="#services" className="btn-hero">EXPLORE OUR SERVICES</a>
          </div>
          <button className="btn-video-play">
            <span className="play-icon">▶</span>
            WATCH CORPORATE VIDEO
          </button>
        </div>
      </header>

      {/* WHAT WE OFFER SECTION */}
      <main>
        <section id="about" className="section about">
          <div className="about-header">
            <div className="tea-leaf-decoration">🍃</div>
            <p className="section-welcome">WELCOME TO EMPIRE TEAS</p>
            <h2>WHAT WE OFFER</h2>
          </div>
          
          <div className="about-description">
            <p>
              With deep knowledge of taste, tradition, and market needs, we specialize in
              sourcing, blending, and crafting custom teas. From bulk supply to private-label
              solutions and global brands, we deliver with reliability, integrity, and excellence.
            </p>
            <p>
              Empire Teas proudly presents Hyson, Thurson, and Akina—globally recognized
              brands offering premium Ceylon and African-origin teas. Each blend is packed in
              innovative, high-quality packaging to ensure freshness and appeal to modern tea
              lovers worldwide.
            </p>
          </div>

          {/* Service Cards with Images */}
          <div className="service-image-grid">
            <div className="service-image-card reveal">
              <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80" alt="Our Brands" loading="lazy" />
              <div className="service-overlay">
                <p className="service-description">Hyson, Thurson, Akina & Ceylon Wild Harvest—blends rooted in heritage, crafted for tea lovers.</p>
                <hr className="service-divider" />
                <div className="service-footer">
                  <button className="service-arrow">→</button>
                  <h3>Our Brands</h3>
                </div>
              </div>
            </div>
            <div className="service-image-card reveal">
              <img src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80" alt="Private Labels" loading="lazy" />
              <div className="service-overlay">
                <p className="service-description">Custom teas and packaging—crafted to your vision, delivered with quality and global reach.</p>
                <hr className="service-divider" />
                <div className="service-footer">
                  <button className="service-arrow">→</button>
                  <h3>Private Labels</h3>
                </div>
              </div>
            </div>
            <div className="service-image-card reveal">
              <img src="https://domf5oio6qrcr.cloudfront.net/medialibrary/8468/Tea.jpg" alt="Bulk Teas" loading="lazy" />
              <div className="service-overlay">
                <p className="service-description">Bulk teas, expertly sourced and graded—trusted by brands for quality, scale, and consistency.</p>
                <hr className="service-divider" />
                <div className="service-footer">
                  <button className="service-arrow">→</button>
                  <h3>Bulk Teas</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* A WORLD OF FLAVOR SECTION */}
        <section id="flavor" className="section flavor">
          <div className="flavor-header">
            <p className="section-welcome">WE'VE GOT IT ALL COVERED</p>
            <h2>A WORLD OF FLAVOR</h2>
          </div>
          
          <p className="flavor-description">
            We are committed to creating memorable tea experiences worldwide. With a growing
            international presence, we pride ourselves on exceeding customer expectations
            and building unwavering partnerships while ensuring that each cup brewed is a
            perfect blend of tradition, innovation, and flavor.
          </p>

          {/* Stats Section */}
          <div className="stats reveal" ref={statsRef} role="list" aria-label="Company statistics">
            <div role="listitem" className="stat-item">
              {/* <div className="stat-icon">🌍</div> */}
              <h3 className="stat-label">GLOBAL REACH</h3>
              <div className="stat-number">{counts[0]}+</div>
              <p className="stat-desc">Our Teas Reach Nearly<br/>70+ Countries.</p>
            </div>
            <div role="listitem" className="stat-item">
              {/* <div className="stat-icon">🍵</div> */}
              <h3 className="stat-label">CUPS OF TEA</h3>
              <div className="stat-number">{counts[1]}B+</div>
              <p className="stat-desc">7 Billion Cups Of Tea</p>
            </div>
            <div role="listitem" className="stat-item">
              {/* <div className="stat-icon">�</div> */}
              <h3 className="stat-label">ANNUAL EXPORTS</h3>
              <div className="stat-number">{counts[2]}M+</div>
              <p className="stat-desc">14 Million Kgs Exported<br/>Annually.</p>
            </div>
          </div>

          <div className="action-buttons">
            <a href="/about" className="btn-dark">ABOUT EMPIRE TEAS</a>
            <a href="/services" className="btn-outline-dark">EXPLORE OUR SERVICES</a>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section className="section certifications">
          <div className="cert-header">
            <h2>WE ARE CONTINUOUSLY ENSURING OUR SELF-WORK TOWARDS QS DIRECTION</h2>
          </div>
          <p className="cert-intro">
            At Empire Teas, we align our practices with global standards in quality, safety,
            sustainability, and ethics. Our certified processes ensure every cup meets the
            highest benchmarks of purity, consistency, and trust.
          </p>
          
          <div className="certs-grid reveal">
            <div className="cert-item">
              <div className="cert-logo">
                <img src="https://www.pureceylontea.com/wp-content/uploads/2020/09/ceylon-tea-logo.png" alt="Ceylon Tea Logo" loading="lazy" />
              </div>
              <p className="cert-label">LION LOGO</p>
            </div>
            <div className="cert-item">
              <div className="cert-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/IFS_Food_logo.svg/1200px-IFS_Food_logo.svg.png" alt="IFS Food" loading="lazy" />
              </div>
              <p className="cert-label">IFS</p>
            </div>
            <div className="cert-item">
              <div className="cert-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/BRC_Global_Standards_logo.svg/1200px-BRC_Global_Standards_logo.svg.png" alt="BRCGS" loading="lazy" />
              </div>
              <p className="cert-label">BRCGS</p>
            </div>
            <div className="cert-item">
              <div className="cert-logo">
                <img src="https://www.fssc.com/wp-content/uploads/2023/04/FSSC-22000-Logo.png" alt="FSSC 22000" loading="lazy" />
              </div>
              <p className="cert-label">FSSC 22000</p>
            </div>
            <div className="cert-item">
              <div className="cert-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/ISO_9001_logo.svg/1200px-ISO_9001_logo.svg.png" alt="ISO 9001" loading="lazy" />
              </div>
              <p className="cert-label">ISO 9001:2025</p>
            </div>
            <div className="cert-item">
              <div className="cert-logo">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/US-FDA-Logo.svg/1200px-US-FDA-Logo.svg.png" alt="FDA" loading="lazy" />
              </div>
              <p className="cert-label">FDA</p>
            </div>
            {/* <div className="cert-item">
              <div className="cert-logo">
                <img src="https://www.gmp-compliance.org/files/images/logo_gmp.png" alt="GMP" loading="lazy" />
              </div>
              <p className="cert-label">GMP</p>
            </div> */}
          </div>
        </section>

        {/* OUR STRENGTHS SECTION */}
        <section className="section strengths">
          <div className="strengths-header">
            <div className="tea-leaf-decoration">🍃</div>
            <p className="section-welcome">DISCOVER EMPIRE TEAS</p>
            <h2>OUR STRENGTHS</h2>
          </div>
          
          <div className="strength-grid">
            <div className="strength-card reveal">
              <div className="strength-icon-wrapper">
                <svg className="strength-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M32 8L40 24H24L32 8Z M16 24L24 40H40L48 24 M32 40V56 M24 56H40"/>
                </svg>
              </div>
              <h4>Rooted in Heritage, Refined Through Generations</h4>
              <p>Three generations of tea mastery shape our blends—crafted with tradition, passion, and deep expertise.</p>
            </div>
            <div className="strength-card reveal">
              <div className="strength-icon-wrapper">
                <svg className="strength-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="32" cy="20" r="8"/>
                  <path d="M20 56C20 46 25 40 32 40C39 40 44 46 44 56"/>
                  <circle cx="18" cy="24" r="6"/>
                  <path d="M10 52C10 44 13 40 18 40"/>
                  <circle cx="46" cy="24" r="6"/>
                  <path d="M54 52C54 44 51 40 46 40"/>
                </svg>
              </div>
              <h4>Expert Team of Tea Connoisseurs</h4>
              <p>Our skilled team handles every stage—from sourcing to market—with precision, care, and a focus on quality.</p>
            </div>
            <div className="strength-card reveal">
              <div className="strength-icon-wrapper">
                <svg className="strength-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="12" y="28" width="40" height="28" rx="2"/>
                  <path d="M20 28V16C20 12 24 8 32 8C40 8 44 12 44 16V28"/>
                  <line x1="32" y1="38" x2="32" y2="46"/>
                  <circle cx="32" cy="42" r="3"/>
                </svg>
              </div>
              <h4>Modern Infrastructures</h4>
              <p>Equipped with advanced technology, our facility ensures efficiency, consistency, and world-class production.</p>
            </div>
            <div className="strength-card reveal">
              <div className="strength-icon-wrapper">
                <svg className="strength-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="12" y="12" width="40" height="40" rx="2"/>
                  <line x1="20" y1="24" x2="44" y2="24"/>
                  <line x1="20" y1="32" x2="44" y2="32"/>
                  <line x1="20" y1="40" x2="36" y2="40"/>
                </svg>
              </div>
              <h4>Comprehensive Tea Solutions</h4>
              <p>We deliver end-to-end tea services, from custom blends to global-ready packaging, tailored to market needs.</p>
            </div>
            <div className="strength-card reveal">
              <div className="strength-icon-wrapper">
                <svg className="strength-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="32" cy="32" r="20"/>
                  <path d="M22 32L28 38L42 24"/>
                </svg>
              </div>
              <h4>Quality Assurance & Certification</h4>
              <p>Every blend meets the highest standards of quality, sustainability, and ethical sourcing—guaranteed.</p>
            </div>
            <div className="strength-card reveal">
              <div className="strength-icon-wrapper">
                <svg className="strength-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M32 12C20 12 12 20 12 32C12 44 32 56 32 56C32 56 52 44 52 32C52 20 44 12 32 12Z"/>
                  <circle cx="32" cy="28" r="6"/>
                </svg>
              </div>
              <h4>Empowering Communities</h4>
              <p>We support plantation families, focusing on children's education through impactful, long-term initiatives.</p>
            </div>
          </div>
        </section>

        {/* NEWS & INSIGHTS SECTION */}
        <section className="section news-insights">
          <div className="news-container-v2">
            <div className="news-header-text">
              <p className="section-tag-blue">STAY UPDATED</p>
              <h2>NEWS & INSIGHTS</h2>
              <p className="news-subtitle">Curious to know what's brewing at Empire Teas? Stay up-to-date with the latest happenings, company milestones, new product launches, industry trends & more.</p>
              <div className="news-nav-arrows">
                <button className="news-arrow-btn" aria-label="Previous news">←</button>
                <button className="news-arrow-btn" aria-label="Next news">→</button>
              </div>
            </div>

            <div className="news-grid-v2">
              <div className="news-card-v2 reveal">
                <img src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&q=80" alt="Empire Teas in Sri Lankan Media" loading="lazy" />
                <div className="news-card-content">
                  <h3>Empire Teas in Sri Lankan Media: Celebrating 25 Years of Global Success</h3>
                  <div className="news-card-footer">
                    <div className="news-date">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      <span>August 22, 2025</span>
                    </div>
                    <button className="news-arrow-circle" aria-label="Read more">→</button>
                  </div>
                </div>
              </div>
              <div className="news-card-v2 reveal">
                <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80" alt="25 Years of Empire Teas" loading="lazy" />
                <div className="news-card-content">
                  <h3>25 Years of Empire Teas: A Journey of Passion, Purpose, and Authentic Ceylon Tea</h3>
                  <div className="news-card-footer">
                    <div className="news-date">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      <span>August 5, 2025</span>
                    </div>
                    <button className="news-arrow-circle" aria-label="Read more">→</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CSR SECTION */}
        <section className="section csr-v2">
          <div className="csr-decorations">
            <div className="csr-decor-left">
              <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80" alt="Tea cup decoration" className="tea-cup-decor" />
            </div>
            <div className="csr-decor-right">
              <img src="https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80" alt="Tea leaves decoration" className="tea-leaves-decor" />
            </div>
          </div>
          
          <div className="csr-header-v2">
            <div className="tea-leaf-small">🍃</div>
            <p className="csr-tag">CORPORATE SOCIAL RESPONSIBILITY</p>
            <h2>EMPOWERING COMMUNITIES &<br/>ENRICHING FUTURES</h2>
          </div>
          
          <div className="csr-container">
            <div className="csr-card-featured reveal">
              <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80" alt="Project at Sri Rajasinghe College" loading="lazy" />
              <div className="csr-card-overlay">
                <div className="csr-nav-arrows">
                  <button className="csr-arrow-btn" aria-label="Previous">←</button>
                  <button className="csr-arrow-btn" aria-label="Next">→</button>
                </div>
              </div>
            </div>
            
            <div className="csr-content-area">
              <h3>Project at Sri Rajasinghe College, Kotikawaththa</h3>
              <p>At Empire Teas, we believe that every child deserves access to clean, safe, and dignified sanitation facilities. Good hygiene is essential not just for health, but for building confidence and ensuring uninterrupted education.</p>
              <a href="/csr/sri-rajasinghe" className="btn-csr-discover">DISCOVER MORE</a>
            </div>
          </div>
        </section>

        {/* OUR TEAM SECTION */}
        <section className="section our-team">
          <div className="team-decorations">
            <div className="team-decor-left"></div>
            <div className="team-decor-right"></div>
          </div>
          
          <div className="team-content-wrapper">
            <div className="team-image-container reveal">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80" alt="Empire Teas Management Team" loading="lazy" />
              <div className="team-logo-overlay">
                {/* <img src="/assets/logo.png" alt="Empire Teas Logo" className="team-logo" /> */}
              </div>
            </div>
            
            <div className="team-text-content">
              <h2>OUR TEAM, OUR STRENGTH</h2>
              <p>Our management team is a diverse group of highly experienced and qualified professionals, each bringing expertise from various fields. United by a shared vision and passion for excellence, they drive Empire Teas forward with dedication, skill, and a commitment to delivering the best in every sip.</p>
            </div>
          </div>
        </section>

        {/* CAREERS SECTION */}
        <section className="section careers-v2">
          <div className="careers-background">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80" alt="Empire Teas Office" loading="lazy" />
            <div className="careers-overlay"></div>
          </div>
          
          <div className="careers-content">
            <div className="careers-brand-logos">
              {/* <div className="brand-logo-item">
                <img src="https://via.placeholder.com/80x40/ff0000/ffffff?text=HYSON" alt="Hyson" />
              </div>
              <div className="brand-logo-item">
                <img src="https://via.placeholder.com/100x50/4169E1/ffffff?text=THURSON" alt="Thurson" />
              </div> */}
            </div>
            
            <p className="careers-label">CAREERS</p>
            <h2>LIFE AT EMPIRE TEAS</h2>
            <p className="careers-description">Join the Empire Teas family. See what's brewing in careers.</p>
            <a href="/careers" className="btn-careers-explore">EXPLORE OPEN POSITIONS</a>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="section contact-v2">
          <div className="contact-decorations">
            <div className="contact-decor-top-left"></div>
            <div className="contact-decor-bottom-left"></div>
            <div className="contact-decor-top-right">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
                <path d="M150 50 Q175 75 150 100 Q125 125 100 100 Q75 75 50 100" stroke="#8b7355" strokeWidth="1" opacity="0.3"/>
              </svg>
            </div>
          </div>
          
          <div className="contact-container-v2">
            <div className="contact-image-area reveal">
              <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80" alt="Tea with lemon and mobile" loading="lazy" />
            </div>
            
            <div className="contact-content-area">
              <div className="tea-leaf-accent">🍃</div>
              <p className="contact-label">CONTACT</p>
              <h2>CONNECT WITH US</h2>
              <p className="contact-text">We're here to assist with any questions about our brands, teas, services, or how we can support your business. Reach out—our team is ready to help.</p>
              <a href="/contact" className="btn-contact-inquire">INQUIRE NOW</a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer-v2">
        <div className="footer-content-v2">
          <div className="footer-column">
            <h4>CONTACT</h4>
            <p className="footer-address">
              Empire Teas (Pvt) Ltd,<br/>
              190/1 Siri Sumana Mawatha,<br/>
              Kelanimulla, Angoda,<br/>
              Sri Lanka.<br/>
              TC/E/PR/1144/611
            </p>
            <a href="https://maps.google.com/maps" className="footer-directions" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              Get Directions
            </a>
            <div className="footer-contact-details">
              <p><strong>PHONE</strong> : <a href="tel:+94112549001">(+94) 011-2549001</a></p>
              <p><strong>FAX</strong> : (+94) 011-2549000</p>
              <p><strong>EMAIL</strong> : <a href="mailto:info@empire.lk">info@empire.lk</a></p>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>BUSINESS HOURS</h4>
            <div className="footer-hours">
              <p><strong>09:00 A.M. TO 5:00 P.M.</strong><br/>Monday to Friday</p>
              <p><strong>09:00 A.M. TO 2:00 P.M.</strong><br/>Alternate Saturdays</p>
            </div>
            
            <h4 className="footer-social-title">FOLLOW US</h4>
            <div className="footer-social-icons">
              <a href="https://www.facebook.com/EmpireTeasSL" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/empire_teas/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/empire-teas-pvt-ltd" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>QUICK LINKS</h4>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/certifications">Certifications</a>
            <a href="/careers">Careers</a>
            <a href="/faq">FAQ</a>
            <a href="/news">News & Events</a>
            <a href="/blog">Blog</a>
            <a href="/contact">Contact</a>
          </div>
          
          <div className="footer-column">
            <h4>EMPIRE GROUP</h4>
            <a href="#">Tea Avenue</a>
            <a href="#">Empire Kenya</a>
            <a href="#">Empire Netherlands</a>
            <a href="#">Empire Shanghai</a>
            <a href="#">Empire Spain</a>
            
            <h4 className="footer-brands-title">EMPIRE BRANDS</h4>
            <a href="#">Thurson Teas</a>
            <a href="#">Thurson Teas Poland</a>
            <a href="#">Hyson Teas</a>
            <a href="#">Akina Teas</a>
          </div>
        </div>
        
        <div className="footer-bottom-v2">
          <div className="footer-bottom-content">
            <p>© 2025 Empire Teas. All Rights Reserved.</p>
            <div className="footer-bottom-links">
              <a href="/sitemap">Sitemap</a>
              <span className="separator">|</span>
              <a href="/privacy-policy">Privacy Policy</a>
            </div>
            <p className="footer-powered">Powered by Artrivo (PVT) Ltd</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
