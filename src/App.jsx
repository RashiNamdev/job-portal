import React, { useState, useEffect } from 'react';
import { Briefcase, GraduationCap, Building2, BookOpen, ArrowRight, Star, Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import JobPortal from './JobPortal';
import DSASheet from './DSASheet';
import PrepHub from './PrepHub';
import CompanyGuide from './CompanyGuide';

const Navbar = ({ activeSection, setActiveSection, theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { id: 'jobs', label: 'Jobs', icon: <Briefcase size={18} /> },
    { id: 'prep', label: 'Preparation', icon: <GraduationCap size={18} /> },
    { id: 'companies', label: 'Companies', icon: <Building2 size={18} /> },
    { id: 'dsa', label: 'DSA Sheet', icon: <BookOpen size={18} /> }
  ];

  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: '1rem',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '95%',
      maxWidth: '1200px',
      borderRadius: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.75rem 1.5rem',
      zIndex: 1000,
    }}>
      <div 
        onClick={() => setActiveSection('hero')}
        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
      >
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))', 
          width: '32px', 
          height: '32px', 
          borderRadius: '8px', 
          display: 'grid', 
          placeItems: 'center',
          color: 'white',
          fontWeight: '800',
          fontSize: '1rem',
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
        }}>A</div>
        <span style={{ fontWeight: '800', fontSize: '1.25rem', letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Aura</span>
      </div>

      <div style={{ display: 'flex', gap: '0.25rem' }} className="nav-desktop">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            style={{
              padding: '0.6rem 1rem',
              borderRadius: '12px',
              color: activeSection === item.id ? 'white' : 'var(--text-muted)',
              background: activeSection === item.id ? 'rgba(255,255,255,0.08)' : 'transparent',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9rem',
              transition: 'all 0.2s ease'
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button 
          onClick={toggleTheme}
          style={{ 
            padding: '0.6rem', 
            borderRadius: '12px', 
            background: 'rgba(255,255,255,0.05)', 
            color: 'var(--text)',
            display: 'grid',
            placeItems: 'center',
            border: '1px solid var(--border)'
          }}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        
        <button style={{
          background: 'var(--primary)',
          color: 'white',
          padding: '0.6rem 1.25rem',
          borderRadius: '12px',
          fontWeight: '700',
          fontSize: '0.85rem',
          boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
          border: '1px solid rgba(255,255,255,0.1)'
        }} className="nav-desktop">Join Now</button>
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{ padding: '0.5rem', color: 'white', display: 'none' }}
          className="mobile-menu-toggle"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Portal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass"
            style={{
              position: 'absolute',
              top: '80px',
              left: 0,
              width: '100%',
              borderRadius: '20px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              zIndex: 999
            }}
          >
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => { setActiveSection(item.id); setIsOpen(false); }}
                style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  color: activeSection === item.id ? 'var(--primary)' : 'white',
                  background: 'rgba(255,255,255,0.03)',
                  textAlign: 'left',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onExplore }) => (
  <section className="section-padding" style={{ paddingTop: '160px', position: 'relative' }}>
    <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', textAlign: 'left' }}>
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        style={{ flex: 1 }}
      >
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          background: 'rgba(99, 102, 241, 0.1)', 
          padding: '0.6rem 1.25rem', 
          borderRadius: '100px',
          color: 'var(--primary)',
          fontSize: '0.9rem',
          fontWeight: '700',
          marginBottom: '2rem',
          border: '1px solid rgba(99, 102, 241, 0.2)'
        }}>
          <Sparkles size={16} />
          <span>The Future of Career Preparation</span>
        </div>
        <h1 style={{ margin: '0 0 1.5rem' }}>
          Your Career, <span style={{ color: 'var(--primary)' }}>Evolved.</span>
        </h1>
        <p className="lead" style={{ margin: '0 0 3rem', fontSize: '1.25rem' }}>
          A premium ecosystem for elite tech placements and structured learning.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }} className="hero-buttons">
          <button 
            onClick={() => onExplore('jobs')}
            style={{
              background: 'var(--primary)',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '14px',
              fontWeight: '700',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              justifyContent: 'center'
            }}
          >
            Explore Jobs <ArrowRight size={18} />
          </button>
          <button 
            onClick={() => onExplore('prep')}
            className="glass" 
            style={{
              padding: '1rem 2rem',
              borderRadius: '14px',
              fontWeight: '700',
              fontSize: '1rem',
              justifyContent: 'center'
            }}
          >
            Master Prep
          </button>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{ flex: 1, display: 'flex', justifyContent: 'center' }}
        className="nav-desktop"
      >
        <div style={{ position: 'relative' }}>
           <img 
            src="/hero-banner.png" 
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000"; }}
            alt="Hero Banner" 
            style={{ 
              width: '100%', 
              maxWidth: '500px', 
              borderRadius: '30px', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              transform: 'perspective(1000px) rotateY(-5deg) rotateX(5deg)',
              border: '1px solid var(--border)'
            }} 
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '30px',
            background: 'linear-gradient(45deg, rgba(99, 102, 241, 0.2), transparent)',
            pointerEvents: 'none'
          }}></div>
        </div>
      </motion.div>
    </div>
  </section>
);

const App = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const renderContent = () => {
    switch(activeSection) {
      case 'jobs': return <JobPortal />;
      case 'dsa': return <DSASheet />;
      case 'prep': return <PrepHub />;
      case 'companies': return <CompanyGuide />;
      default: return null;
    }
  };

  const getTitle = () => {
    switch(activeSection) {
      case 'jobs': return "Premium Tech Roles";
      case 'dsa': return "Master Data Structures";
      case 'prep': return "Comprehensive Preparation";
      case 'companies': return "Company Hiring Insights";
      default: return "";
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--background)' }}>
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        theme={theme}
        toggleTheme={toggleTheme}
      />
      
      <AnimatePresence mode="wait">
        {activeSection === 'hero' ? (
          <motion.div key="hero" exit={{ opacity: 0, y: -50 }} transition={{ duration: 0.5 }}>
            <Hero onExplore={setActiveSection} />
            <section className="container section-padding">
               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                {[
                  { title: "Job Board", desc: "Curated roles from top tech giants.", icon: <Briefcase />, color: "var(--primary)", id: 'jobs' },
                  { title: "Prep Hub", desc: "Notes and practice for every stage.", icon: <GraduationCap />, color: "var(--secondary)", id: 'prep' },
                  { title: "Company DNA", desc: "Inside look at hiring processes.", icon: <Building2 />, color: "var(--accent)", id: 'companies' },
                  { title: "DSA Forge", desc: "Topic-wise mastery sheets.", icon: <BookOpen />, color: "#f59e0b", id: 'dsa' }
                ].map((f, i) => (
                  <div key={i} onClick={() => setActiveSection(f.id)} className="glass-card" style={{ padding: '2.5rem', cursor: 'pointer' }}>
                    <div style={{ color: f.color, marginBottom: '1.5rem' }}>{React.cloneElement(f.icon, { size: 32 })}</div>
                    <h3 style={{ marginBottom: '0.75rem' }}>{f.title}</h3>
                    <p style={{ color: 'var(--text-muted)' }}>{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="container"
            style={{ paddingTop: '100px', paddingBottom: '80px' }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1.25rem', gap: '1rem' }}>
              <div>
                <button 
                  onClick={() => setActiveSection('hero')}
                  style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.85rem', marginBottom: '0.25rem', display: 'block' }}
                >
                  ← Back to Home
                </button>
                <h2 style={{ marginBottom: 0 }}>{getTitle()}</h2>
              </div>
              <p style={{ color: 'var(--text-muted)', maxWidth: '350px', textAlign: 'right', fontSize: '0.9rem' }} className="nav-desktop">
                Explore our curated resources designed to help you land your next big role in tech.
              </p>
            </div>
            {renderContent()}
          </motion.div>
        )}
      </AnimatePresence>

      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--border)', textAlign: 'center', background: 'rgba(0,0,0,0.2)' }}>
        <div className="container">
          <div style={{ fontWeight: '800', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Aura</div>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Empowering the next generation of tech leaders.</p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
