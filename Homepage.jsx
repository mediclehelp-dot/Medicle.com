'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Menu, X, BookOpen, Stethoscope, ChevronRight, ArrowRight, ChevronLeft, Search, Volume2, Ear, Activity, LayoutGrid, Eye, EyeOff, Mail, Lock, User, ListChecks, TrendingUp, Route, MessagesSquare, Sparkles, ClipboardCheck, BarChart3, Building2, Target, Feather, Brain, RefreshCw, Globe } from 'lucide-react';

// Helper component for creating SVG visuals
const AudiogramVisual = () => (
  <svg viewBox="0 0 200 140" className="w-full h-20">
    <defs>
      <pattern id="grid" width="20" height="14" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 14" fill="none" stroke="#E5E7EB" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="200" height="140" fill="url(#grid)" />
    <line x1="20" y1="0" x2="20" y2="140" stroke="#333" strokeWidth="1" />
    <line x1="20" y1="130" x2="200" y2="130" stroke="#333" strokeWidth="1" />
    <polyline points="25,100 50,95 75,90 100,85 125,80 150,75 175,70" fill="none" stroke="#3B82F6" strokeWidth="2" />
    <circle cx="25" cy="100" r="2" fill="#3B82F6" />
    <circle cx="50" cy="95" r="2" fill="#3B82F6" />
    <circle cx="75" cy="90" r="2" fill="#3B82F6" />
  </svg>
);

const WaveformVisual = () => (
  <svg viewBox="0 0 300 100" className="w-full h-16">
    <defs>
      <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#06B6D4" />
      </linearGradient>
    </defs>
    <path d="M 0,50 Q 15,30 30,50 T 60,50 T 90,50 T 120,50 T 150,50 T 180,50 T 210,50 T 240,50 T 270,50 T 300,50" stroke="url(#waveGrad)" strokeWidth="2" fill="none" />
    <line x1="0" y1="50" x2="300" y2="50" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="5" />
  </svg>
);

const DecibelVisual = () => (
  <div className="space-y-2">
    <div className="flex items-end gap-1">
      {[1, 3, 8, 15, 25, 35, 50, 65, 80, 100].map((height, i) => (
        <div key={i} className="flex-1 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t" style={{ height: `${height}px` }} />
      ))}
    </div>
    <p className="text-xs text-gray-600 text-center">Sound Intensity Scale</p>
  </div>
);

// ===== HOMEPAGE COMPONENT =====
function MediclHomepage({ onNavigateToTerminologies, onNavigateToVision, onNavigateToLogin, onNavigateToSignUp, autoScrollToFeatures, onAutoScrollHandled }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderSticky, setIsHeaderSticky] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const contactTimeoutRef = React.useRef(null);

  const openContact = () => {
    clearTimeout(contactTimeoutRef.current);
    setContactOpen(true);
  };
  const closeContact = () => {
    contactTimeoutRef.current = setTimeout(() => setContactOpen(false), 120);
  };
  const copyEmail = () => {
    navigator.clipboard.writeText('mediclehelp@gmail.com').catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Ref to the section containing the two feature cards (Terminologies /
  // Diagnostic Practice Cases). The hero "Explore" button scrolls here
  // instead of navigating away — the homepage stays a single page, no
  // route change, no setCurrentPage().
  const featureSectionRef = React.useRef(null);

  // Native browser smooth scroll — relies on window.scrollTo's built-in
  // `behavior: "smooth"` animation (same mechanism Apple-style sites use)
  // rather than a hand-rolled rAF loop, so the easing/duration matches
  // natural browser smooth-scrolling exactly.
  const scrollToFeatures = () => {
    if (!featureSectionRef.current) return;

    const navbarHeight = 80;
    const y =
      featureSectionRef.current.getBoundingClientRect().top +
      window.pageYOffset -
      navbarHeight;

    window.scrollTo({
      top: y,
      behavior: 'smooth',
    });
  };

  // When the visitor lands back on the homepage via "Explore Medicle" on
  // The Vision page, jump to the top instantly, then glide smoothly down
  // to the feature cards — same motion as clicking "Explore" directly.
  React.useEffect(() => {
    if (!autoScrollToFeatures) return;
    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => {
      scrollToFeatures();
      if (onAutoScrollHandled) onAutoScrollHandled();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoScrollToFeatures]);

  React.useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          setIsHeaderSticky(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Resources', 'Contact'];

  const getCoastlineOpacity = () => {
    const fadeStart = 400;
    const fadeEnd = 900;
    if (scrollY < fadeStart) return 1;
    if (scrollY > fadeEnd) return 0;
    return 1 - (scrollY - fadeStart) / (fadeEnd - fadeStart);
  };

  const getCardOpacity = () => {
    const startScroll = 200;
    const endScroll = 450;
    if (scrollY < startScroll) return 0;
    if (scrollY > endScroll) return 1;
    return (scrollY - startScroll) / (endScroll - startScroll);
  };

  const getCardTransform = () => {
    const startScroll = 200;
    const endScroll = 450;
    if (scrollY < startScroll) return 80;
    if (scrollY > endScroll) return 0;
    return 80 - ((scrollY - startScroll) / (endScroll - startScroll)) * 80;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Montserrat:wght@400;500;600;700&display=swap');
        
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideUpAslp { from { opacity: 0; transform: translateY(100px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes expandLine { from { opacity: 0; transform: scaleX(0); } to { opacity: 1; transform: scaleX(1); } }
        @keyframes slideUpCoast { from { opacity: 0; transform: translateY(80px); } to { opacity: 1; transform: translateY(0); } }
        
        .animate-fade-in-down { animation: fadeInDown 0.8s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 0.8s ease-out forwards; }
        
        .aslp-text {
          font-family: 'Playfair Display', serif;
          font-size: clamp(80px, 15vw, 280px);
          font-weight: 900;
          letter-spacing: -3px;
          line-height: 1;
          animation: slideUpAslp 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          opacity: 0;
        }
        
        .top-line {
          animation: expandLine 1s ease-out 0.2s forwards;
          opacity: 0;
          transform-origin: left;
        }
        
        .bottom-line {
          animation: expandLine 1s ease-out 0.6s forwards;
          opacity: 0;
          transform-origin: right;
        }
        
        .button-group {
          animation: fadeInUp 0.8s ease-out 0.8s forwards;
          opacity: 0;
        }
        
        .coastline-container {
          animation: slideUpCoast 1.5s ease-out 0.1s forwards;
          opacity: 0;
        }
        
        button { transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
        button:not(.tagline-medicle-word):hover { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
        .nav-item { position: relative; transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .nav-item::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 2px; background: #0066CC; transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .nav-item:hover::after { width: 100%; }
        .card-feature { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .card-feature:hover { transform: translateX(4px); }
        .term-card { transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .term-card:hover { transform: translateY(-8px); }

        /* ── Contact dropdown ── */
        @keyframes contactDropIn {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(10px) scale(0.96);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0) scale(1);
            filter: blur(0px);
          }
        }
        .contact-dropdown {
          position: absolute;
          top: calc(100% + 14px);
          left: 50%;
          transform: translateX(-50%);
          width: 430px;
          max-width: calc(100vw - 32px);
          background: rgba(18, 14, 12, 0.52);
          backdrop-filter: blur(32px) saturate(180%);
          -webkit-backdrop-filter: blur(32px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 22px;
          box-shadow:
            0 30px 80px rgba(0, 0, 0, 0.38),
            0 10px 30px rgba(0, 0, 0, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.10);
          padding: 30px 32px 26px;
          z-index: 999;
          animation: contactDropIn 0.30s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          pointer-events: auto;
          transform-origin: top center;
          overflow: hidden;
        }

        /* Vignette overlay — above glass tint, below all text */
        .contact-dropdown::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 22px;
          background: radial-gradient(
            circle at center,
            transparent 52%,
            rgba(0, 0, 0, 0.14) 100%
          );
          pointer-events: none;
          z-index: 0;
        }

        /* Small caret / connector above the panel */
        .contact-dropdown::before {
          content: '';
          position: absolute;
          top: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 12px;
          height: 6px;
          background: rgba(255, 255, 255, 0.10);
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
          z-index: 1;
        }

        /* All content above the vignette */
        .contact-dropdown > * {
          position: relative;
          z-index: 1;
        }

        .contact-dropdown-heading {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.03em;
          margin: 0 0 10px;
          line-height: 1.2;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        }
        .contact-dropdown-desc {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.8;
          margin: 0 0 22px;
          letter-spacing: 0.005em;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        }
        .contact-dropdown-rule {
          height: 1px;
          background: rgba(255, 255, 255, 0.12);
          margin: 0 0 20px;
          border: none;
        }
        .contact-section-label {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.55);
          margin: 0 0 10px;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.30);
        }
        .contact-email-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin: 0 0 22px;
        }
        .contact-email-link {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #5EA8FF;
          text-decoration: none;
          letter-spacing: -0.01em;
          position: relative;
          cursor: pointer;
          transition: color 0.2s ease;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.30);
        }
        .contact-email-link::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 0;
          height: 1px;
          background: #7DBFFF;
          transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .contact-email-link:hover {
          color: #80C4FF;
        }
        .contact-email-link:hover::after {
          width: 100%;
        }
        .contact-copy-btn {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 11.5px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.82);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 9px;
          padding: 6px 13px;
          cursor: pointer;
          white-space: nowrap;
          letter-spacing: 0.01em;
          transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
          flex-shrink: 0;
          transform: translateY(0);
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
        }
        .contact-copy-btn:hover {
          background: rgba(255, 255, 255, 0.14);
          border-color: rgba(255, 255, 255, 0.26);
          color: rgba(255, 255, 255, 0.96);
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22), 0 0 0 1px rgba(255,255,255,0.06);
        }
        .contact-copy-btn.copied {
          background: rgba(74, 222, 128, 0.14);
          border-color: rgba(74, 222, 128, 0.32);
          color: rgba(134, 239, 172, 0.96);
          transform: translateY(0);
          box-shadow: none;
        }
        .contact-partnership-text {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 13px;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.8;
          margin: 0 0 20px;
          letter-spacing: 0.005em;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        }
        .contact-footer-note {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: 11.5px;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.40);
          margin: 0;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          letter-spacing: 0.01em;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.30);
        }

        /* ── Interactive "Medicle" word in hero tagline ── */
        .tagline-medicle-word {
          cursor: pointer;
          position: relative;
          display: inline;
          pointer-events: auto;
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          letter-spacing: inherit;
          transition: color 0.2s ease, text-shadow 0.2s ease;
          color: inherit;
        }
        .tagline-medicle-word::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 0;
          height: 1px;
          background: rgba(96, 165, 250, 0.85);
          transition: width 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .tagline-medicle-word:hover {
          color: rgb(96, 165, 250);
          text-shadow: 0 0 20px rgba(96, 165, 250, 0.35);
        }
        .tagline-medicle-word:hover::after {
          width: 100%;
        }
      `}</style>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isHeaderSticky ? 'bg-white shadow-lg bg-opacity-95 backdrop-blur-sm' : 'bg-transparent'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex-shrink-0">
            <button
              onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })}
              className="text-2xl font-bold"
            >
              <span className="text-blue-600">medicle</span>
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, idx) => {
              const isActive = item === 'Home';
              const handleNavClick = () => {
                if (item === 'About') { onNavigateToVision(); }
                else if (item === 'Resources') { scrollToFeatures(); }
                else if (item === 'Home') { window.scrollTo({ top: 0, left: 0, behavior: 'smooth' }); }
              };

              if (item === 'Contact') {
                return (
                  <div
                    key={item}
                    style={{ position: 'relative' }}
                    onMouseEnter={openContact}
                    onMouseLeave={closeContact}
                  >
                    <button
                      className="nav-item px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                      style={{
                        animation: `slideInRight 0.6s ease-out forwards`,
                        animationDelay: `${idx * 0.1}s`,
                        opacity: 0,
                      }}
                    >
                      Contact
                    </button>

                    {/* Glass dropdown panel */}
                    {contactOpen && (
                      <div
                        className="contact-dropdown"
                        onMouseEnter={openContact}
                        onMouseLeave={closeContact}
                      >
                        <p className="contact-dropdown-heading">Get in Touch</p>
                        <p className="contact-dropdown-desc">
                          We'd love to hear from you. Whether you're a student, educator, institution, researcher, or organization interested in collaborating, Medicle is always open to meaningful conversations and partnerships.
                        </p>
                        <hr className="contact-dropdown-rule" />

                        {/* General Support */}
                        <p className="contact-section-label">General Support</p>
                        <div className="contact-email-row">
                          <a href="mailto:mediclehelp@gmail.com" className="contact-email-link">
                            ✉&nbsp;mediclehelp@gmail.com
                          </a>
                          <button
                            className={`contact-copy-btn${copiedEmail ? ' copied' : ''}`}
                            onClick={copyEmail}
                          >
                            {copiedEmail ? '✓ Copied!' : 'Copy Email'}
                          </button>
                        </div>

                        {/* Partnerships */}
                        <p className="contact-section-label">Partnerships &amp; Collaborations</p>
                        <p className="contact-partnership-text">
                          🤝&nbsp;For business inquiries, academic collaborations, institutional partnerships, or other opportunities, reach out at{' '}
                          <a href="mailto:mediclehelp@gmail.com" className="contact-email-link">mediclehelp@gmail.com</a>
                        </p>

                        <p className="contact-footer-note">
                          We typically respond within 1–2 business days.
                        </p>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item}
                  onClick={handleNavClick}
                  className="nav-item px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
                  style={{
                    animation: `slideInRight 0.6s ease-out forwards`,
                    animationDelay: `${idx * 0.1}s`,
                    opacity: 0,
                    borderBottom: isActive ? '2px solid #2563EB' : undefined,
                    paddingBottom: isActive ? '6px' : undefined,
                    color: isActive ? '#2563EB' : undefined,
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <div className="hidden md:flex items-center space-x-3">
            <button onClick={onNavigateToLogin} className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600">Login</button>
            <button onClick={onNavigateToSignUp} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transform hover:scale-105">Sign Up</button>
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile menu panel */}
        {isMenuOpen && (
          <div style={{
            background: 'rgba(255,255,255,0.96)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            padding: '12px 16px 16px',
          }}>
            {navItems.map((item) => {
              if (item === 'Contact') {
                return (
                  <div key={item}>
                    <button
                      onClick={() => setContactOpen(v => !v)}
                      style={{
                        width: '100%', textAlign: 'left', padding: '10px 12px',
                        fontSize: 15, fontWeight: 500, color: '#374151',
                        background: 'none', border: 'none', cursor: 'pointer',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        borderRadius: 10,
                      }}
                    >
                      Contact
                      <span style={{ fontSize: 12, color: '#9ca3af' }}>{contactOpen ? '▲' : '▼'}</span>
                    </button>
                    {contactOpen && (
                      <div style={{
                        margin: '4px 8px 8px',
                        background: 'rgba(248,250,252,0.9)',
                        border: '1px solid rgba(0,0,0,0.07)',
                        borderRadius: 14,
                        padding: '18px 18px 14px',
                      }}>
                        <p style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', margin: '0 0 6px', letterSpacing: '-0.01em' }}>Get in Touch</p>
                        <p style={{ fontSize: 12.5, color: '#64748b', lineHeight: 1.65, margin: '0 0 14px' }}>
                          We'd love to hear from you — students, educators, institutions, researchers, and collaborators welcome.
                        </p>
                        <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: '#94a3b8', margin: '0 0 6px' }}>Email</p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
                          <a href="mailto:mediclehelp@gmail.com" style={{ fontSize: 13, fontWeight: 500, color: '#2563eb' }}>mediclehelp@gmail.com</a>
                          <button
                            onClick={copyEmail}
                            style={{
                              fontSize: 11, fontWeight: 600,
                              padding: '4px 10px', borderRadius: 7,
                              background: copiedEmail ? 'rgba(22,163,74,0.08)' : 'rgba(0,0,0,0.05)',
                              border: `1px solid ${copiedEmail ? 'rgba(22,163,74,0.3)' : 'rgba(0,0,0,0.1)'}`,
                              color: copiedEmail ? '#16a34a' : '#475569',
                              cursor: 'pointer', whiteSpace: 'nowrap',
                            }}
                          >
                            {copiedEmail ? '✓ Copied!' : 'Copy'}
                          </button>
                        </div>
                        <p style={{ fontSize: 11, color: '#94a3b8', margin: 0, paddingTop: 10, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                          We typically respond within 1–2 business days.
                        </p>
                      </div>
                    )}
                  </div>
                );
              }
              const handleClick = () => {
                setIsMenuOpen(false);
                if (item === 'About') onNavigateToVision();
                else if (item === 'Resources') scrollToFeatures();
                else if (item === 'Home') window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
              };
              return (
                <button
                  key={item}
                  onClick={handleClick}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    padding: '10px 12px', fontSize: 15, fontWeight: 500,
                    color: item === 'Home' ? '#2563eb' : '#374151',
                    background: 'none', border: 'none', cursor: 'pointer', borderRadius: 10,
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Hero Section - Premium Awwwards Design */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
          
          .hero-image-container {
            position: absolute;
            inset: 0;
            overflow: hidden;
          }

          .hero-image-container img {
            animation: zoomIn 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
            object-fit: cover;
          }

          @keyframes zoomIn {
            from { transform: scale(1.08); }
            to { transform: scale(1); }
          }

          .hero-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.12);
            z-index: 5;
          }

          .hero-content {
            position: relative;
            z-index: 20;
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            pointer-events: none;
          }

          .aslp-hero-text {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: clamp(140px, 18vw, 280px);
            font-weight: 900;
            letter-spacing: -0.02em;
            line-height: 1;
            text-align: center;
            color: white;
            opacity: 0.95;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            animation: slideUpFadeHero 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s forwards;
            opacity: 0;
            will-change: transform, opacity;
          }

          @keyframes slideUpFadeHero {
            from {
              opacity: 0;
              transform: translateY(80px);
            }
            to {
              opacity: 0.95;
              transform: translateY(0);
            }
          }

          .hero-decorative-lines {
            display: flex;
            gap: 32px;
            margin-bottom: 80px;
            animation: fadeInDownHero 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.5s forwards;
            opacity: 0;
          }

          .decorative-line-hero {
            width: 120px;
            height: 1px;
            background: rgba(255, 255, 255, 0.4);
            animation: expandLineHero 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
            opacity: 0;
            transform-origin: center;
          }

          .decorative-line-hero:first-child {
            animation: expandLineHero 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.6s forwards;
          }

          .decorative-line-hero:last-child {
            animation: expandLineHero 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.8s forwards;
          }

          @keyframes expandLineHero {
            from {
              opacity: 0;
              transform: scaleX(0);
            }
            to {
              opacity: 1;
              transform: scaleX(1);
            }
          }

          @keyframes fadeInDownHero {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .hero-buttons {
            display: flex;
            gap: 16px;
            margin-top: 44px;
            pointer-events: auto;
            animation: fadeInUpHero 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 2.3s forwards;
            opacity: 0;
            flex-wrap: wrap;
            justify-content: center;
          }

          @keyframes fadeInUpHero {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .hero-tagline-reason {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: clamp(15px, 1.6vw, 22px);
            font-weight: 300;
            letter-spacing: 0.18em;
            color: rgba(255, 255, 255, 0.80);
            text-align: center;
            margin-top: 28px;
            opacity: 0;
            animation: fadeInUpHero 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.6s forwards;
          }

          .hero-tagline-divider {
            width: 40px;
            height: 1px;
            background: rgba(255, 255, 255, 0.28);
            margin: 18px auto;
            opacity: 0;
            animation: fadeInUpHero 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.85s forwards;
          }

          .hero-tagline-with {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: clamp(13px, 1.2vw, 17px);
            font-weight: 300;
            letter-spacing: 0.22em;
            color: rgba(255, 255, 255, 0.55);
            text-align: center;
            opacity: 0;
            animation: fadeInUpHero 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 2.05s forwards;
          }

          @media (max-width: 640px) {
            .hero-tagline-reason { font-size: 14px; letter-spacing: 0.12em; margin-top: 20px; }
            .hero-tagline-with { font-size: 12px; }
          }

          .hero-button {
            padding: 14px 32px;
            border-radius: 10px;
            font-size: 15px;
            font-weight: 600;
            border: none;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            gap: 8px;
            white-space: nowrap;
          }

          .hero-button-primary {
            background: rgba(255, 255, 255, 0.95);
            color: #000;
          }

          .hero-button-primary:hover {
            background: rgba(255, 255, 255, 1);
            transform: translateY(-2px);
            box-shadow: 0 16px 32px rgba(0, 0, 0, 0.2);
          }

          .hero-button-secondary {
            background: rgba(255, 255, 255, 0.1);
            color: #fff;
            border: 1px solid rgba(255, 255, 255, 0.2);
          }

          .hero-button-secondary:hover {
            background: rgba(255, 255, 255, 0.15);
            border-color: rgba(255, 255, 255, 0.4);
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          }

          .button-icon {
            transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          }

          .hero-button:hover .button-icon {
            transform: translateX(2px);
          }

          @media (max-width: 640px) {
            .hero-buttons {
              flex-direction: column;
              width: calc(100% - 40px);
              padding: 0 20px;
            }

            .hero-button {
              width: 100%;
              justify-content: center;
            }

            .hero-decorative-lines {
              gap: 20px;
              margin-bottom: 60px;
            }

            .decorative-line-hero {
              width: 80px;
            }

            .aslp-hero-text {
              font-size: clamp(80px, 22vw, 180px);
            }
          }

          /* ── Bottom-Left Info Block ── */
          @keyframes infoFadeUp {
            from { opacity: 0; transform: translateY(12px); }
            to   { opacity: 1; transform: translateY(0);    }
          }

          .hero-info-panel {
            position: absolute;
            left: clamp(40px, 5vw, 80px);
            bottom: clamp(48px, 7vh, 88px);
            z-index: 25;
            pointer-events: none;
            max-width: 320px;
          }

          .info-heading {
            display: block;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: 20px;
            font-weight: 600;
            line-height: 1.2;
            letter-spacing: -0.015em;
            color: rgba(255, 255, 255, 0.93);
            margin-bottom: 10px;
            opacity: 0;
            animation: infoFadeUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.0s forwards;
          }

          .info-description {
            display: block;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: 14px;
            font-weight: 300;
            line-height: 1.8;
            letter-spacing: 0.005em;
            color: rgba(255, 255, 255, 0.55);
            max-width: 300px;
            opacity: 0;
            animation: infoFadeUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.15s forwards;
          }

          .info-rule {
            display: block;
            width: 100%;
            height: 1px;
            background: rgba(255, 255, 255, 0.14);
            margin: 18px 0;
            opacity: 0;
            animation: infoFadeUp 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.28s forwards;
          }

          .info-stats {
            display: flex;
            gap: 28px;
            align-items: flex-start;
          }

          .info-stat {
            display: flex;
            flex-direction: column;
            gap: 2px;
            opacity: 0;
          }

          .info-stat:nth-child(1) { animation: infoFadeUp 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.35s forwards; }
          .info-stat:nth-child(2) { animation: infoFadeUp 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.5s forwards; }
          .info-stat:nth-child(3) { animation: infoFadeUp 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.65s forwards; }

          .stat-number {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: 26px;
            font-weight: 500;
            line-height: 1;
            letter-spacing: -0.02em;
            color: rgba(255, 255, 255, 0.92);
          }

          .stat-label {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            font-size: 11px;
            font-weight: 300;
            letter-spacing: 0.04em;
            color: rgba(255, 255, 255, 0.42);
            line-height: 1.4;
          }

          @media (max-width: 1024px) {
            .hero-info-panel {
              max-width: 260px;
            }
            .info-heading { font-size: 17px; }
            .info-description { font-size: 13px; }
            .stat-number { font-size: 22px; }
          }

          @media (max-width: 768px) {
            .hero-info-panel { display: none; }
          }
        `}</style>

        {/* Background Image */}
        <div className="hero-image-container">
          <Image
            src="/coastline-mumbai.png"
            alt="Mumbai Coastline"
            fill
            priority
            quality={100}
            sizes="100vw"
            style={{
              objectFit: 'cover',
              objectPosition: 'center'
            }}
          />
        </div>

        {/* Overlay */}
        <div className="hero-overlay"></div>

        {/* Content */}
        <div className="hero-content">

          {/* Bottom-Left Info Block */}
          <div className="hero-info-panel">
            <span className="info-heading">Clinical Learning Platform</span>
            <span className="info-description">Practice diagnosing real-world Speech-Language Pathology and Audiology cases through interactive clinical reasoning.</span>
            <span className="info-rule"></span>
            <div className="info-stats">
              <div className="info-stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Interactive<br/>Cases</span>
              </div>
              <div className="info-stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Clinical<br/>Terms</span>
              </div>
              <div className="info-stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Difficulty<br/>Levels</span>
              </div>
            </div>
          </div>

          <div className="hero-decorative-lines">
            <div className="decorative-line-hero"></div>
            <div className="decorative-line-hero"></div>
          </div>

          <h1 className="aslp-hero-text">ASLP</h1>

          <p className="hero-tagline-reason">Reason like a clinician.</p>
          <div className="hero-tagline-divider"></div>
          <p className="hero-tagline-with">with <button className="tagline-medicle-word" onClick={onNavigateToVision} aria-label="Learn more about Medicle">Medicle</button>.</p>

          <div className="hero-buttons">
            <button
              onClick={scrollToFeatures}
              className="hero-button hero-button-primary"
            >
              Explore
              <ChevronRight size={18} className="button-icon" />
            </button>
            <button onClick={onNavigateToVision} className="hero-button hero-button-secondary">
              Learn More
              <ArrowRight size={18} className="button-icon" />
            </button>
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section ref={featureSectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative z-30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-down">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Build Your Clinical Expertise</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">Two powerful learning modules for ASLP professionals</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative bg-white rounded-2xl border border-gray-200 hover:border-blue-300 transition-all duration-500 overflow-hidden shadow-lg hover:shadow-2xl" style={{ opacity: getCardOpacity(), transform: `translateY(${getCardTransform()}px)` }}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-teal-600"></div>
              <div className="p-8 sm:p-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-6 group-hover:bg-blue-600 transition-all duration-500 group-hover:scale-110">
                  <BookOpen size={28} className="text-blue-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">ASLP Terminologies</h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">Build your clinical vocabulary with 500+ comprehensive, clearly defined terms.</p>
                <ul className="space-y-3 mb-8">
                  {['500+ ASLP Terms', 'Searchable & Filterable', 'Clear Definitions', 'Disorder-Specific'].map((f, i) => (
                    <li key={i} className="card-feature flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-teal-600 rounded-full flex-shrink-0"></div>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={onNavigateToTerminologies} className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center justify-center gap-2 group/btn hover:scale-105">
                  Explore Terminologies
                  <ChevronRight size={20} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </div>

            <div className="group relative bg-white rounded-2xl border border-gray-200 hover:border-teal-300 transition-all duration-500 overflow-hidden shadow-lg hover:shadow-2xl" style={{ opacity: getCardOpacity(), transform: `translateY(${getCardTransform()}px)` }}>
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-600 to-blue-600"></div>
              <div className="p-8 sm:p-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-lg mb-6 group-hover:bg-teal-600 transition-all duration-500 group-hover:scale-110">
                  <Stethoscope size={28} className="text-teal-600 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Diagnostic Practice Cases</h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">Apply knowledge to real clinical scenarios with hints and feedback.</p>
                <ul className="space-y-3 mb-8">
                  {['50+ Interactive Cases', 'Beginner → Expert', 'Strategic Hints', 'Progress Tracking'].map((f, i) => (
                    <li key={i} className="card-feature flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></div>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold rounded-lg hover:from-teal-700 hover:to-teal-800 flex items-center justify-center gap-2 group/btn hover:scale-105">
                  Start Practicing
                  <ChevronRight size={20} className="group-hover/btn:translate-x-2 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-teal-600 relative z-30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[{ num: '550+', label: 'Clinical Terms' }, { num: '50+', label: 'Cases' }, { num: '3', label: 'Levels' }].map((s, i) => (
              <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.2}s` }}>
                <div className="text-4xl sm:text-5xl font-bold text-white mb-2">{s.num}</div>
                <p className="text-blue-100">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8 relative z-30">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">© 2024 Medicle - ASLP Learning Platform</p>
        </div>
      </footer>
    </div>
  );
}

// ===== SCROLL-REVEAL UTILITY (used by The Vision page) =====
// Lightweight IntersectionObserver-based fade-up — no animation library
// dependency. Each element animates once, the first time it enters the
// viewport, then stops observing itself.
function useInView(threshold = 0.18) {
  const ref = React.useRef(null);
  const [inView, setInView] = useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function Reveal({ children, delay = 0, className = '', as = 'div', ...rest }) {
  const [ref, inView] = useInView();
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`tv-reveal ${inView ? 'tv-reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ===== THE VISION PAGE — editorial brand story =====
function TheVisionPage({ onNavigateHome, onExploreMedicle }) {
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);

  // Fresh page, fresh scroll position.
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  React.useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsHeaderSolid(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const provideCards = [
    { icon: Stethoscope, title: 'Clinical Diagnostic Practice', text: 'Practice diagnosing realistic patient cases based on symptoms, history, and clinical findings.' },
    { icon: BookOpen, title: 'Comprehensive Terminology Library', text: 'A growing repository of carefully reviewed ASLP terminology with definitions, examples, and medical illustrations.' },
    { icon: LayoutGrid, title: 'Structured Learning', text: 'Knowledge organized into intuitive clinical categories that mirror real-world reasoning.' },
    { icon: Eye, title: 'Visual Learning', text: 'Premium anatomical illustrations designed to simplify complex ASLP concepts.' },
  ];

  const roadmapItems = [
    { icon: ListChecks, label: 'Interactive quizzes' },
    { icon: TrendingUp, label: 'Clinical progress tracking' },
    { icon: Route, label: 'Personalized learning paths' },
    { icon: MessagesSquare, label: 'Community discussions' },
    { icon: Sparkles, label: 'AI-assisted revision' },
    { icon: ClipboardCheck, label: 'Mock practical examinations' },
    { icon: BarChart3, label: 'Performance analytics' },
    { icon: Building2, label: 'Institution support' },
  ];

  const values = [
    { icon: Target, title: 'Accuracy', text: 'Educational content should always be evidence-based, reviewed, and trustworthy.' },
    { icon: Feather, title: 'Simplicity', text: 'Complex concepts deserve clear explanations.' },
    { icon: Brain, title: 'Clinical Thinking', text: 'Understanding is more valuable than memorization.' },
    { icon: RefreshCw, title: 'Continuous Learning', text: 'Medicine evolves, and so should education.' },
    { icon: Globe, title: 'Accessibility', text: 'Quality learning resources should be available to every ASLP learner regardless of location.' },
  ];

  return (
    <div className="tv-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        .tv-page {
          background: #050608;
          color: rgba(255,255,255,0.92);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          overflow-x: hidden;
          position: relative;
        }

        /* ── Reveal-on-scroll ── */
        .tv-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .tv-reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }
        @media (prefers-reduced-motion: reduce) {
          .tv-reveal {
            transition: opacity 0.4s ease;
            transform: none;
          }
        }

        /* ── Header ── */
        .tv-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 50;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition: background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease;
        }
        .tv-header-solid {
          background: rgba(5,6,8,0.72);
          backdrop-filter: blur(16px) saturate(140%);
          -webkit-backdrop-filter: blur(16px) saturate(140%);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .tv-header-inner {
          max-width: 1200px;
          margin: 0 auto;
          height: 64px;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .tv-logo {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        .tv-logo-mark {
          font-size: 19px;
          font-weight: 700;
          letter-spacing: -0.01em;
          background: linear-gradient(90deg, #60A5FA, #2DD4BF);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .tv-header-back {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.14);
          color: rgba(255,255,255,0.78);
          font-size: 13px;
          font-weight: 500;
          padding: 8px 14px;
          border-radius: 100px;
          cursor: pointer;
          transition: background 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
        }
        .tv-header-back:hover {
          background: rgba(255,255,255,0.11);
          border-color: rgba(255,255,255,0.26);
          transform: translateX(-2px);
        }

        /* ── Aurora background (signature atmospheric element,
               echoed at both the hero and the closing CTA) ── */
        .tv-aurora {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }
        .tv-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.5;
          will-change: transform;
        }
        .tv-blob-blue {
          width: 560px;
          height: 560px;
          background: radial-gradient(circle, rgba(37,99,235,0.55), transparent 70%);
          top: -14%;
          left: -10%;
          animation: tvDrift1 20s ease-in-out infinite;
        }
        .tv-blob-teal {
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(13,148,136,0.5), transparent 70%);
          bottom: -16%;
          right: -8%;
          animation: tvDrift2 24s ease-in-out infinite;
        }
        @keyframes tvDrift1 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(6%, 5%) scale(1.08); }
        }
        @keyframes tvDrift2 {
          0%, 100% { transform: translate(0%, 0%) scale(1.05); }
          50% { transform: translate(-6%, -6%) scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .tv-blob { animation: none; }
        }

        /* ── Hero ── */
        .tv-hero {
          position: relative;
          min-height: 78vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 140px 24px 80px;
        }
        .tv-hero-content {
          position: relative;
          z-index: 1;
          max-width: 920px;
        }
        .tv-hero-heading {
          font-size: clamp(40px, 7vw, 96px);
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: rgba(255,255,255,0.97);
          margin: 0 0 28px;
        }
        .tv-hero-motto {
          font-size: clamp(17px, 2vw, 22px);
          font-weight: 300;
          letter-spacing: 0.015em;
          line-height: 1.6;
          color: rgba(255,255,255,0.6);
          font-style: italic;
          margin: 0;
        }

        /* ── Section scaffolding ── */
        .tv-section {
          position: relative;
          z-index: 1;
          padding: clamp(64px, 9vw, 120px) 24px;
        }
        .tv-section-narrow {
          max-width: 800px;
          margin: 0 auto;
        }
        .tv-section-wide {
          max-width: 1140px;
          margin: 0 auto;
        }
        .tv-h2 {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.2;
          color: rgba(255,255,255,0.96);
          margin: 0 0 36px;
        }
        .tv-h2-center {
          text-align: center;
          margin-left: auto;
          margin-right: auto;
        }

        /* ── Prose ── */
        .tv-prose p {
          font-size: 18px;
          font-weight: 300;
          line-height: 1.85;
          color: rgba(255,255,255,0.66);
          margin: 0 0 22px;
        }
        .tv-prose p:last-child { margin-bottom: 0; }
        .tv-pull-quote {
          font-size: 21px !important;
          font-weight: 500 !important;
          color: rgba(255,255,255,0.92) !important;
          line-height: 1.6 !important;
          padding-left: 20px;
          margin-top: 32px !important;
          border-left: 2px solid rgba(96,165,250,0.6);
        }

        /* ── Section 3: glass cards ── */
        .tv-card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }
        .tv-glass-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.12);
          backdrop-filter: blur(20px) saturate(140%);
          -webkit-backdrop-filter: blur(20px) saturate(140%);
          border-radius: 20px;
          padding: 32px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.2);
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1),
                      background 0.4s ease,
                      box-shadow 0.4s ease,
                      border-color 0.4s ease;
        }
        .tv-glass-card:hover {
          transform: translateY(-6px);
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.2);
          box-shadow: 0 20px 48px rgba(0,0,0,0.3);
        }
        .tv-glass-icon {
          width: 48px; height: 48px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 14px;
          color: #5BC9C0;
          margin-bottom: 20px;
        }
        .tv-card-title {
          font-size: 18px;
          font-weight: 600;
          color: rgba(255,255,255,0.94);
          margin: 0 0 10px;
          letter-spacing: -0.01em;
        }
        .tv-card-text {
          font-size: 14.5px;
          font-weight: 300;
          line-height: 1.7;
          color: rgba(255,255,255,0.56);
          margin: 0;
        }

        /* ── Section 4: roadmap grid ── */
        .tv-roadmap-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 14px;
        }
        .tv-roadmap-item {
          display: flex;
          align-items: center;
          gap: 14px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px;
          padding: 16px 18px;
          font-size: 14.5px;
          font-weight: 400;
          color: rgba(255,255,255,0.78);
          transition: background 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
        }
        .tv-roadmap-item:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.2);
          transform: translateY(-2px);
        }
        .tv-roadmap-icon {
          flex-shrink: 0;
          width: 34px; height: 34px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(96,165,250,0.12);
          border-radius: 10px;
          color: #8FB8F5;
        }

        /* ── Sections 5 & 6: statements ── */
        .tv-section-statement {
          text-align: center;
        }
        .tv-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #5BC9C0;
          margin-bottom: 20px;
        }
        .tv-statement {
          font-size: clamp(24px, 3.4vw, 36px);
          font-weight: 500;
          letter-spacing: -0.015em;
          line-height: 1.5;
          color: rgba(255,255,255,0.95);
          margin: 0 0 20px;
        }
        .tv-statement-sub {
          font-size: 17px;
          font-weight: 300;
          line-height: 1.8;
          color: rgba(255,255,255,0.58);
          margin: 0;
        }

        /* ── Section 7: values ── */
        .tv-values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 18px;
        }
        .tv-value-card {
          text-align: center;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 18px;
          padding: 28px 20px;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), background 0.3s ease, border-color 0.3s ease;
        }
        .tv-value-card:hover {
          transform: translateY(-5px);
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.2);
        }
        .tv-value-icon {
          width: 44px; height: 44px;
          margin: 0 auto 16px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 12px;
          color: #8FB8F5;
        }
        .tv-value-title {
          font-size: 15.5px;
          font-weight: 600;
          color: rgba(255,255,255,0.92);
          margin: 0 0 8px;
        }
        .tv-value-text {
          font-size: 13.5px;
          font-weight: 300;
          line-height: 1.65;
          color: rgba(255,255,255,0.52);
          margin: 0;
        }

        /* ── Final CTA ── */
        .tv-cta {
          position: relative;
          text-align: center;
          padding: clamp(90px, 14vw, 160px) 24px;
          overflow: hidden;
        }
        .tv-cta-heading {
          position: relative;
          z-index: 1;
          font-size: clamp(30px, 5vw, 54px);
          font-weight: 800;
          letter-spacing: -0.025em;
          line-height: 1.15;
          color: rgba(255,255,255,0.97);
          max-width: 720px;
          margin: 0 auto 40px;
        }
        .tv-cta-button {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.95);
          color: #000;
          font-size: 15px;
          font-weight: 600;
          padding: 16px 36px;
          border: none;
          border-radius: 100px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .tv-cta-button:hover {
          background: #fff;
          transform: translateY(-2px);
          box-shadow: 0 16px 36px rgba(0,0,0,0.35);
        }

        /* ── Footer ── */
        .tv-footer {
          position: relative;
          z-index: 1;
          text-align: center;
          padding: 28px 24px;
          border-top: 1px solid rgba(255,255,255,0.08);
        }
        .tv-footer p {
          font-size: 13px;
          color: rgba(255,255,255,0.32);
          margin: 0;
        }

        @media (max-width: 640px) {
          .tv-blob-blue, .tv-blob-teal { width: 360px; height: 360px; filter: blur(70px); }
        }
      `}</style>

      {/* Header */}
      <header className={`tv-header ${isHeaderSolid ? 'tv-header-solid' : ''}`}>
        <div className="tv-header-inner">
          <button onClick={onNavigateHome} className="tv-logo" aria-label="Medicle home">
            <span className="tv-logo-mark">medicle</span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <nav style={{ display: 'flex', gap: 4 }}>
              {[
                { label: 'Home', action: onNavigateHome, active: false },
                { label: 'About', action: () => {}, active: true },
              ].map(({ label, action, active }) => (
                <button
                  key={label}
                  onClick={action}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: active ? 500 : 400,
                    color: active ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.55)',
                    padding: '6px 12px',
                    borderRadius: 6,
                    borderBottom: active ? '1px solid rgba(255,255,255,0.5)' : '1px solid transparent',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {label}
                </button>
              ))}
            </nav>
            <button onClick={onNavigateHome} className="tv-header-back">
              <ChevronLeft size={15} />
              <span>Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="tv-hero">
        <div className="tv-aurora" aria-hidden="true">
          <span className="tv-blob tv-blob-blue" />
          <span className="tv-blob tv-blob-teal" />
        </div>
        <div className="tv-hero-content">
          <Reveal as="h1" className="tv-hero-heading">The Future of ASLP Learning.</Reveal>
          <Reveal as="p" className="tv-hero-motto" delay={180}>“Reason like a clinician with Medicle.”</Reveal>
        </div>
      </section>

      {/* Section 1 */}
      <section className="tv-section tv-section-narrow">
        <Reveal as="h2" className="tv-h2">A New Way to Learn Clinical Thinking</Reveal>
        <Reveal as="div" className="tv-prose" delay={100}>
          <p>Traditional education teaches students to memorize.</p>
          <p>Clinical practice demands that they reason.</p>
          <p>Between those two lies the biggest challenge faced by every Audiologist and Speech-Language Pathologist.</p>
          <p>Medicle was created to bridge that gap.</p>
          <p>Rather than simply presenting information, Medicle encourages learners to think like clinicians—analyzing symptoms, interpreting evidence, connecting concepts, and arriving at informed diagnoses through structured reasoning.</p>
          <p className="tv-pull-quote">“To transform knowledge into clinical confidence.”</p>
        </Reveal>
      </section>

      {/* Section 2 */}
      <section className="tv-section tv-section-narrow">
        <Reveal as="h2" className="tv-h2">Why We Built Medicle</Reveal>
        <Reveal as="div" className="tv-prose" delay={100}>
          <p>Throughout ASLP education, students often rely on scattered notes, textbooks, classroom lectures, PDFs, and internet resources.</p>
          <p>While valuable, these materials rarely provide a single place to actively practice clinical reasoning.</p>
          <p>Medicle was built to change that.</p>
          <p>We believe learning should be interactive, visual, organized, and continuously evolving—not limited to passive reading.</p>
          <p>Our goal is to create a platform where students don't just study disorders—they understand them.</p>
        </Reveal>
      </section>

      {/* Section 3 */}
      <section className="tv-section tv-section-wide">
        <Reveal as="h2" className="tv-h2 tv-h2-center">What Medicle Provides</Reveal>
        <div className="tv-card-grid">
          {provideCards.map((c, i) => (
            <Reveal key={c.title} className="tv-glass-card" delay={i * 90}>
              <div className="tv-glass-icon"><c.icon size={22} /></div>
              <h3 className="tv-card-title">{c.title}</h3>
              <p className="tv-card-text">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 4 */}
      <section className="tv-section tv-section-wide">
        <Reveal as="h2" className="tv-h2 tv-h2-center">Looking Ahead</Reveal>
        <div className="tv-roadmap-grid">
          {roadmapItems.map((r, i) => (
            <Reveal key={r.label} className="tv-roadmap-item" delay={i * 55}>
              <div className="tv-roadmap-icon"><r.icon size={17} /></div>
              <span>{r.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Section 5 — Vision */}
      <section className="tv-section tv-section-narrow tv-section-statement">
        <Reveal as="span" className="tv-eyebrow">Our Vision</Reveal>
        <Reveal as="p" className="tv-statement" delay={90}>
          To become the world's most trusted digital learning platform for Audiology and Speech-Language Pathology.
        </Reveal>
        <Reveal as="p" className="tv-statement-sub" delay={170}>
          A place where every student, educator, and clinician can learn, practice, and grow together through modern, evidence-based education.
        </Reveal>
      </section>

      {/* Section 6 — Mission */}
      <section className="tv-section tv-section-narrow tv-section-statement">
        <Reveal as="span" className="tv-eyebrow">Our Mission</Reveal>
        <Reveal as="p" className="tv-statement" delay={90}>
          To make ASLP education more accessible, more interactive, and more clinically relevant by combining technology with carefully reviewed educational content.
        </Reveal>
        <Reveal as="p" className="tv-statement-sub" delay={170}>
          We believe better education leads to better clinicians—and better clinicians improve lives.
        </Reveal>
      </section>

      {/* Section 7 — Values */}
      <section className="tv-section tv-section-wide">
        <Reveal as="h2" className="tv-h2 tv-h2-center">Our Values</Reveal>
        <div className="tv-values-grid">
          {values.map((v, i) => (
            <Reveal key={v.title} className="tv-value-card" delay={i * 80}>
              <div className="tv-value-icon"><v.icon size={19} /></div>
              <h3 className="tv-value-title">{v.title}</h3>
              <p className="tv-value-text">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="tv-cta">
        <div className="tv-aurora" aria-hidden="true">
          <span className="tv-blob tv-blob-blue" />
          <span className="tv-blob tv-blob-teal" />
        </div>
        <Reveal as="h2" className="tv-cta-heading">Ready to Begin Your Clinical Journey?</Reveal>
        <Reveal delay={120}>
          <button onClick={onExploreMedicle} className="tv-cta-button">
            Explore Medicle
            <ArrowRight size={18} />
          </button>
        </Reveal>
      </section>

      <footer className="tv-footer">
        <p>© 2024 Medicle — ASLP Learning Platform</p>
      </footer>
    </div>
  );
}

// ===== TERMINOLOGY CATEGORIES PAGE — VisionOS Glassmorphism =====
function TerminologiesCategoriesPage({ onNavigateHome, onSelectCategory }) {
  const [searchTerm, setSearchTerm] = useState('');

  // Scroll to top on mount
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // ── Hero background parallax ──────────────────────────────────────
  // The only effect on the background: a slow downward translateY as
  // the user scrolls. No opacity, blur, scale, or filter changes —
  // the image stays sharp and full quality at all times.
  const heroBgRef = React.useRef(null);

  React.useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return; // leave background static

    // PARALLAX_SPEED = how much slower the background travels vs the
    // page content. 0.2 → 100px of scroll moves the background ~20px.
    const PARALLAX_SPEED = 0.2;

    // The background layer is overscanned via `inset: -6%` so it can
    // shift without ever exposing an edge. Cap the translate so it
    // never travels further than that overscan margin allows.
    const MAX_TRANSLATE = 48;

    let ticking = false;

    const applyParallax = () => {
      const y = window.scrollY;
      const translateY = Math.min(y * PARALLAX_SPEED, MAX_TRANSLATE);

      if (heroBgRef.current) {
        heroBgRef.current.style.transform = `translateY(${translateY}px)`;
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(applyParallax);
        ticking = true;
      }
    };

    applyParallax(); // set correct state on mount (e.g. restored scroll position)
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const allCategories = [
    { id: 'hearing-disorders',  icon: '👂', name: 'Hearing Disorders',         description: 'Conductive, sensorineural, and mixed hearing pathologies.',              count: 150, preview: ['Conductive HL', 'Sensorineural HL', 'Otitis Media', 'Otosclerosis'] },
    { id: 'speech-disorders',   icon: '🗣', name: 'Speech Disorders',           description: 'Motor speech disorders, fluency disorders, and articulation pathologies.', count: 90,  preview: ['Apraxia', 'Dysarthria', 'Stuttering', 'Cluttering'] },
    { id: 'language-disorders', icon: '💬', name: 'Language Disorders',         description: 'Acquired and developmental language disorders across the lifespan.',       count: 80,  preview: ["Broca's Aphasia", "Wernicke's Aphasia", 'Anomia', 'Global Aphasia'] },
    { id: 'voice-disorders',    icon: '🎤', name: 'Voice Disorders',            description: 'Structural and functional voice pathologies affecting phonation.',         count: 60,  preview: ['Vocal Nodules', 'Polyps', 'LPR', 'Muscle Tension Dysphonia'] },
    { id: 'swallowing',         icon: '🥄', name: 'Swallowing Disorders',       description: 'Dysphagia evaluation, management, and instrumental assessment.',          count: 40,  preview: ['Dysphagia', 'Aspiration', 'VFSS', 'FEES'] },
    { id: 'hearing-assessment', icon: '📈', name: 'Hearing Assessment',         description: 'Audiometric tests, electrophysiology, and diagnostic protocols.',         count: 120, preview: ['PTA', 'SRT', 'ABR', 'Tympanometry'] },
    { id: 'hearing-devices',    icon: '🎧', name: 'Hearing Devices',            description: 'Amplification technology, implantable devices, and assistive systems.',    count: 40,  preview: ['Hearing Aids', 'Cochlear Implant', 'BAHA', 'FM Systems'] },
    { id: 'anatomy',            icon: '🧠', name: 'Anatomy & Physiology',       description: 'Structure and function of the auditory and speech systems.',               count: 80,  preview: ['Outer Ear', 'Middle Ear', 'Larynx', 'Auditory Cortex'] },
    { id: 'acoustics',          icon: '📊', name: 'Acoustics & Psychoacoustics', description: 'Physical and perceptual properties of sound in clinical practice.',       count: 70,  preview: ['Frequency', 'Decibel', 'Masking', 'Recruitment'] },
    { id: 'pediatric',          icon: '👶', name: 'Pediatric ASLP',             description: 'Developmental milestones, screening tools, and early intervention.',       count: 50,  preview: ['REELS', 'MCHAT', 'ISAA', 'Developmental Milestones'] },
  ];

  // Cinematic entry directions per card index
  const entryAnim = [
    'catFromLeft', 'catFromBottom', 'catFromRight',
    'catFromTop',  'catFromLeft',   'catFromBottom',
    'catFromRight','catFromTop',    'catFromLeft',   'catFromBottom',
  ];

  const q = searchTerm.toLowerCase();
  const filtered = allCategories.filter(c =>
    !q || c.name.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.preview.some(p => p.toLowerCase().includes(q))
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        /* ── Entry animations ── */
        @keyframes catFromLeft   { from { opacity:0; transform: translateX(-36px); } to { opacity:1; transform: none; } }
        @keyframes catFromRight  { from { opacity:0; transform: translateX( 36px); } to { opacity:1; transform: none; } }
        @keyframes catFromBottom { from { opacity:0; transform: translateY( 32px); } to { opacity:1; transform: none; } }
        @keyframes catFromTop    { from { opacity:0; transform: translateY(-28px); } to { opacity:1; transform: none; } }
        @keyframes heroHeading   { from { opacity:0; transform: translateY(28px);  } to { opacity:1; transform: none; } }
        @keyframes heroSub       { from { opacity:0; transform: translateX(-24px); } to { opacity:1; transform: none; } }
        @keyframes heroStat      { from { opacity:0; transform: translateY(16px);  } to { opacity:1; transform: none; } }
        @keyframes searchSlide   { from { opacity:0; transform: translateY(20px);  } to { opacity:1; transform: none; } }

        /* ── Glass card ── */
        .glass-card {
          background: rgba(255,255,255,0.11);
          backdrop-filter: blur(24px) saturate(160%);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.18);
          box-shadow: 0 8px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.22);
          border-radius: 22px;
          transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      box-shadow 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94),
                      background 0.35s ease,
                      backdrop-filter 0.35s ease;
          opacity: 0;
          cursor: pointer;
        }
        .glass-card:hover {
          transform: translateY(-7px);
          background: rgba(255,255,255,0.17);
          backdrop-filter: blur(32px) saturate(180%);
          -webkit-backdrop-filter: blur(32px) saturate(180%);
          box-shadow: 0 20px 56px rgba(0,0,0,0.24), 0 0 0 1px rgba(255,255,255,0.26), inset 0 1px 0 rgba(255,255,255,0.3);
        }

        /* ── Icon container ── */
        .glass-icon {
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.22);
          border-radius: 16px;
          transition: transform 0.35s cubic-bezier(0.34, 1.4, 0.64, 1), background 0.3s ease;
        }
        .glass-card:hover .glass-icon {
          transform: scale(1.1);
          background: rgba(255,255,255,0.22);
        }

        /* ── Chip ── */
        .glass-chip {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 100px;
          color: rgba(255,255,255,0.75);
          font-size: 11px;
          font-weight: 500;
          padding: 3px 10px;
          letter-spacing: 0.01em;
        }

        /* ── Arrow ── */
        .glass-arrow {
          opacity: 0.38;
          transition: transform 0.3s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.3s ease;
          color: rgba(255,255,255,0.9);
        }
        .glass-card:hover .glass-arrow {
          transform: translateX(5px);
          opacity: 0.9;
        }

        /* ── Search bar ── */
        .glass-search {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 18px;
          color: white;
          transition: background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .glass-search::placeholder { color: rgba(255,255,255,0.45); }
        .glass-search:focus {
          outline: none;
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.35);
          box-shadow: 0 0 0 3px rgba(255,255,255,0.08);
        }

        /* ── Header ── */
        .glass-header {
          background: rgba(0,0,0,0.28);
          backdrop-filter: blur(20px) saturate(140%);
          -webkit-backdrop-filter: blur(20px) saturate(140%);
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        /* ── Stat pill ── */
        .glass-stat {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 100px;
          padding: 6px 16px;
          display: flex; align-items: center; gap: 8px;
        }

        /* ── Hero background ──
           A single, sharp copy of the image. The only animation applied
           to it is a translateY parallax driven from JS — no filters,
           no scale, no masks, no opacity changes. */
        .hero-bg-stage {
          overflow: hidden;
        }
        .hero-bg-layer {
          position: absolute;
          /* overscanned beyond the viewport so the parallax shift never
             reveals an edge or gap */
          inset: -6%;
          will-change: transform;
        }
        .hero-bg-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: rgba(10,6,2,0.12);
          pointer-events: none;
        }
      `}</style>

      {/* ── Fixed Background — single image, parallax only ── */}
      <div className="hero-bg-stage fixed inset-0 z-0">
        <div ref={heroBgRef} className="hero-bg-layer">
          <Image
            src="/terminologies.png"
            alt="Terminologies Background"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Static dark overlay — 12% — to preserve warmth and text contrast */}
        <div className="hero-bg-overlay" />
      </div>

      {/* ── All content floats above background ── */}
      <div className="relative z-10 min-h-screen flex flex-col">

        {/* Header */}
        <header className="glass-header sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button
              onClick={onNavigateHome}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <span style={{ fontSize: 18, fontWeight: 700, background: 'linear-gradient(90deg,#60A5FA,#2DD4BF)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>medicle</span>
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.9)', letterSpacing: '0.04em', borderBottom: '1px solid rgba(255,255,255,0.45)', paddingBottom: 2 }}>
                Resources
              </span>
              <button
                onClick={onNavigateHome}
                className="p-2 rounded-xl transition-colors"
                style={{ background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.18)', display:'flex', alignItems:'center' }}
              >
                <ChevronLeft size={20} style={{ color:'rgba(255,255,255,0.85)' }} />
              </button>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 w-full">

          {/* Heading */}
          <h1
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(36px, 5vw, 64px)',
              fontWeight: 800,
              color: 'rgba(255,255,255,0.96)',
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              marginBottom: 16,
              maxWidth: 640,
              animation: 'heroHeading 0.9s cubic-bezier(0.25,0.46,0.45,0.94) 0.05s forwards',
              opacity: 0,
            }}
          >
            ASLP Terminologies
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 17,
              fontWeight: 300,
              color: 'rgba(255,255,255,0.62)',
              lineHeight: 1.75,
              maxWidth: 520,
              marginBottom: 28,
              animation: 'heroSub 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.18s forwards',
              opacity: 0,
            }}
          >
            Explore every concept in Audiology and Speech-Language Pathology through organized learning categories.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-3" style={{ marginBottom: 36 }}>
            {[['550+', 'Terms'], ['10', 'Categories'], ['100+', 'Illustrations']].map(([num, label], i) => (
              <div
                key={label}
                className="glass-stat"
                style={{ animation: `heroStat 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${0.28 + i * 0.1}s forwards`, opacity: 0 }}
              >
                <span style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.95)' }}>{num}</span>
                <span style={{ fontSize: 13, fontWeight: 300, color: 'rgba(255,255,255,0.5)' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Search */}
          <div
            className="relative"
            style={{
              maxWidth: 560,
              animation: 'searchSlide 0.8s cubic-bezier(0.25,0.46,0.45,0.94) 0.5s forwards',
              opacity: 0,
            }}
          >
            <Search
              size={18}
              style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.45)' }}
            />
            <input
              type="text"
              placeholder="Search any terminology..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="glass-search w-full"
              style={{ paddingLeft: 44, paddingRight: 20, paddingTop: 14, paddingBottom: 14, fontSize: 15 }}
            />
          </div>
        </section>

        {/* Category Grid */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28 w-full flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p style={{ color:'rgba(255,255,255,0.45)', fontSize:17 }}>No categories match your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((cat, idx) => (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat)}
                  className="glass-card text-left p-6 w-full"
                  style={{
                    animation: `${entryAnim[idx] || 'catFromBottom'} 0.7s cubic-bezier(0.25,0.46,0.45,0.94) ${0.12 + idx * 0.09}s forwards`,
                  }}
                >
                  {/* Icon */}
                  <div
                    className="glass-icon inline-flex items-center justify-center mb-5"
                    style={{ width: 48, height: 48, fontSize: 22 }}
                  >
                    {cat.icon}
                  </div>

                  {/* Name + count */}
                  <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:8, marginBottom:8 }}>
                    <h3 style={{ fontSize:17, fontWeight:600, color:'rgba(255,255,255,0.95)', lineHeight:1.3, textAlign:'left' }}>
                      {cat.name}
                    </h3>
                    <span style={{ flexShrink:0, fontSize:11, fontWeight:400, color:'rgba(255,255,255,0.38)', marginTop:3 }}>
                      ~{cat.count}
                    </span>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize:13, fontWeight:300, color:'rgba(255,255,255,0.55)', lineHeight:1.75, marginBottom:16, textAlign:'left' }}>
                    {cat.description}
                  </p>

                  {/* Preview chips */}
                  <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginBottom:20 }}>
                    {cat.preview.map(p => (
                      <span key={p} className="glass-chip">{p}</span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:500, color:'rgba(255,255,255,0.78)' }}>
                    <span>Explore category</span>
                    <ArrowRight size={14} className="glass-arrow" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer style={{ background:'rgba(0,0,0,0.35)', borderTop:'1px solid rgba(255,255,255,0.08)', padding:'24px 0' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.3)' }}>© 2024 Medicle — ASLP Learning Platform</p>
          </div>
        </footer>

      </div>
    </div>
  );
}

// ===== TERMINOLOGIES DETAIL PAGE — clean shell, ready for real data =====
function TerminologiesPage({ onNavigateHome, onNavigateToCategories, activeCategory }) {
  const [searchTerm, setSearchTerm] = useState('');

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // ── Data layer intentionally empty. Populate from your database. ──
  const terminologies = [];

  const filtered = terminologies.filter(t =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
            <button onClick={onNavigateHome} className="hover:text-gray-700 transition-colors">Home</button>
            <ChevronRight size={14} />
            <button onClick={onNavigateToCategories} className="hover:text-gray-700 transition-colors">Terminologies</button>
            {activeCategory && (
              <>
                <ChevronRight size={14} />
                <span className="text-gray-700 font-medium">{activeCategory.name}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-4 mb-4">
            <button onClick={onNavigateToCategories} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronLeft size={24} className="text-gray-700" />
            </button>
            <div>
              {activeCategory && (
                <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mb-0.5">
                  {activeCategory.icon} Category
                </p>
              )}
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {activeCategory ? activeCategory.name : 'ASLP Terminologies'}
              </h1>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-2xl mb-6">
          <BookOpen size={28} className="text-blue-400" />
        </div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          {activeCategory ? `${activeCategory.name} Terms` : 'Terms'}
        </h2>
        <p className="text-gray-400 text-base max-w-sm mx-auto leading-relaxed">
          Content for this category is being prepared. Check back soon.
        </p>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">© 2024 Medicle</p>
        </div>
      </footer>
    </div>
  );
}

// ===== LOGIN PAGE =====
function LoginPage({ onNavigateHome, onNavigateToSignUp }) {
  const [showPassword, setShowPassword] = useState(false);

  // Scroll to top on mount, consistent with the other full-page views
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gray-900" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        @keyframes authFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes authCardIn { from { opacity: 0; transform: scale(0.98) translateY(8px); } to { opacity: 1; transform: none; } }

        .login-bg-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 20% 0%, rgba(37,99,235,0.18), transparent 60%),
            radial-gradient(ellipse 50% 45% at 100% 100%, rgba(13,148,136,0.14), transparent 60%);
          pointer-events: none;
        }

        .auth-header {
          background: rgba(0,0,0,0.28);
          backdrop-filter: blur(20px) saturate(140%);
          -webkit-backdrop-filter: blur(20px) saturate(140%);
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .auth-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(24px) saturate(160%);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.1);
          animation: authCardIn 0.5s cubic-bezier(0.25,0.46,0.45,0.94) 0.05s both;
        }

        .auth-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.94);
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }
        .auth-input::placeholder { color: rgba(255,255,255,0.32); }
        .auth-input:focus {
          outline: none;
          background: rgba(255,255,255,0.07);
          border-color: rgba(37,99,235,0.55);
          box-shadow: 0 0 0 4px rgba(37,99,235,0.12);
        }
      `}</style>

      <div className="login-bg-glow" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="auth-header sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button
              onClick={onNavigateHome}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <span style={{ fontSize: 18, fontWeight: 700, background: 'linear-gradient(90deg,#2563EB,#0D9488)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>medicle</span>
            </button>
            <button
              onClick={onNavigateHome}
              className="p-2 rounded-xl transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center' }}
            >
              <ChevronLeft size={20} style={{ color: 'rgba(255,255,255,0.85)' }} />
            </button>
          </div>
        </header>

        {/* Form */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
          <div className="auth-card w-full max-w-md rounded-2xl p-8 sm:p-10" style={{ animation: 'authFadeUp 0.6s cubic-bezier(0.25,0.46,0.45,0.94) both' }}>
            <h1 className="text-3xl font-bold text-white mb-2 text-center">Sign in to Medicle</h1>
            <p className="text-sm text-gray-400 mb-8 text-center">Reason like a clinician. Pick up right where you left off.</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="auth-input w-full rounded-xl px-4 py-3 pr-10 text-sm"
                  />
                  <Mail size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="auth-input w-full rounded-xl px-4 py-3 pr-10 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-teal-700 flex items-center justify-center gap-2 transform hover:scale-105"
              >
                Sign In
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="text-center text-sm text-gray-400 mt-8">
              Don't have an account?{' '}
              <button onClick={onNavigateToSignUp} className="text-blue-400 hover:text-blue-300 font-medium">
                Create an Account
              </button>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

// ===== SIGN UP PAGE =====
function SignUpPage({ onNavigateHome, onNavigateToLogin }) {
  const [showPassword, setShowPassword] = useState(false);

  // Scroll to top on mount, consistent with the other full-page views
  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gray-900" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        @keyframes authFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes authCardIn { from { opacity: 0; transform: scale(0.98) translateY(8px); } to { opacity: 1; transform: none; } }

        .signup-bg-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 20% 0%, rgba(37,99,235,0.18), transparent 60%),
            radial-gradient(ellipse 50% 45% at 100% 100%, rgba(13,148,136,0.14), transparent 60%);
          pointer-events: none;
        }

        .auth-header {
          background: rgba(0,0,0,0.28);
          backdrop-filter: blur(20px) saturate(140%);
          -webkit-backdrop-filter: blur(20px) saturate(140%);
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .auth-card {
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(24px) saturate(160%);
          -webkit-backdrop-filter: blur(24px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.1);
          animation: authCardIn 0.5s cubic-bezier(0.25,0.46,0.45,0.94) 0.05s both;
        }

        .auth-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.94);
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }
        .auth-input::placeholder { color: rgba(255,255,255,0.32); }
        .auth-input:focus {
          outline: none;
          background: rgba(255,255,255,0.07);
          border-color: rgba(37,99,235,0.55);
          box-shadow: 0 0 0 4px rgba(37,99,235,0.12);
        }
      `}</style>

      <div className="signup-bg-glow" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="auth-header sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <button
              onClick={onNavigateHome}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <span style={{ fontSize: 18, fontWeight: 700, background: 'linear-gradient(90deg,#2563EB,#0D9488)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>medicle</span>
            </button>
            <button
              onClick={onNavigateHome}
              className="p-2 rounded-xl transition-colors"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center' }}
            >
              <ChevronLeft size={20} style={{ color: 'rgba(255,255,255,0.85)' }} />
            </button>
          </div>
        </header>

        {/* Form */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
          <div className="auth-card w-full max-w-md rounded-2xl p-8 sm:p-10" style={{ animation: 'authFadeUp 0.6s cubic-bezier(0.25,0.46,0.45,0.94) both' }}>
            <h1 className="text-3xl font-bold text-white mb-2 text-center">Create your account</h1>
            <p className="text-sm text-gray-400 mb-8 text-center">Start building clinical reasoning skills today.</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Jane Doe"
                    autoComplete="name"
                    className="auth-input w-full rounded-xl px-4 py-3 pr-10 text-sm"
                  />
                  <User size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="auth-input w-full rounded-xl px-4 py-3 pr-10 text-sm"
                  />
                  <Mail size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                    className="auth-input w-full rounded-xl px-4 py-3 pr-10 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-teal-700 flex items-center justify-center gap-2 transform hover:scale-105"
              >
                Create Account
                <ArrowRight size={16} />
              </button>
            </form>

            <p className="text-center text-sm text-gray-400 mt-8">
              Already have an account?{' '}
              <button onClick={onNavigateToLogin} className="text-blue-400 hover:text-blue-300 font-medium">
                Sign In
              </button>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

// ===== MAIN APP =====
export default function MediclApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeCategory, setActiveCategory] = useState(null);
  const [autoScrollToFeatures, setAutoScrollToFeatures] = useState(false);
  const [fadeKey, setFadeKey] = useState(0);
  const router = useRouter();

  // Navigate to a page: always scroll to top instantly, then swap the page
  const navigateTo = (page) => {
  if (page === 'login') {
    router.push('/login');
    return;
  }

  if (page === 'sign-up') {
    router.push('/signup');
    return;
  }

  if (page === 'forgot-password') {
    router.push('/forgot-password');
    return;
  }

  if (page === 'verify-email') {
    router.push('/verify-email');
    return;
  }

  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  setCurrentPage(page);
  setFadeKey(k => k + 1);
};

  // Plain return to the homepage
  const goHome = () => navigateTo('home');

  // Return to homepage AND glide down to the feature cards
  const goHomeAndScrollToFeatures = () => {
    setAutoScrollToFeatures(true);
    navigateTo('home');
  };

  return (
    <>
      <style>{`
        html, body {
          scroll-behavior: smooth;
        }
        @keyframes pageFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .page-fade {
          animation: pageFadeIn 0.35s ease-out forwards;
        }
      `}</style>

      <div key={fadeKey} className="page-fade">
        {currentPage === 'home' && (
          <MediclHomepage
            onNavigateToTerminologies={() => navigateTo('categories')}
            onNavigateToVision={() => navigateTo('vision')}
            onNavigateToLogin={() => navigateTo('login')}
            onNavigateToSignUp={() => navigateTo('sign-up')}
            autoScrollToFeatures={autoScrollToFeatures}
            onAutoScrollHandled={() => setAutoScrollToFeatures(false)}
          />
        )}
        {currentPage === 'vision' && (
          <TheVisionPage
            onNavigateHome={goHome}
            onExploreMedicle={goHomeAndScrollToFeatures}
          />
        )}
        {currentPage === 'categories' && (
          <TerminologiesCategoriesPage
            onNavigateHome={() => navigateTo('home')}
            onSelectCategory={(cat) => { setActiveCategory(cat); navigateTo('terminologies'); }}
          />
        )}
        {currentPage === 'terminologies' && (
          <TerminologiesPage
            onNavigateHome={() => navigateTo('home')}
            onNavigateToCategories={() => navigateTo('categories')}
            activeCategory={activeCategory}
          />
        )}
        {currentPage === 'login' && (
          <LoginPage
            onNavigateHome={goHome}
            onNavigateToSignUp={() => navigateTo('sign-up')}
          />
        )}
        {currentPage === 'sign-up' && (
          <SignUpPage
            onNavigateHome={goHome}
            onNavigateToLogin={() => navigateTo('login')}
          />
        )}
      </div>
    </>
  );
}
