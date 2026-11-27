import React from "react";

export default function SkillsPage() {
  const skillCategories = [
    {
      category: "Frontend Engineering",
      skills: ["React.js", "JavaScript (ES6+)", "CSS3 / Glassmorphism", "Vite Tools"],
    },
    {
      category: "Backend & Databases",
      skills: ["Node.js", "Python / Flask", "Supabase Auth & SQL", "RESTful APIs"],
    },
    {
      category: "Mobile & Interactive",
      skills: ["Android Studio", "WebView Apps", "Three.js 3D Rendering", "UI Animations"],
    },
    {
      category: "Professional Growth",
      skills: ["Logic & Problem Solving", "System Design", "Git Repository Structuring", "Project Deployment"],
    },
  ];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <span style={styles.badge}>⚡ FUTURE-READY SKILLS</span>
        <h1 style={styles.title}>Build Your Tech Stack</h1>
        <p style={styles.subtitle}>
          Track essential capabilities required for modern software engineering and creative development.
        </p>
      </div>

      <div style={styles.grid}>
        {skillCategories.map((item, idx) => (
          <div key={idx} style={styles.card}>
            <h3 style={styles.categoryTitle}>{item.category}</h3>
            <ul style={styles.list}>
              {item.skills.map((skill, sIdx) => (
                <li key={sIdx} style={styles.listItem}>
                  <span style={styles.dot}>🔹</span> {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    color: "#ffffff",
    padding: "40px 20px 80px 20px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "50px",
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
    marginBottom: "15px",
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: "800",
    margin: "0 0 10px 0",
  },
  subtitle: {
    color: "#94a3b8",
    fontSize: "1.1rem",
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
  },
  categoryTitle: {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#38bdf8",
    marginBottom: "20px",
    borderBottom: "1px solid rgba(56, 189, 248, 0.2)",
    paddingBottom: "10px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  listItem: {
    color: "#cbd5e1",
    fontSize: "0.95rem",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  dot: {
    fontSize: "0.8rem",
  },
};