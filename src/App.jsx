import { useState } from "react";
import TransactionTable from "./components/TransactionTable";
import BalanceChart from "./components/BalanceChart";
import CategoryPie from "./components/CategoryPie";
import Insights from "./components/Insights";

function App() {
  const [role, setRole] = useState("viewer");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "24px",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "auto" }}>

        {/* Heading */}
       <div
  style={{
    marginBottom: "30px",
    padding: "20px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
    boxShadow: "0 10px 30px rgba(124, 58, 237, 0.3)",
    textAlign: "center",
  }}
>
  <h1
    style={{
      fontSize: "34px",
      fontWeight: "800",
      color: "white",
      letterSpacing: "1px",
      margin: 0,
    }}
  >
    Finance Dashboard
  </h1>

  <p
    style={{
      color: "rgba(255,255,255,0.8)",
      marginTop: "6px",
      fontSize: "14px",
    }}
  >
    Track your income and expenses easily
  </p>
</div>

        {/* Role */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontWeight: "600", marginRight: "10px" }}>
            Role:
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ padding: "6px", borderRadius: "6px" }}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Cards */}
        <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
  {[
    { title: "Total Balance", value: "₹20,000" },
    { title: "Income", value: "₹25,000", color: "green" },
    { title: "Expenses", value: "₹5,000", color: "red" },
  ].map((item, index) => (
    <div
      key={index}
      className="card-hover"
      style={{
        flex: 1,
        padding: "16px",
        borderRadius: "12px",
        background: "rgba(255,255,255,0.9)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
      }}
    >
      <h2 style={{ color: "#7c3aed", fontWeight: "600" }}>
        {item.title}
      </h2>

      <p
        style={{
          fontSize: "18px",
          fontWeight: "700",
          color: item.color || "black",
        }}
      >
        {item.value}
      </p>
    </div>
  ))}
</div>

        {/* Charts */}
        <div style={{ marginBottom: "20px" }}>
  <div style={{ marginBottom: "20px" }}>
    <BalanceChart />
  </div>

  <div>
    <CategoryPie />
  </div>
</div>

        {/* Button */}
    {role === "admin" && (
  <button
    className="btn-pop"
    style={{
      background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
      color: "white",
      padding: "10px 16px",
      borderRadius: "8px",
      border: "none",
      marginBottom: "20px",
      cursor: "pointer",
    }}
  >
    Add Transaction
  </button>
)}
        {/* Table */}
        <TransactionTable />

        {/* Insights */}
        <Insights />

      </div>
    </div>
  );
}

export default App;