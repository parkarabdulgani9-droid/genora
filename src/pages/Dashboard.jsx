import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Current user fetch karo
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate("/auth"); // Agar logged in nahi hai toh auth par bhejo
      } else {
        setUser(user);
      }
    };
    getUser();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  if (!user) return <div style={styles.container}>Loading Dashboard...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.avatar}>
          {user.user_metadata?.full_name?.charAt(0).toUpperCase() || "U"}
        </div>
        <h2 style={styles.welcome}>
          Welcome, <span style={{ color: "#38bdf8" }}>{user.user_metadata?.full_name || "Pioneer"}</span>!
        </h2>
        <p style={styles.email}>📧 {user.email}</p>
        
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <h3>0</h3>
            <p>Courses Started</p>
          </div>
          <div style={styles.statCard}>
            <h3>0</h3>
            <p>Badges Earned</p>
          </div>
        </div>

        <button onClick={handleLogout} style={styles.logoutBtn}>
          Log Out
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "80vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    color: "#fff",
  },
  card: {
    width: "100%",
    maxWidth: "500px",
    background: "rgba(15, 23, 42, 0.75)",
    backdropFilter: "blur(16px)",
    borderRadius: "20px",
    border: "1px solid rgba(56, 189, 248, 0.2)",
    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
    padding: "35px 30px",
    textAlign: "center",
  },
  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
    color: "#0c1425",
    fontSize: "2rem",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px auto",
  },
  welcome: {
    fontSize: "1.8rem",
    margin: "0 0 5px 0",
  },
  email: {
    color: "#94a3b8",
    marginBottom: "25px",
    fontSize: "0.95rem",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    marginBottom: "25px",
  },
  statCard: {
    background: "rgba(30, 41, 59, 0.6)",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
  },
  logoutBtn: {
    padding: "12px 24px",
    borderRadius: "10px",
    border: "none",
    background: "rgba(239, 68, 68, 0.2)",
    border: "1px solid #ef4444",
    color: "#fca5a5",
    fontWeight: "600",
    cursor: "pointer",
    fontSize: "0.95rem",
  },
};