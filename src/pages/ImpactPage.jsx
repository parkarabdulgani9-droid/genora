import React, { useState } from "react";

export default function ImpactPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const projects = [
    {
      id: "ai-assistant",
      title: "AI Voice & Text Assistant",
      category: "Artificial Intelligence",
      badge: "AI & ML",
      desc: "A custom Python-powered intelligent assistant integrated with LLM APIs for task automation and interactive query processing.",
      tech: ["Python", "Flask", "Gemini API", "Streamlit"],
      codeSnippet: `import os\nimport google.generativeai as genai\n\ngenai.configure(api_key=os.getenv("GEMINI_API_KEY"))\nmodel = genai.GenerativeModel('gemini-pro')\n\ndef generate_response(prompt):\n    response = model.generate_content(prompt)\n    return response.text\n\nprint(generate_response("Explain quantum computing in simple terms."))`,
      demoOutput: "🟢 AI Agent initialized successfully...\n> Prompt: Explain quantum computing\n> Output: Quantum computing uses qubits that can exist in multiple states simultaneously...",
      ytTitle: "Python AI & Chatbot Development Full Course",
      ytUrl: "https://www.youtube.com/watch?v=kqtD5dpn9C8",
      ytChannel: "freeCodeCamp.org"
    },
    {
      id: "portfolio-builder",
      title: "Cyber-Cyan Glassmorphic Portfolio",
      category: "Frontend Architecture",
      badge: "UI/UX",
      desc: "A high-performance modern web application featuring backdrop-blur filters, dynamic color modes, and interactive component state.",
      tech: ["React.js", "Vite", "CSS3", "Vercel"],
      codeSnippet: `import React from 'react';\n\nexport default function Card({ title, desc }) {\n  return (\n    <div className="glass-card">\n      <h3>{title}</h3>\n      <p>{desc}</p>\n    </div>\n  );\n}`,
      demoOutput: "🎨 Rendering UI Components...\n[✓] Glassmorphic theme loaded\n[✓] Responsive breakpoints verified\n[✓] Deployed on Vercel Edge Network",
      ytTitle: "How To Create Portfolio Website In React JS",
      ytUrl: "https://www.youtube.com/watch?v=hkHHwA-vEyQ",
      ytChannel: "GreatStack"
    },
    {
      id: "web3-voting",
      title: "Decentralized Voting DApp",
      category: "Blockchain & Web3",
      badge: "Blockchain",
      desc: "A tamper-proof smart contract architecture deployed on Ethereum testnet for secure electronic voting.",
      tech: ["Solidity", "Ethers.js", "React", "Hardhat"],
      codeSnippet: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.0;\n\ncontract Voting {\n    mapping(string => uint256) public votesReceived;\n    \n    function voteForCandidate(string memory candidate) public {\n        votesReceived[candidate] += 1;\n    }\n}`,
      demoOutput: "⛓️ Web3 Provider Connected...\n[✓] Smart Contract Compiled\n[✓] Transaction Hash: 0x71a...f92\n[✓] Vote Recorded On-Chain",
      ytTitle: "Solidity, Smart Contracts & DApp Full Course",
      ytUrl: "https://www.youtube.com/watch?v=M576WGiDBdQ",
      ytChannel: "freeCodeCamp.org"
    },
    {
      id: "task-api",
      title: "Cloud-Native Task Manager API",
      category: "Backend & Cloud",
      badge: "DevOps",
      desc: "A RESTful API infrastructure with Supabase database synchronization, Row-Level Security, and Docker containerization.",
      tech: ["Node.js", "Express", "Supabase", "Docker"],
      codeSnippet: `const express = require('express');\nconst app = express();\n\napp.get('/api/tasks', async (req, res) => {\n  const { data, error } = await supabase.from('tasks').select('*');\n  if (error) return res.status(500).json(error);\n  res.json(data);\n});`,
      demoOutput: "🐳 Docker Container Running on Port 5000...\n[✓] Connected to Supabase PostgreSQL\n[✓] JWT Auth Middleware Active",
      ytTitle: "Docker with Node.js Tutorial (Hindi)",
      ytUrl: "https://www.youtube.com/watch?v=VQwkOjWIorM",
      ytChannel: "Code Step By Step"
    },
    {
      id: "flutter-app",
      title: "Cross-Platform Mobile App with Flutter",
      category: "Mobile Development",
      badge: "Mobile UI",
      desc: "Build smooth Android and iOS applications from a single Dart codebase with reusable widgets, navigation, and API integration.",
      tech: ["Flutter", "Dart", "REST API", "Material UI"],
      codeSnippet: `import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MaterialApp(home: StatusScreen()));\n\nclass StatusScreen extends StatelessWidget {\n  const StatusScreen({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return const Scaffold(body: Center(child: Text('Flutter App Ready')));\n  }\n}`,
      demoOutput: "📱 Launching Flutter Debug Session...\n[✓] Widget tree compiled\n[✓] State synced across screens\n[✓] Connected to backend service",
      ytTitle: "Flutter Full Course for Beginners in Hindi",
      ytUrl: "https://www.youtube.com/watch?v=56xvk6OHTpM",
      ytChannel: "NeatRoots"
    },
    {
      id: "mern-stack-app",
      title: "Full-Stack MERN Project Builder",
      category: "Full-Stack Web",
      badge: "Full-Stack",
      desc: "End-to-end web application connecting a React frontend with Express/Node.js REST endpoints and MongoDB collections.",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      codeSnippet: `import express from "express";\nconst router = express.Router();\n\nrouter.get("/health", (req, res) => {\n  res.json({ status: "ok", service: "mern-api" });\n});\n\nexport default router;`,
      demoOutput: "🌐 Full-Stack Server Active on Port 4000...\n[✓] MongoDB cluster connected\n[✓] React client bound to API routes",
      ytTitle: "Full Stack React Node MongoDB Project",
      ytUrl: "https://www.youtube.com/watch?v=FN0Hm7MMecQ",
      ytChannel: "YouTube Tutorial"
    }
  ];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <span style={styles.badge}>🚀 IMPACT & PROJECT TUTORIAL LAB</span>
        <h1 style={styles.title}>Explore Student Projects & Videos</h1>
        <p style={styles.subtitle}>
          Real-world applications, source code inspection, and direct watch video guides.
        </p>
      </div>

      <div style={styles.grid}>
        {projects.map((proj) => (
          <div key={proj.id} style={styles.card}>
            <div>
              <span style={styles.cardBadge}>{proj.badge}</span>
              <h3 style={styles.cardTitle}>{proj.title}</h3>
              <p style={styles.categoryText}>📁 Category: {proj.category}</p>
              <p style={styles.desc}>{proj.desc}</p>
              <div style={styles.techStack}>
                {proj.tech.map((t, idx) => (
                  <span key={idx} style={styles.techTag}>{t}</span>
                ))}
              </div>
            </div>
            <button
              style={styles.btn}
              onClick={() => {
                setSelectedProject(proj);
                setActiveTab("overview");
              }}
            >
              Inspect Project & Video Guide →
            </button>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>
              <div>
                <span style={styles.modalBadge}>{selectedProject.badge}</span>
                <h2 style={styles.modalTitle}>{selectedProject.title}</h2>
              </div>
              <button style={styles.closeBtn} onClick={() => setSelectedProject(null)}>✕</button>
            </div>

            <div style={styles.tabsHeader}>
              <button
                style={{
                  ...styles.tabBtn,
                  borderBottom: activeTab === "overview" ? "2px solid #38bdf8" : "none",
                  color: activeTab === "overview" ? "#38bdf8" : "#94a3b8"
                }}
                onClick={() => setActiveTab("overview")}
              >
                Overview & Video
              </button>
              <button
                style={{
                  ...styles.tabBtn,
                  borderBottom: activeTab === "code" ? "2px solid #38bdf8" : "none",
                  color: activeTab === "code" ? "#38bdf8" : "#94a3b8"
                }}
                onClick={() => setActiveTab("code")}
              >
                Source Code
              </button>
              <button
                style={{
                  ...styles.tabBtn,
                  borderBottom: activeTab === "demo" ? "2px solid #38bdf8" : "none",
                  color: activeTab === "demo" ? "#38bdf8" : "#94a3b8"
                }}
                onClick={() => setActiveTab("demo")}
              >
                Live Output
              </button>
            </div>

            {activeTab === "overview" && (
              <div style={styles.tabContent}>
                <p style={styles.modalDesc}>{selectedProject.desc}</p>

                <div style={styles.videoBox}>
                  <div style={styles.videoHeader}>
                    <span style={styles.videoIcon}>▶️</span>
                    <span style={styles.videoLabel}>Watch Video Guide</span>
                  </div>
                  <h5 style={styles.videoTitle}>{selectedProject.ytTitle}</h5>
                  <p style={styles.videoChannel}>Channel: {selectedProject.ytChannel}</p>
                  <button
                    onClick={() => window.open(selectedProject.ytUrl, "_blank", "noopener,noreferrer")}
                    style={styles.ytLinkBtn}
                  >
                    Watch Video on YouTube ↗
                  </button>
                </div>

                <h4 style={styles.subHeading}>Technologies Applied:</h4>
                <div style={styles.techStack}>
                  {selectedProject.tech.map((t, idx) => (
                    <span key={idx} style={styles.techTagBig}>{t}</span>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "code" && (
              <div style={styles.tabContent}>
                <h4 style={styles.subHeading}>💻 Core Implementation Snippet:</h4>
                <pre style={styles.codeBlock}>{selectedProject.codeSnippet}</pre>
              </div>
            )}

            {activeTab === "demo" && (
              <div style={styles.tabContent}>
                <h4 style={styles.subHeading}>⚡ Simulated Terminal Console:</h4>
                <pre style={styles.terminalBlock}>{selectedProject.demoOutput}</pre>
              </div>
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
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  cardBadge: {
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
    margin: "0 0 6px 0",
  },
  categoryText: {
    color: "#cbd5e1",
    fontSize: "0.85rem",
    marginBottom: "10px",
  },
  desc: {
    color: "#94a3b8",
    fontSize: "0.9rem",
    lineHeight: "1.5",
    marginBottom: "15px",
  },
  techStack: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    marginBottom: "20px",
  },
  techTag: {
    background: "rgba(255, 255, 255, 0.05)",
    color: "#cbd5e1",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "0.75rem",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  techTagBig: {
    background: "rgba(56, 189, 248, 0.15)",
    color: "#38bdf8",
    padding: "6px 12px",
    borderRadius: "6px",
    fontSize: "0.85rem",
    border: "1px solid rgba(56, 189, 248, 0.3)",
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
    maxWidth: "600px",
    background: "#0b1329",
    borderRadius: "20px",
    border: "1px solid rgba(56, 189, 248, 0.4)",
    padding: "24px",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "10px",
  },
  modalBadge: {
    fontSize: "0.75rem",
    padding: "4px 10px",
    borderRadius: "6px",
    background: "rgba(56, 189, 248, 0.2)",
    color: "#38bdf8",
    fontWeight: "700",
    marginBottom: "6px",
    display: "inline-block",
  },
  modalTitle: {
    fontSize: "1.4rem",
    fontWeight: "800",
    margin: 0,
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "#94a3b8",
    fontSize: "1.4rem",
    cursor: "pointer",
  },
  tabsHeader: {
    display: "flex",
    gap: "15px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
    marginBottom: "15px",
  },
  tabBtn: {
    background: "transparent",
    border: "none",
    padding: "10px 0",
    fontWeight: "700",
    cursor: "pointer",
    fontSize: "0.9rem",
  },
  tabContent: {
    padding: "10px 0",
  },
  modalDesc: {
    color: "#cbd5e1",
    lineHeight: "1.6",
    fontSize: "0.95rem",
    marginBottom: "15px",
  },
  subHeading: {
    color: "#38bdf8",
    fontSize: "0.9rem",
    margin: "0 0 10px 0",
  },
  videoBox: {
    background: "rgba(239, 68, 68, 0.1)",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    marginBottom: "20px",
  },
  videoHeader: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "6px",
  },
  videoIcon: {
    fontSize: "1rem",
  },
  videoLabel: {
    fontSize: "0.85rem",
    fontWeight: "700",
    color: "#f87171",
  },
  videoTitle: {
    fontSize: "1rem",
    fontWeight: "700",
    color: "#ffffff",
    margin: "0 0 4px 0",
  },
  videoChannel: {
    fontSize: "0.8rem",
    color: "#94a3b8",
    marginBottom: "10px",
  },
  ytLinkBtn: {
    display: "inline-block",
    padding: "10px 16px",
    borderRadius: "8px",
    background: "#ef4444",
    color: "#ffffff",
    fontSize: "0.85rem",
    fontWeight: "700",
    border: "none",
    cursor: "pointer",
    boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
  },
  codeBlock: {
    background: "#020617",
    color: "#38bdf8",
    padding: "14px",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontFamily: "monospace",
    whiteSpace: "pre-wrap",
    border: "1px solid rgba(56, 189, 248, 0.2)",
  },
  terminalBlock: {
    background: "#000000",
    color: "#4ade80",
    padding: "14px",
    borderRadius: "8px",
    fontSize: "0.85rem",
    fontFamily: "monospace",
    whiteSpace: "pre-wrap",
    border: "1px solid rgba(74, 222, 128, 0.3)",
  },
};