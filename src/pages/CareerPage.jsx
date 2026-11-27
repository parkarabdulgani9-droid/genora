import React, { useState } from "react";

export default function CareerPage() {
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [enrolled, setEnrolled] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);

  const pathways = [
    {
      id: "frontend",
      title: "Frontend Developer Track",
      timeline: "3–6 Months",
      tag: "High Demand",
      desc: "Build responsive UIs, master component-driven architectures, and deploy web applications to production.",
      steps: [
        "Month 1: HTML5, CSS3, Modern Layouts (Flexbox/Grid)",
        "Month 2: JavaScript (ES6+, DOM Manipulation, Async/Await)",
        "Month 3: React.js Fundamentals & Component State",
        "Month 4-5: Routing, Tailwind/Custom CSS, Supabase Integration",
        "Month 6: Portfolio Projects & Vercel Deployment"
      ]
    },
    {
      id: "fullstack",
      title: "Full-Stack Engineer Track",
      timeline: "6–9 Months",
      tag: "Comprehensive",
      desc: "Connect frontend applications with robust backend databases, authentication layers, and secure APIs.",
      steps: [
        "Month 1-2: Advanced JavaScript & Frontend Basics",
        "Month 3: Node.js, Express, & RESTful APIs",
        "Month 4: Python & Flask Framework Basics",
        "Month 5-6: Supabase Auth, PostgreSQL, & Row Level Security",
        "Month 7-9: Full-Stack Project Building & Production Scaling"
      ]
    },
    {
      id: "mobile",
      title: "Mobile App Creator Track",
      timeline: "4–6 Months",
      tag: "Innovative",
      desc: "Package web experiences into high-performing Android and iOS applications using modern WebViews and native bridges.",
      steps: [
        "Month 1: Responsive Mobile-First Web UI Design",
        "Month 2: JavaScript & PWA (Progressive Web Apps) Setup",
        "Month 3: Android Studio & WebView Configuration",
        "Month 4: Local Server Deployments (Render / Vercel)",
        "Month 5-6: APK Packaging, Testing, and Distribution"
      ]
    },
  ];

  const toggleStep = (step) => {
    if (completedSteps.includes(step)) {
      setCompletedSteps(completedSteps.filter((s) => s !== step));
    } else {
      setCompletedSteps([...completedSteps, step]);
    }
  };

  const calculateProgress = (totalSteps) => {
    if (!totalSteps || totalSteps.length === 0) return 0;
    return Math.round((completedSteps.length / totalSteps.length) * 100);
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <span style={styles.badge}>💼 CAREER ROADMAPS & TRACKERS</span>
        <h1 style={styles.title}>Fast-Track Your Success</h1>
        <p style={styles.subtitle}>
          Structured professional pathways, milestone roadmaps, and interactive progress trackers.
        </p>
      </div>

      <div style={styles.grid}>
        {pathways.map((item, idx) => (
          <div key={idx} style={styles.card}>
            <div>
              <span style={styles.cardTag}>{item.tag}</span>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.timeline}>⏳ Estimated Time: {item.timeline}</p>
              <p style={styles.desc}>{item.desc}</p>
            </div>
            <button 
              style={styles.btn} 
              onClick={() => {
                setSelectedTrack(item);
                setEnrolled(false);
                setCompletedSteps([]);
              }}
            >
              View Roadmap & Track →
            </button>
          </div>
        ))}
      </div>

      {/* Roadmap & Interactive Tracker Modal */}
      {selectedTrack && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>
              <div>
                <span style={styles.modalTag}>{selectedTrack.tag}</span>
                <h2 style={styles.modalTitle}>{selectedTrack.title}</h2>
              </div>
              <button 
                style={styles.closeBtn} 
                onClick={() => setSelectedTrack(null)}
              >
                ✕
              </button>
            </div>
            <p style={styles.modalSubtitle}>Estimated Timeline: <b>{selectedTrack.timeline}</b></p>
            
            {!enrolled ? (
              <>
                <div style={styles.stepsContainer}>
                  <h4 style={styles.stepsHeading}>🎯 Milestone Steps:</h4>
                  {selectedTrack.steps.map((step, sIdx) => (
                    <div key={sIdx} style={styles.stepItemStatic}>
                      <span style={styles.stepBullet}>⚡</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                <button 
                  style={styles.modalActionBtn}
                  onClick={() => setEnrolled(true)}
                >
                  Start This Track Now & Track Progress 🚀
                </button>
              </>
            ) : (
              <>
                {/* Progress Bar Header */}
                <div style={styles.progressHeaderBox}>
                  <div style={styles.progressInfo}>
                    <span style={{ color: "#38bdf8", fontWeight: "700" }}>🟢 Track Enrolled & Active</span>
                    <span style={{ color: "#4ade80", fontWeight: "800" }}>{calculateProgress(selectedTrack.steps)}% Completed</span>
                  </div>
                  <div style={styles.progressBarBg}>
                    <div style={{ ...styles.progressBarFill, width: `${calculateProgress(selectedTrack.steps)}%` }}></div>
                  </div>
                </div>

                <div style={styles.stepsContainer}>
                  <h4 style={styles.stepsHeading}>✅ Mark Your Completed Milestones:</h4>
                  {selectedTrack.steps.map((step, sIdx) => {
                    const isChecked = completedSteps.includes(step);
                    return (
                      <div 
                        key={sIdx} 
                        style={{
                          ...styles.stepItemInteractive,
                          background: isChecked ? "rgba(34, 197, 94, 0.1)" : "rgba(30, 41, 59, 0.6)",
                          border: isChecked ? "1px solid rgba(34, 197, 94, 0.4)" : "1px solid rgba(255, 255, 255, 0.05)"
                        }}
                        onClick={() => toggleStep(step)}
                      >
                        <input 
                          type="checkbox" 
                          checked={isChecked} 
                          onChange={() => {}} 
                          style={styles.checkbox}
                        />
                        <span style={{ color: isChecked ? "#4ade80" : "#cbd5e1", textDecoration: isChecked ? "line-through" : "none" }}>
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <button 
                  style={{ ...styles.modalActionBtn, background: "rgba(30, 41, 59, 0.8)", color: "#cbd5e1", border: "1px solid rgba(255,255,255,0.1)" }}
                  onClick={() => setEnrolled(false)}
                >
                  ← Back to Overview
                </button>
              </>
            )}
          </div>
        </div>
      )}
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
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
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
  },
  cardTag: {
    alignSelf: "flex-start",
    fontSize: "0.75rem",
    padding: "4px 10px",
    borderRadius: "6px",
    background: "rgba(56, 189, 248, 0.2)",
    color: "#38bdf8",
    fontWeight: "700",
    marginBottom: "12px",
    display: "inline-block",
  },
  cardTitle: {
    fontSize: "1.3rem",
    fontWeight: "700",
    margin: "0 0 8px 0",
  },
  timeline: {
    color: "#cbd5e1",
    fontSize: "0.85rem",
    fontWeight: "600",
    marginBottom: "12px",
  },
  desc: {
    color: "#94a3b8",
    fontSize: "0.95rem",
    lineHeight: "1.5",
    marginBottom: "20px",
  },
  btn: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: "none",
    background: "#38bdf8",
    color: "#0c1425",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "0.9rem",
    transition: "all 0.2s ease",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0, 0, 0, 0.8)",
    backdropFilter: "blur(8px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "20px",
  },
  modalCard: {
    width: "100%",
    maxWidth: "580px",
    background: "#0b1329",
    borderRadius: "20px",
    border: "1px solid rgba(56, 189, 248, 0.4)",
    boxShadow: "0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(56, 189, 248, 0.15)",
    padding: "30px",
    position: "relative",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "10px",
  },
  modalTag: {
    fontSize: "0.75rem",
    padding: "4px 10px",
    borderRadius: "6px",
    background: "rgba(56, 189, 248, 0.2)",
    color: "#38bdf8",
    fontWeight: "700",
    display: "inline-block",
    marginBottom: "8px",
  },
  modalTitle: {
    fontSize: "1.5rem",
    fontWeight: "800",
    color: "#ffffff",
    margin: 0,
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "#94a3b8",
    fontSize: "1.4rem",
    cursor: "pointer",
    padding: "4px",
  },
  modalSubtitle: {
    color: "#94a3b8",
    fontSize: "0.95rem",
    marginBottom: "20px",
  },
  stepsContainer: {
    background: "rgba(15, 23, 42, 0.8)",
    borderRadius: "12px",
    padding: "16px",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  stepsHeading: {
    fontSize: "0.95rem",
    color: "#38bdf8",
    margin: "0 0 4px 0",
    fontWeight: "700",
  },
  stepItemStatic: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    color: "#cbd5e1",
    fontSize: "0.9rem",
    lineHeight: "1.4",
  },
  stepItemInteractive: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  stepBullet: {
    fontSize: "0.8rem",
    marginTop: "2px",
  },
  checkbox: {
    width: "18px",
    height: "18px",
    accentColor: "#4ade80",
    cursor: "pointer",
  },
  progressHeaderBox: {
    background: "rgba(15, 23, 42, 0.9)",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid rgba(74, 222, 128, 0.3)",
    marginBottom: "15px",
  },
  progressInfo: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
    fontSize: "0.85rem",
  },
  progressBarBg: {
    width: "100%",
    height: "8px",
    background: "rgba(255, 255, 255, 0.1)",
    borderRadius: "4px",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    background: "linear-gradient(90deg, #38bdf8, #4ade80)",
    transition: "width 0.3s ease",
  },
  modalActionBtn: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
    color: "#0c1425",
    fontSize: "1rem",
    fontWeight: "800",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(56, 189, 248, 0.3)",
  },
};