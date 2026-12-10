import React, { useState } from "react";

const tracksData = [
  {
    id: "frontend",
    badge: "High Demand",
    title: "Frontend Developer Track",
    time: "3–6 Months",
    description:
      "Build responsive UIs, master component-driven architectures, and deploy web applications to production.",
    videoId: "bMknfKXIFA8", // React Course - Beginner's Tutorial (freeCodeCamp)
    topics: [
      "HTML5 Semantic Structure & Accessibility",
      "CSS3 Flexbox, Grid & Responsive Design",
      "Modern JavaScript (ES6+, Async/Await, DOM)",
      "React.js (Components, Hooks, State Management)",
      "Tailwind CSS & UI Component Libraries",
      "Git, GitHub & Vercel Deployment",
    ],
  },
  {
    id: "fullstack",
    badge: "Comprehensive",
    title: "Full-Stack Engineer Track",
    time: "6–9 Months",
    description:
      "Connect frontend applications with robust backend databases, authentication layers, and secure APIs.",
    videoId: "nu_pCVPKzTk", // Full Stack Web Development (freeCodeCamp)
    topics: [
      "Frontend Mastery (React / Next.js)",
      "Node.js & Express.js REST APIs",
      "PostgreSQL & Supabase Database Design",
      "JWT & OAuth User Authentication",
      "Server-Side Validation & Error Handling",
      "Production Hosting, Env Variables & CI/CD",
    ],
  },
  {
    id: "mobile",
    badge: "Innovative",
    title: "Mobile App Creator Track",
    time: "4–6 Months",
    description:
      "Package web experiences into high-performing Android and iOS applications using modern WebViews and native bridges.",
    videoId: "0-S5a0eXPoc", // React Native Tutorial (Programming with Mosh)
    topics: [
      "Mobile UI/UX & Touch Navigation Patterns",
      "React Native / Flutter Core Components",
      "Android WebView & Native Bridge Basics",
      "Device APIs (Camera, Storage, Notifications)",
      "App Icons, Splash Screens & APK/AAB Builds",
      "Play Store & App Store Publishing",
    ],
  },
  {
    id: "ai-ml",
    badge: "Trending",
    title: "AI & Python Developer Track",
    time: "4–6 Months",
    description:
      "Learn Python programming, integrate LLM APIs, and build intelligent automation tools and AI assistants.",
    videoId: "rfscVS0vtbw", // Python for Beginners (freeCodeCamp)
    topics: [
      "Python Fundamentals & Data Structures",
      "Working with APIs & JSON Data",
      "Prompt Engineering & LLM Integration",
      "Speech Recognition & Audio Processing",
      "Building AI Assistants & Chatbots",
      "Deploying Python Apps (Streamlit / FastAPI)",
    ],
  },
  {
    id: "backend-cloud",
    badge: "Essential",
    title: "Backend & Cloud DevOps Track",
    time: "4–7 Months",
    description:
      "Design scalable server architectures, manage Linux environments, and automate cloud deployments.",
    videoId: "3c-iBn73dDE", // Docker Tutorial for Beginners
    topics: [
      "Linux Command Line & Shell Scripting",
      "Database Indexing, Caching & Optimization",
      "Docker Containers & Microservices",
      "Cloud Hosting (AWS, Render, Supabase, Vercel)",
      "API Security, Rate Limiting & CORS",
      "Monitoring, Logs & Performance Tuning",
    ],
  },
];

export default function Career() {
  const [activeTrack, setActiveTrack] = useState(null);
  const [completedTopics, setCompletedTopics] = useState({});

  const toggleTopic = (trackId, topicIndex) => {
    const key = `${trackId}-${topicIndex}`;
    setCompletedTopics((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.heading}>Career Pathways</h1>
        <p style={styles.subheading}>
          Structured professional pathways, milestone roadmaps, and interactive progress trackers.
        </p>
      </div>

      {/* Track Cards Grid */}
      <div style={styles.grid}>
        {tracksData.map((track) => (
          <div key={track.id} style={styles.card}>
            <div>
              <span style={styles.badge}>{track.badge}</span>
              <h2 style={styles.cardTitle}>{track.title}</h2>
              <p style={styles.time}>⏳ Estimated Time: {track.time}</p>
              <p style={styles.description}>{track.description}</p>
            </div>

            <button
              style={styles.button}
              onClick={() => setActiveTrack(track)}
            >
              View Roadmap & Video →
            </button>
          </div>
        ))}
      </div>

      {/* Roadmap & Video Modal */}
      {activeTrack && (
        <div style={styles.modalOverlay} onClick={() => setActiveTrack(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <div>
                <span style={styles.badge}>{activeTrack.badge}</span>
                <h2 style={{ ...styles.cardTitle, marginTop: "10px" }}>
                  {activeTrack.title}
                </h2>
              </div>
              <button
                style={styles.closeBtn}
                onClick={() => setActiveTrack(null)}
              >
                ✕
              </button>
            </div>

            {/* Embedded YouTube Video */}
<div style={{ marginTop: "-14px", marginBottom: "20px", textAlign: "right" }}>
  <a
    href={`https://www.youtube.com/watch?v=${activeTrack.videoId}`}
    target="_blank"
    rel="noopener noreferrer"
    style={{ color: "#38bdf8", fontSize: "0.9rem", textDecoration: "none" }}
  >
    Watch on YouTube ↗
  </a>
</div>

            {/* Interactive Milestone Roadmap */}
            <h3 style={styles.roadmapHeading}>Learning Roadmap</h3>
            <div style={styles.topicList}>
              {activeTrack.topics.map((topic, index) => {
                const isDone = !!completedTopics[`${activeTrack.id}-${index}`];
                return (
                  <label
                    key={index}
                    style={{
                      ...styles.topicItem,
                      borderColor: isDone ? "#38bdf8" : "#1e293b",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggleTopic(activeTrack.id, index)}
                      style={styles.checkbox}
                    />
                    <span
                      style={{
                        textDecoration: isDone ? "line-through" : "none",
                        color: isDone ? "#94a3b8" : "#f8fafc",
                      }}
                    >
                      {index + 1}. {topic}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#060b16",
    color: "#f8fafc",
    padding: "48px 24px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  header: {
    textAlign: "center",
    maxWidth: "720px",
    margin: "0 auto 48px auto",
  },
  heading: {
    fontSize: "2.25rem",
    fontWeight: "700",
    marginBottom: "12px",
    color: "#ffffff",
  },
  subheading: {
    fontSize: "1.05rem",
    color: "#94a3b8",
    lineHeight: "1.6",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "24px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "#0b1324",
    border: "1px solid #1e293b",
    borderRadius: "16px",
    padding: "28px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "24px",
  },
  badge: {
    display: "inline-block",
    backgroundColor: "#132a4a",
    color: "#38bdf8",
    fontSize: "0.75rem",
    fontWeight: "600",
    padding: "4px 12px",
    borderRadius: "999px",
  },
  cardTitle: {
    fontSize: "1.35rem",
    fontWeight: "700",
    margin: "14px 0 8px 0",
    color: "#ffffff",
  },
  time: {
    fontSize: "0.9rem",
    fontWeight: "600",
    color: "#cbd5e1",
    marginBottom: "12px",
  },
  description: {
    fontSize: "0.95rem",
    color: "#94a3b8",
    lineHeight: "1.6",
  },
  button: {
    width: "100%",
    backgroundColor: "#38bdf8",
    color: "#060b16",
    border: "none",
    borderRadius: "10px",
    padding: "12px 16px",
    fontSize: "0.95rem",
    fontWeight: "700",
    cursor: "pointer",
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.78)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "#0b1324",
    border: "1px solid #1e293b",
    borderRadius: "16px",
    maxWidth: "750px",
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: "28px",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "20px",
  },
  closeBtn: {
    background: "#1e293b",
    color: "#f8fafc",
    border: "none",
    borderRadius: "8px",
    width: "36px",
    height: "36px",
    fontSize: "1rem",
    cursor: "pointer",
  },
  videoWrapper: {
    position: "relative",
    paddingBottom: "56.25%",
    height: 0,
    overflow: "hidden",
    borderRadius: "12px",
    marginBottom: "24px",
    border: "1px solid #1e293b",
  },
  iframe: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    border: 0,
  },
  roadmapHeading: {
    fontSize: "1.1rem",
    fontWeight: "700",
    marginBottom: "12px",
    color: "#ffffff",
  },
  topicList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  topicItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 14px",
    backgroundColor: "#060b16",
    border: "1px solid #1e293b",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "0.95rem",
  },
  checkbox: {
    accentColor: "#38bdf8",
    width: "16px",
    height: "16px",
    cursor: "pointer",
  },
};