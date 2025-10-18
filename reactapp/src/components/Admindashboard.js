// src/components/Admindashboard.js
import React, { useState } from "react";
import Audittransaction from "./Audittransaction";

export default function Admindashboard({ users = [], history = [], wallets = [] }) {
  const [activeTab, setActiveTab] = useState("overview");

  // KPIs
  const totalUsers = users.length;
  const totalTransactions = history.length;
  const totalFunds = wallets.reduce((s, w) => s + w.balance, 0);

  return (
    <div className="app-container page" style={{ display: "flex", gap: "20px" }}>
      {/* Sidebar */}
      <div
        style={{
          minWidth: "220px",
          background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.015))",
          borderRadius: "12px",
          border: "1px solid rgba(255,255,255,0.05)",
          padding: "18px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          height: "fit-content",
        }}
      >
        <h3 style={{ margin: 0, fontWeight: 700 }}>Admin Panel</h3>
        <button
          className={`btn-ghost ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={`btn-ghost ${activeTab === "users" ? "active" : ""}`}
          onClick={() => setActiveTab("users")}
        >
          User Management
        </button>
        <button
          className={`btn-ghost ${activeTab === "audit" ? "active" : ""}`}
          onClick={() => setActiveTab("audit")}
        >
          Transaction Audit
        </button>
        <button
          className={`btn-ghost ${activeTab === "reports" ? "active" : ""}`}
          onClick={() => setActiveTab("reports")}
        >
          System Reports
        </button>
      </div>

      {/* Main content */}
      <div style={{ flex: 1 }}>
        {activeTab === "overview" && (
          <>
            <h2>System Overview</h2>
            <div className="cards mt10">
              <div className="card">
                <h3>Total Users</h3>
                <p>{totalUsers}</p>
              </div>
              <div className="card">
                <h3>Total Transactions</h3>
                <p>{totalTransactions}</p>
              </div>
              <div className="card">
                <h3>Total Funds</h3>
                <p>₹{totalFunds}</p>
              </div>
            </div>
          </>
        )}

        {activeTab === "users" && (
          <div>
            <h2>User Management</h2>
            <div className="empty">[Placeholder] User management</div>
          </div>
        )}

        {activeTab === "audit" && (
          <div>
            <h2>Transaction Audit</h2>
            <Audittransaction history={history} />
          </div>
        )}

        {activeTab === "reports" && (
          <div>
            <h2>System Reports</h2>
            <div className="empty">[Placeholder] Reports and analytics here.</div>
          </div>
        )}
      </div>
    </div>
  );
}
