import React, { useState } from "react";

export default function LearnPage() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [readingMode, setReadingMode] = useState(false);

  const courses = [
    {
      title: "C++ & Data Structures (DSA)",
      level: "Beginner to Intermediate",
      badge: "Core Tech",
      desc: "Master memory management, STL, object-oriented programming, and coding interview algorithms.",
      lessons: [
        "Module 1: C++ Syntax, Pointers, and References",
        "Module 2: Standard Template Library (STL) Vectors & Maps",
        "Module 3: Sorting, Searching, and Recursion Logic",
        "Module 4: Advanced Data Structures (Trees, Graphs)"
      ],
      content: "C++ is essential for high-performance computing and core competitive programming interviews. This track builds rock-solid logical problem-solving foundations.",
      fullReadingText: "Welcome to C++ & DSA!\n\n1. Pointers & Memory: Manage heap and stack allocations safely.\n2. STL: Utilize built-in containers for fast coding.\n3. Algorithms: Solve complex logic challenges efficiently.",
      ytTitle: "C++ Programming Course - Beginner to Advanced",
      ytUrl: "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
      ytChannel: "FreeCodeCamp"
    },
    {
      title: "Java Programming & OOPs",
      level: "Beginner to Advanced",
      badge: "Enterprise",
      desc: "Learn core Java concepts, object-oriented principles, exception handling, and enterprise backend logic.",
      lessons: [
        "Module 1: Java Syntax and JVM Architecture",
        "Module 2: Four Pillars of OOPs (Inheritance, Polymorphism, etc.)",
        "Module 3: Collections Framework and Generics",
        "Module 4: Multithreading and Basic Spring Boot"
      ],
      content: "Java powers enterprise-grade systems and backend services worldwide. Learn clean code architectures and robust class designs.",
      fullReadingText: "Welcome to Java Programming!\n\n1. OOPs: Implement encapsulation and polymorphism.\n2. Collections: Handle dynamic data collections using Lists and Maps.\n3. Backend: Transition into Spring Boot frameworks.",
      ytTitle: "Java Tutorial for Beginners - Full Course",
      ytUrl: "https://www.youtube.com/watch?v=A74TOX803D0",
      ytChannel: "Programming with Mosh"
    },
    {
      title: "C# & Unity Game Development",
      level: "Intermediate",
      badge: "Game Dev",
      desc: "Build interactive 2D/3D games using C# scripting inside the Unity game engine.",
      lessons: [
        "Module 1: C# Basics, Methods, and Classes",
        "Module 2: Unity Editor Interface and Game Objects",
        "Module 3: Physics, Collisions, and Player Controls",
        "Module 4: UI Design and Game Publishing"
      ],
      content: "C# and Unity form the leading engine combination for indie and commercial game development across PC, mobile, and consoles.",
      fullReadingText: "Welcome to C# & Unity!\n\n1. C# Scripting: Write game logic loops and event handlers.\n2. Unity Physics: Manage rigidbodies and trigger boxes.\n3. UI: Build score counters and main menu systems.",
      ytTitle: "Introduction to Game Development with C# and Unity",
      ytUrl: "https://www.youtube.com/watch?v=gB1F9G0JXOo",
      ytChannel: "Brackleys / Game Dev Academy"
    },
    {
      title: "Python for Beginners & Automation",
      level: "Beginner",
      badge: "Essential",
      desc: "Learn core logic, dynamic data structures, scripting, and file automation with Python.",
      lessons: [
        "Module 1: Variables, Data Types, and Operators",
        "Module 2: Control Flow (If-Else Statements, Loops)",
        "Module 3: Functions, Modules, and Error Handling",
        "Module 4: Working with Files and Basic Automation Scripts"
      ],
      content: "Python is designed for high readability and fast automation. Perfect starting point for scripting and powering backend frameworks like Flask.",
      fullReadingText: "Welcome to Python for Beginners!\n\n1. Syntax: Write clean readable python code.\n2. Automation: Create scripts to manage files and data.\n3. APIs: Connect lightweight web routes.",
      ytTitle: "Python for Beginners - Full Course",
      ytUrl: "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
      ytChannel: "Programming with Mosh"
    },
    {
      title: "Web Development Bootcamp",
      level: "Beginner to Advanced",
      badge: "Popular",
      desc: "Master HTML5, CSS3, JavaScript, React, and Supabase to build full-stack web applications.",
      lessons: [
        "Module 1: HTML5 Semantics & CSS3 Flexbox/Grid Layouts",
        "Module 2: Modern JavaScript (ES6+, Arrow Functions, Async/Await)",
        "Module 3: React.js Components, Props, and State Management",
        "Module 4: Connecting Supabase Auth & Realtime Database"
      ],
      content: "Build responsive, high-performance web applications using modern React architecture and secure cloud backends.",
      fullReadingText: "Welcome to Web Development Bootcamp!\n\n1. HTML/CSS: Adaptive layouts using Flexbox/Grid.\n2. JavaScript: Asynchronous fetch requests and ES6 syntax.\n3. React: Component states and hooks.",
      ytTitle: "Complete Web Development Course",
      ytUrl: "https://www.youtube.com/watch?v=nu_pCVPKzTk",
      ytChannel: "FreeCodeCamp"
    },
    {
      title: "Full-Stack Engineering (Node.js)",
      level: "Intermediate",
      badge: "High Demand",
      desc: "Connect frontend applications with robust backend databases, authentication layers, and REST APIs.",
      lessons: [
        "Module 1: Node.js Runtime & Express Server Setup",
        "Module 2: Building RESTful APIs (GET, POST, PUT, DELETE)",
        "Module 3: Connecting SQL/NoSQL Databases",
        "Module 4: JWT Authentication and Security Middleware"
      ],
      content: "Master server-side JavaScript to power multi-user applications with secure authentication and database persistence.",
      fullReadingText: "Welcome to Full-Stack Node.js!\n\n1. Express: Initialize routing frameworks.\n2. APIs: Process JSON payloads.\n3. Security: Encrypt passwords and manage tokens.",
      ytTitle: "Node.js and Express Full Course",
      ytUrl: "https://www.youtube.com/watch?v=Oe421EPjeBE",
      ytChannel: "FreeCodeCamp"
    },
    {
      title: "Mobile App Creator (Android Webview)",
      level: "Intermediate",
      badge: "Innovative",
      desc: "Package web experiences into high-performing Android applications using WebViews and native bridges.",
      lessons: [
        "Module 1: Mobile-First Responsive Web UI Design",
        "Module 2: Progressive Web App (PWA) Manifest Setup",
        "Module 3: Android Studio & WebView Configuration",
        "Module 4: APK Packaging, Signing, and Distribution"
      ],
      content: "Turn web platforms into installable Android applications instantly without rewriting codebases in Kotlin/Swift.",
      fullReadingText: "Welcome to Mobile App Creator!\n\n1. PWA: Configure offline web service workers.\n2. Android Studio: Set up Java WebView containers.\n3. APK: Build and test deployment packages.",
      ytTitle: "Android WebView Tutorial With Progress Bar - Kotlin",
      ytUrl: "https://www.youtube.com/watch?v=1sJFsKtwFP8",
      ytChannel: "CheezyCode"
    },
    {
      title: "Advanced React & Next.js",
      level: "Advanced",
      badge: "Modern Tech",
      desc: "Build lightning-fast production apps with Server-Side Rendering (SSR) and App Router.",
      lessons: [
        "Module 1: Next.js Architecture vs Client React",
        "Module 2: Server Components and Dynamic Routing",
        "Module 3: Data Fetching and Caching Strategies",
        "Module 4: SEO Optimization and Production Deployment"
      ],
      content: "Take your React skills to professional levels by mastering server-side rendering, routing, and high-speed page loads.",
      fullReadingText: "Welcome to Next.js Mastery!\n\n1. SSR: Render pages on server nodes.\n2. Routing: Dynamic directory paths.\n3. SEO: Meta tags and performance scores.",
      ytTitle: "Next.js Full Course for Beginners",
      ytUrl: "https://www.youtube.com/watch?v=ZVnjOPwW4ZA",
      ytChannel: "JavaScript Mastery"
    },
    {
      title: "AI & LLM App Development",
      level: "Intermediate",
      badge: "Future Tech 🚀",
      desc: "Build intelligent apps powered by Large Language Models, OpenAI/Gemini APIs, and Python agents.",
      lessons: [
        "Module 1: Introduction to Prompt Engineering & LLM APIs",
        "Module 2: Building Chatbots with Python & Flask",
        "Module 3: Context Management and Vector Databases",
        "Module 4: Deploying AI Web Agents to Production"
      ],
      content: "Integrate generative AI models, handle API tokens, and build smart interactive software tools for the future.",
      fullReadingText: "Welcome to AI & LLM App Development!\n\n1. Prompts: Structure system instructions.\n2. APIs: Connect Python backends to LLM endpoints.\n3. Agents: Automate multi-step queries.",
      ytTitle: "LangChain Tutorial for Beginners | Build AI Apps with Python",
      ytUrl: "https://www.youtube.com/watch?v=_BxfBw8WuwQ",
      ytChannel: "Intellipaat"
    },
    {
      title: "Cybersecurity & Ethical Hacking",
      level: "Intermediate",
      badge: "Security",
      desc: "Understand network protocols, vulnerability scanning, penetration testing, and secure coding.",
      lessons: [
        "Module 1: Network Fundamentals, TCP/IP, and Ports",
        "Module 2: Common Web Vulnerabilities (OWASP Top 10)",
        "Module 3: Penetration Testing Tools (Wireshark, Nmap)",
        "Module 4: Securing Applications and Preventing Attacks"
      ],
      content: "Protect digital infrastructure by learning how hackers infiltrate networks and how to patch vulnerabilities securely.",
      fullReadingText: "Welcome to Cybersecurity Basics!\n\n1. OWASP Top 10: Defend against SQL injections and XSS.\n2. Scanning: Inspect network ports.\n3. Defense: Encrypt sensitive user data.",
      ytTitle: "Cybersecurity Full Course for Beginners",
      ytUrl: "https://www.youtube.com/watch?v=inWWhr5tnEA",
      ytChannel: "Simplilearn"
    },
    {
      title: "Web3 & Smart Contracts",
      level: "Advanced",
      badge: "Blockchain",
      desc: "Learn decentralized application development, Solidity, and Ethereum blockchain mechanics.",
      lessons: [
        "Module 1: Blockchain Fundamentals and Wallets",
        "Module 2: Solidity Programming Language Basics",
        "Module 3: Writing, Testing, and Deploying Smart Contracts",
        "Module 4: Connecting Frontend React Apps to Web3"
      ],
      content: "Enter the decentralized web by writing secure smart contracts and connecting user crypto wallets to frontends.",
      fullReadingText: "Welcome to Web3 Development!\n\n1. Solidity: Write immutable contract code.\n2. Hardhat: Test local blockchain nodes.\n3. Ethers.js: Link user wallets.",
      ytTitle: "Solidity, Smart Contracts & Blockchain Course",
      ytUrl: "https://www.youtube.com/watch?v=gyMwXuJrbJQ",
      ytChannel: "FreeCodeCamp"
    },
    {
      title: "Full-Stack Cloud & DevOps",
      level: "Advanced",
      badge: "High Demand",
      desc: "Master Docker containerization, cloud server deployments, CI/CD pipelines, and Supabase scaling.",
      lessons: [
        "Module 1: Linux Command Line & Server Essentials",
        "Module 2: Docker Containers & Local Environment Isolation",
        "Module 3: CI/CD Pipelines with GitHub Actions",
        "Module 4: Database Security & Cloud Architecture Scaling"
      ],
      content: "Containerize apps using Docker, automate testing, and host production-grade code securely on cloud infrastructure.",
      fullReadingText: "Welcome to Cloud & DevOps!\n\n1. Docker: Build immutable container images.\n2. CI/CD: Automate push-to-deploy workflows.\n3. Scaling: Monitor server loads.",
      ytTitle: "Master Full-Stack Docker & CI/CD – Build a Production-Ready Pipeline",
      ytUrl: "https://www.youtube.com/watch?v=lEcULR30-GM",
      ytChannel: "freeCodeCamp.org"
    },
    {
      title: "UI/UX & Glassmorphism Design",
      level: "Intermediate",
      badge: "Design",
      desc: "Create high-contrast dark themes, subtle glows, micro-animations, and modern layouts.",
      lessons: [
        "Module 1: Color Theory for Dark Mode & Cyber Aesthetics",
        "Module 2: Backdrop Filters, Shadows, and Transparency Layers",
        "Module 3: Responsive Grid Systems and Mobile-First UI",
        "Module 4: Designing Interactive Buttons and Micro-Interactions"
      ],
      content: "Craft futuristic user interfaces by combining deep navy backgrounds with vibrant cyan glows.",
      fullReadingText: "Welcome to UI/UX Design!\n\n1. Glassmorphism: Blur layers and subtle borders.\n2. Color Palettes: Cyber-cyan and dark navy.\n3. Micro-interactions: Smooth button transitions.",
      ytTitle: "UI/UX Design Full Course",
      ytUrl: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU",
      ytChannel: "Design Mastery"
    },
    {
      title: "Git, GitHub & Open Source",
      level: "All Levels",
      badge: "Dev Tool",
      desc: "Understand version control, repositories, collaboration tools, and open-source contributions.",
      lessons: [
        "Module 1: Version Control Basics & Terminal Commands",
        "Module 2: Commits, Branches, and Merging Workflows",
        "Module 3: Remote Repositories and GitHub Pull Requests",
        "Module 4: Open Source Best Practices & README Writing"
      ],
      content: "Track changes, manage collaborative software projects, and showcase professional code portfolios on GitHub.",
      fullReadingText: "Welcome to Git & GitHub!\n\n1. Commands: init, add, commit, push.\n2. Branching: Isolate features safely.\n3. PRs: Contribute to open source.",
      ytTitle: "Git and GitHub Tutorial for Beginners",
      ytUrl: "https://www.youtube.com/watch?v=RGOj5yH7evk",
      ytChannel: "Academind"
    },
    {
      title: "Database Management & SQL Mastery",
      level: "Intermediate",
      badge: "Data",
      desc: "Master relational databases, complex SQL queries, performance indexing, and row-level security.",
      lessons: [
        "Module 1: Relational Database Design & Normalization",
        "Module 2: Writing Complex SQL Queries (Joins, Aggregations)",
        "Module 3: Indexing and Query Performance Optimization",
        "Module 4: Supabase PostgreSQL & Row Level Security (RLS)"
      ],
      content: "Data is the heart of modern software. Learn how to structure tables, write optimized queries, and secure database access.",
      fullReadingText: "Welcome to Database Management!\n\n1. Normalization: Avoid data redundancy.\n2. Joins: Combine multiple relational tables.\n3. Security: Enforce RLS policies.",
      ytTitle: "SQL and Databases Full Course",
      ytUrl: "https://www.youtube.com/watch?v=HXV3zeQKqGY",
      ytChannel: "FreeCodeCamp"
    }
  ];

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <span style={styles.badge}>📚 15+ FUTURE-READY KNOWLEDGE HUBS</span>
        <h1 style={styles.title}>Learn Without Limits</h1>
        <p style={styles.subtitle}>
          Complete technical curriculum covering programming, web, AI, cloud, security, and game dev.
        </p>
      </div>

      <div style={styles.grid}>
        {courses.map((course, index) => (
          <div key={index} style={styles.card}>
            <div>
              <span style={styles.cardBadge}>{course.badge}</span>
              <h3 style={styles.cardTitle}>{course.title}</h3>
              <p style={styles.levelText}>🎯 Level: {course.level}</p>
              <p style={styles.desc}>{course.desc}</p>
            </div>
            <button 
              style={styles.btn}
              onClick={() => {
                setSelectedCourse(course);
                setReadingMode(false);
              }}
            >
              Start Learning & View Video →
            </button>
          </div>
        ))}
      </div>

      {/* Course Reader & Video Modal */}
      {selectedCourse && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>
              <div>
                <span style={styles.modalBadge}>{selectedCourse.badge}</span>
                <h2 style={styles.modalTitle}>{selectedCourse.title}</h2>
              </div>
              <button 
                style={styles.closeBtn} 
                onClick={() => setSelectedCourse(null)}
              >
                ✕
              </button>
            </div>
            <p style={styles.modalLevel}>🎯 Level: <b>{selectedCourse.level}</b></p>
            
            {!readingMode ? (
              <>
                <div style={styles.contentBox}>
                  <h4 style={styles.contentHeading}>📖 Course Overview:</h4>
                  <p style={styles.contentText}>{selectedCourse.content}</p>
                </div>

                <div style={styles.videoBox}>
                  <div style={styles.videoHeader}>
                    <span style={styles.videoIcon}>▶️</span>
                    <span style={styles.videoLabel}>Recommended Video Tutorial</span>
                  </div>
                  <h5 style={styles.videoTitle}>{selectedCourse.ytTitle}</h5>
                  <p style={styles.videoChannel}>Channel: {selectedCourse.ytChannel}</p>
                  <button 
                    onClick={() => window.open(selectedCourse.ytUrl, '_blank', 'noopener,noreferrer')}
                    style={styles.ytLinkBtn}
                  >
                    Watch Full Video on External Browser ↗
                  </button>
                </div>

                <div style={styles.lessonsContainer}>
                  <h4 style={styles.contentHeading}>📋 Curriculum Modules:</h4>
                  {selectedCourse.lessons.map((lesson, lIdx) => (
                    <div key={lIdx} style={styles.lessonItem}>
                      <span style={styles.bullet}>⚡</span>
                      <span>{lesson}</span>
                    </div>
                  ))}
                </div>

                <button 
                  style={styles.modalActionBtn}
                  onClick={() => setReadingMode(true)}
                >
                  Open Lesson Notes Reader →
                </button>
              </>
            ) : (
              <>
                <div style={styles.readingModeBox}>
                  <h4 style={{...styles.contentHeading, color: "#4ade80"}}>🟢 Live Lesson Reader Mode</h4>
                  <pre style={styles.readingText}>
                    {selectedCourse.fullReadingText}
                  </pre>
                </div>

                <button 
                  style={{...styles.modalActionBtn, background: "rgba(30, 41, 59, 0.8)", color: "#cbd5e1", border: "1px solid rgba(255,255,255,0.1)"}}
                  onClick={() => setReadingMode(false)}
                >
                  ← Back to Course & Video Overview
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
  cardBadge: {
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
  levelText: {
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
  modalBadge: {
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
  modalLevel: {
    color: "#cbd5e1",
    fontSize: "0.95rem",
    marginBottom: "15px",
  },
  contentBox: {
    background: "rgba(30, 41, 59, 0.6)",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    marginBottom: "15px",
  },
  contentHeading: {
    fontSize: "0.9rem",
    color: "#38bdf8",
    margin: "0 0 6px 0",
    fontWeight: "700",
  },
  contentText: {
    color: "#94a3b8",
    fontSize: "0.9rem",
    lineHeight: "1.4",
    margin: 0,
  },
  videoBox: {
    background: "rgba(239, 68, 68, 0.1)",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    marginBottom: "15px",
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
  lessonsContainer: {
    background: "rgba(15, 23, 42, 0.8)",
    borderRadius: "12px",
    padding: "14px",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  lessonItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    color: "#cbd5e1",
    fontSize: "0.9rem",
    lineHeight: "1.4",
  },
  bullet: {
    fontSize: "0.8rem",
    marginTop: "2px",
  },
  readingModeBox: {
    background: "#020617",
    borderRadius: "12px",
    border: "1px solid rgba(74, 222, 128, 0.3)",
    padding: "16px",
    marginBottom: "20px",
  },
  readingText: {
    color: "#e2e8f0",
    fontSize: "0.9rem",
    fontFamily: "inherit",
    whiteSpace: "pre-wrap",
    margin: "10px 0 0 0",
    lineHeight: "1.6",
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