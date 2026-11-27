import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.page}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.badge}>🚀 WELCOME TO GENORA</div>
        <h1 style={styles.heroTitle}>
          Your Future <br />
          <span style={styles.gradientText}>Starts Here.</span>
        </h1>
        <p style={styles.heroSubtitle}>
          Learn without limits. Create without boundaries. Discover knowledge, develop future-ready skills, and turn your ideas into real-world solutions.
        </p>
        <div style={styles.ctaGroup}>
          <Link to="/auth" style={styles.primaryCta}>
            Explore Platform →
          </Link>
          <Link to="/learn" style={styles.secondaryCta}>
            Discover Courses
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section style={styles.featuresSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.subHeading}>WHAT YOU CAN DO</span>
          <h2 style={styles.sectionTitle}>Everything You Need to Grow.</h2>
          <p style={styles.sectionDesc}>
            One platform. Endless opportunities to learn, develop, and create your future.
          </p>
        </div>

        <div style={styles.grid}>
          {/* Card 1 */}
          <div style={styles.card}>
            <div style={styles.cardTag}>01</div>
            <h3 style={styles.cardTitle}>Learn</h3>
            <p style={styles.cardText}>
              Explore free courses, educational resources, and practical knowledge tailored for young minds.
            </p>
            <Link to="/learn" style={styles.cardLink}>
              Explore Learning →
            </Link>
          </div>

          {/* Card 2 */}
          <div style={styles.card}>
            <div style={styles.cardTag}>02</div>
            <h3 style={styles.cardTitle}>Build Skills</h3>
            <p style={styles.cardText}>
              Develop coding, communication, design, and technical skills essential for tomorrow.
            </p>
            <Link to="/skills" style={styles.cardLink}>
              Discover Skills →
            </Link>
          </div>

          {/* Card 3 */}
          <div style={styles.card}>
            <div style={styles.cardTag}>03</div>
            <h3 style={styles.cardTitle}>Career Paths</h3>
            <p style={styles.cardText}>
              Discover internships, tech roadmaps, and career opportunities to fast-track your success.
            </p>
            <Link to="/career" style={styles.cardLink}>
              Explore Careers →
            </Link>
          </div>

          {/* Card 4 */}
          <div style={styles.card}>
            <div style={styles.cardTag}>04</div>
            <h3 style={styles.cardTitle}>Real Impact</h3>
            <p style={styles.cardText}>
              Build web tools or apps that solve daily community problems, education gaps, or local accessibility.
            </p>
            <Link to="/impact" style={styles.cardLink}>
              See Student Projects →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Ultra-Modern Dark Glassmorphic Styles
const styles = {
  page: {
    minHeight: "100vh",
    color: "#ffffff",
    padding: "40px 20px 80px 20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  hero: {
    textAlign: "center",
    padding: "60px 20px 80px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  badge: {
    display: "inline-block",
    padding: "6px 16px",
    borderRadius: "20px",
    background: "rgba(56, 189, 248, 0.1)",
    border: "1px solid rgba(56, 189, 248, 0.3)",
    color: "#38bdf8",
    fontSize: "0.85rem",
    fontWeight: "700",
    letterSpacing: "1px",
    marginBottom: "20px",
  },
  heroTitle: {
    fontSize: "3.5rem",
    fontWeight: "900",
    lineHeight: "1.1",
    margin: "0 0 20px 0",
    letterSpacing: "-1px",
  },
  gradientText: {
    background: "linear-gradient(135deg, #38bdf8 0%, #818cf8 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  heroSubtitle: {
    maxWidth: "680px",
    fontSize: "1.15rem",
    color: "#94a3b8",
    lineHeight: "1.6",
    margin: "0 0 35px 0",
  },
  ctaGroup: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  primaryCta: {
    padding: "14px 28px",
    borderRadius: "10px",
    background: "#38bdf8",
    color: "#0c1425",
    fontWeight: "800",
    fontSize: "1rem",
    textDecoration: "none",
    boxShadow: "0 0 20px rgba(56, 189, 248, 0.4)",
  },
  secondaryCta: {
    padding: "14px 28px",
    borderRadius: "10px",
    background: "rgba(30, 41, 59, 0.7)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    color: "#cbd5e1",
    fontWeight: "600",
    fontSize: "1rem",
    textDecoration: "none",
  },
  featuresSection: {
    marginTop: "40px",
  },
  sectionHeader: {
    textAlign: "center",
    marginBottom: "50px",
  },
  subHeading: {
    color: "#38bdf8",
    fontSize: "0.85rem",
    fontWeight: "800",
    letterSpacing: "2px",
  },
  sectionTitle: {
    fontSize: "2.2rem",
    fontWeight: "800",
    margin: "10px 0",
  },
  sectionDesc: {
    color: "#94a3b8",
    fontSize: "1rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "rgba(15, 23, 42, 0.65)",
    backdropFilter: "blur(12px)",
    borderRadius: "16px",
    border: "1px solid rgba(56, 189, 248, 0.15)",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "relative",
  },
  cardTag: {
    fontSize: "1.8rem",
    fontWeight: "900",
    color: "rgba(56, 189, 248, 0.25)",
    marginBottom: "10px",
  },
  cardTitle: {
    fontSize: "1.35rem",
    fontWeight: "700",
    margin: "0 0 10px 0",
    color: "#ffffff",
  },
  cardText: {
    color: "#94a3b8",
    fontSize: "0.95rem",
    lineHeight: "1.5",
    marginBottom: "20px",
  },
  cardLink: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "0.95rem",
  },
};