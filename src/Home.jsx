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
      {/* HERO SECTION */}
      <header className="hero">
        <div className="hero-background">
          {heroImages.map((src, i) => (
            <div
              key={i}
              className={`hero-slide ${i === currentHero ? "active" : ""}`}
              style={{ backgroundImage: `url(${src})` }}
            />
          ))}
          <video
            src="/assets/packaging.mp4"
            ref={heroRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/packaging.mp4"
            className="hero-video"
          />
          <div className="hero-overlay" />
        </div>

        <div className="hero-content reveal">
          <p className="hero-subtitle">PREMIUM TEA EXPORTER IN SRI LANKA</p>
          <h1 className="hero-title">WE BELIEVE IN PERFECTION IN THE ART OF TEA</h1>
          <div className="hero-buttons">
            <a href="#services" className="btn-primary">EXPLORE OUR SERVICES</a>
            <button className="btn-video">WATCH CORPORATE VIDEO</button>
          </div>
        </div>
      </header>

      {/* WHAT WE OFFER SECTION */}
      <main>
        <section id="about" className="section about">
          <div className="section-header">
            <h2>WHAT WE OFFER</h2>
          </div>
          <div className="content-grid">
            <div>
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
            <img src="/assets/factory.jpg" alt="Tea products" loading="lazy" className="reveal" />
          </div>

          {/* Service Cards */}
          <div className="service-grid">
            <a href="/brands" className="service-card reveal">
              <div className="service-icon">🏷️</div>
              <h4>Our Brands</h4>
              <p>Hyson, Thurson, Akina & Ceylon Wild Harvest—blends rooted in heritage, crafted for tea lovers.</p>
            </a>
            <a href="/services/private-labels" className="service-card reveal">
              <div className="service-icon">📦</div>
              <h4>Private Labels</h4>
              <p>Custom teas and packaging—crafted to your vision, delivered with quality and global reach.</p>
            </a>
            <a href="/services/bulk-teas" className="service-card reveal">
              <div className="service-icon">☕</div>
              <h4>Bulk Teas</h4>
              <p>Bulk teas, expertly sourced and graded—trusted by brands for quality, scale, and consistency.</p>
            </a>
          </div>
        </section>

        {/* A WORLD OF FLAVOR SECTION */}
        <section id="flavor" className="section flavor">
          <div className="section-header">
            <h2>A WORLD OF FLAVOR</h2>
          </div>
          <div className="content-grid">
            <div>
              <p>
                We are committed to creating memorable tea experiences worldwide. With a growing
                international presence, we pride ourselves on exceeding customer expectations
                and building unwavering partnerships while ensuring that each cup brewed is a
                perfect blend of tradition, innovation, and flavor.
              </p>
            </div>
            <img src="/assets/factory.jpg" alt="Tea plantation" loading="lazy" className="reveal" />
          </div>

          {/* Stats Section */}
          <div className="stats reveal" ref={statsRef} role="list" aria-label="Company statistics">
            <div role="listitem" className="stat-item">
              <div className="stat-icon">🌍</div>
              <div className="number">{counts[0]}+</div>
              <div className="label">COUNTRIES</div>
              <p className="stat-desc">Our Teas Reach Nearly 70+ Countries.</p>
            </div>
            <div role="listitem" className="stat-item">
              <div className="stat-icon">🍵</div>
              <div className="number">{counts[1]}B+</div>
              <div className="label">CUPS OF TEA</div>
              <p className="stat-desc">7 Billion Cups Of Tea</p>
            </div>
            <div role="listitem" className="stat-item">
              <div className="stat-icon">📈</div>
              <div className="number">{counts[2]}M+</div>
              <div className="label">ANNUAL EXPORTS</div>
              <p className="stat-desc">14 Million Kgs Exported Annually.</p>
            </div>
          </div>

          <div className="action-buttons">
            <a href="/about" className="btn-outline">ABOUT EMPIRE TEAS</a>
            <a href="/services" className="btn-outline">EXPLORE OUR SERVICES</a>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section className="section certifications">
          <div className="section-header">
            <h2>WE ARE CONTINUOUSLY ENSURING OUR SELF-WORK TOWARDS QS DIRECTION</h2>
          </div>
          <p className="cert-intro">
            At Empire Teas, we align our practices with global standards in quality, safety,
            sustainability, and ethics. Our certified processes ensure every cup meets the
            highest benchmarks of purity, consistency, and trust.
          </p>
          
          <div className="certs reveal">
            <div className="cert-item">
              <img src="/assets/factory.jpg" alt="LION LOGO" loading="lazy" />
            </div>
            <div className="cert-item">
              <img src="/assets/factory.jpg" alt="IFS" loading="lazy" />
            </div>
            <div className="cert-item">
              <img src="/assets/factory.jpg" alt="BRCGS" loading="lazy" />
            </div>
            <div className="cert-item">
              <img src="/assets/factory.jpg" alt="FSSC 22000" loading="lazy" />
            </div>
            <div className="cert-item">
              <img src="/assets/factory.jpg" alt="ISO 9001:2025" loading="lazy" />
            </div>
            <div className="cert-item">
              <img src="/assets/factory.jpg" alt="FDA" loading="lazy" />
            </div>
            <div className="cert-item">
              <img src="/assets/factory.jpg" alt="GMP" loading="lazy" />
            </div>
          </div>
        </section>

        {/* OUR STRENGTHS SECTION */}
        <section className="section strengths">
          <div className="section-header">
            <h2>OUR STRENGTHS</h2>
          </div>
          
          <div className="strength-grid">
            <a href="/about" className="strength-card reveal">
              <div className="strength-icon">🏛️</div>
              <h4>Rooted in Heritage, Refined Through Generations</h4>
              <p>Three generations of tea mastery shape our blends—crafted with tradition, passion, and deep expertise.</p>
            </a>
            <a href="/about" className="strength-card reveal">
              <div className="strength-icon">👥</div>
              <h4>Expert Team of Tea Connoisseurs</h4>
              <p>Our skilled team handles every stage—from sourcing to market—with precision, care, and a focus on quality.</p>
            </a>
            <a href="/about" className="strength-card reveal">
              <div className="strength-icon">🏭</div>
              <h4>Modern Infrastructures</h4>
              <p>Equipped with advanced technology, our facility ensures efficiency, consistency, and world-class production.</p>
            </a>
            <a href="/about" className="strength-card reveal">
              <div className="strength-icon">📋</div>
              <h4>Comprehensive Tea Solutions</h4>
              <p>We deliver end-to-end tea services, from custom blends to global-ready packaging, tailored to market needs.</p>
            </a>
            <a href="/about" className="strength-card reveal">
              <div className="strength-icon">✅</div>
              <h4>Quality Assurance & Certification</h4>
              <p>Every blend meets the highest standards of quality, sustainability, and ethical sourcing—guaranteed.</p>
            </a>
            <a href="/about" className="strength-card reveal">
              <div className="strength-icon">💚</div>
              <h4>Empowering Communities</h4>
              <p>We support plantation families, focusing on children's education through impactful, long-term initiatives.</p>
            </a>
          </div>
        </section>

        {/* CSR SECTION */}
        <section className="section csr">
          <div className="section-header">
            <p className="section-tag">CORPORATE SOCIAL RESPONSIBILITY</p>
            <h2>EMPOWERING COMMUNITIES & ENRICHING FUTURES</h2>
          </div>
          
          <div className="csr-grid">
            <a href="/csr/world-education-day" className="csr-card reveal">
              <img src="/assets/factory.jpg" alt="World Education Day" loading="lazy" />
              <div className="csr-content">
                <h4>Celebrating World Education Day 2025: Empowering Young Minds with Empire Teas</h4>
                <p>World Education Day 2025, Empire team is committed to nurturing young minds, fostering leadership, and supporting families who shape our nation's future and the tea industry.</p>
                <span className="csr-link">DISCOVER MORE</span>
              </div>
            </a>
            <a href="/csr/womens-health" className="csr-card reveal">
              <img src="/assets/factory.jpg" alt="Women's Health" loading="lazy" />
              <div className="csr-content">
                <h4>Empowering Women's Health & Wellness at Empire Institute</h4>
                <p>On International Women's Day 2025, we not only focused on enhancing the physical and mental well-being of women, but also emphasized the important role men can play in supporting women's health and wellness.</p>
                <span className="csr-link">DISCOVER MORE</span>
              </div>
            </a>
            <a href="/csr/donation" className="csr-card reveal">
              <img src="/assets/factory.jpg" alt="Donation" loading="lazy" />
              <div className="csr-content">
                <h4>Donation of Dry Rations to Ratmalana College for the Deaf</h4>
                <p>Giving back to the community is at the heart of Empire Teas. We're thrilled to have distributed dry rations to Ratmalana College for the Deaf, helping to support these extraordinary students.</p>
                <span className="csr-link">DISCOVER MORE</span>
              </div>
            </a>
          </div>
        </section>

        {/* CAREERS SECTION */}
        <section className="section careers">
          <div className="section-header">
            <p className="section-tag">CAREERS</p>
            <h2>LIFE AT EMPIRE TEAS</h2>
          </div>
          <p className="careers-intro">Join the Empire Teas family. See what's brewing in careers.</p>
          <a href="/careers" className="btn-primary">EXPLORE OPEN POSITIONS</a>
        </section>

        {/* CONTACT SECTION */}
        <section className="section contact">
          <div className="section-header">
            <p className="section-tag">CONTACT</p>
            <h2>CONNECT WITH US</h2>
          </div>
          <p className="contact-intro">
            We're here to assist with any questions about our brands, teas, services, or how
            we can support your business. Reach out—our team is ready to help.
          </p>
          
          <div className="contact-grid">
            <div className="contact-info">
              <h3>CONTACT</h3>
              <p>Empire Teas (Pvt) Ltd,<br/>190/1 Siri Sumana Mawatha,<br/>Kelanimulla, Angoda,<br/>Sri Lanka.<br/>TC/E/PR/1144/611</p>
              <a href="https://maps.google.com/maps" className="btn-outline">Get Directions</a>
              <p><strong>PHONE:</strong> <a href="tel:+94112549001">(+94) 011-2549001</a></p>
              <p><strong>FAX:</strong> (+94) 011-2549000</p>
              <p><strong>EMAIL:</strong> <a href="mailto:info@empire.lk">info@empire.lk</a></p>
            </div>
            
            <div className="contact-hours">
              <h3>BUSINESS HOURS</h3>
              <p><strong>09:00 A.M. TO 5:00 P.M.</strong><br/>Monday to Friday</p>
              <p><strong>09:00 A.M. TO 2:00 P.M.</strong><br/>Alternate Saturdays</p>
            </div>
            
            <div className="contact-social">
              <h3>FOLLOW US</h3>
              <div className="social-links">
                <a href="https://www.facebook.com/EmpireTeasSL" target="_blank" rel="noreferrer">Facebook</a>
                <a href="https://www.instagram.com/empire_teas/" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://www.youtube.com" target="_blank" rel="noreferrer">Youtube</a>
                <a href="https://www.linkedin.com/company/empire-teas-pvt-ltd" target="_blank" rel="noreferrer">Linkedin</a>
              </div>
            </div>
          </div>
          
          <a href="/contact" className="btn-primary">INQUIRE NOW</a>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>QUICK LINKS</h4>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/certifications">Certifications</a>
            <a href="/careers">Careers</a>
            <a href="/contact">Contact</a>
          </div>
          
          <div className="footer-section">
            <h4>EMPIRE GROUP</h4>
            <a href="#">Empire Netherlands</a>
            <a href="#">Empire Shanghai</a>
            <a href="#">Empire Spain</a>
          </div>
          
          <div className="footer-section">
            <h4>EMPIRE BRANDS</h4>
            <a href="#">Thurson Teas</a>
            <a href="#">Hyson Teas</a>
            <a href="#">Akina Teas</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2025 Empire Teas. All Rights Reserved.</p>
          <div className="footer-links">
            <a href="/sitemap">Sitemap</a>
            <a href="/privacy-policy">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
