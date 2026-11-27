import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <Link to="/" style={styles.logoLink}>
          GEN<span style={{ color: '#38bdf8' }}>ORA</span>
        </Link>
      </div>
      <div style={styles.navLinks}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/learn" style={styles.link}>Learn</Link>
        <Link to="/skills" style={styles.link}>Skills</Link>
        <Link to="/career" style={styles.link}>Career</Link>
        <Link to="/impact" style={styles.link}>Impact</Link>
        
        {/* Get Started Button */}
        <Link to="/auth" style={styles.authBtn}>
          Get Started
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    background: 'rgba(12, 20, 37, 0.9)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(56, 189, 248, 0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: '800',
    letterSpacing: '1px',
  },
  logoLink: {
    color: '#ffffff',
    textDecoration: 'none',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
  },
  link: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'color 0.2s',
  },
  authBtn: {
    padding: '8px 18px',
    borderRadius: '8px',
    background: '#38bdf8',
    color: '#0c1425',
    fontWeight: '700',
    textDecoration: 'none',
    fontSize: '0.9rem',
    boxShadow: '0 0 10px rgba(56, 189, 248, 0.3)',
  },
};