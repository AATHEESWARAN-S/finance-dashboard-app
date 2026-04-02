import { useState } from "react";

export default function TransactionTable() {
  const [search, setSearch] = useState("");

  const transactionsData = [
    { id: 1, date: "2026-03-01", category: "Salary", amount: 5000, type: "income" },
    { id: 2, date: "2026-03-02", category: "Food", amount: 1200, type: "expense" },
    { id: 3, date: "2026-03-03", category: "Transport", amount: 800, type: "expense" },
  ];

 const filtered = transactionsData
  .filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  )
  .sort((a, b) => {
    return a.category
      .toLowerCase()
      .indexOf(search.toLowerCase()) -
      b.category.toLowerCase().indexOf(search.toLowerCase());
  });
  return (
    <div
  style={{
    marginTop: "20px",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
    background: "white",
    height: "220px",        // ✅ FIXED HEIGHT
    overflowY: "auto",      // ✅ SCROLL INSIDE
  }}

    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
          color: "white",
          padding: "12px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ margin: 0 }}>Transactions</h2>

        <input
          type="text"
          placeholder="Search..."
          style={{
            padding: "6px",
            borderRadius: "6px",
            border: "none",
          }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        
        <thead style={{ background: "#f3f4f6" }}>
          <tr>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Amount</th>
            <th style={thStyle}>Type</th>
          </tr>
        </thead>

    <tbody>
  {filtered.length > 0 ? (
    filtered.map((t) => (
      <tr key={t.id} style={{ borderTop: "1px solid #e5e7eb" }}>
        <td style={tdStyle}>{t.date}</td>
        <td style={tdStyle}>{t.category}</td>
        <td style={tdStyle}>₹{t.amount}</td>
        <td
          style={{
            ...tdStyle,
            fontWeight: "600",
            color: t.type === "income" ? "green" : "red",
          }}
        >
          {t.type}
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td
        colSpan="4"
        style={{
          padding: "20px",
          textAlign: "center",
          color: "#6b7280",
          fontWeight: "500",
        }}
      >
        No transactions found
      </td>
    </tr>
  )}
</tbody>

      </table>
    </div>
  );
}

const thStyle = {
  padding: "12px 16px",
  textAlign: "left",
  fontSize: "12px",
  color: "#6b7280",
};

const tdStyle = {
  padding: "12px 16px",
};