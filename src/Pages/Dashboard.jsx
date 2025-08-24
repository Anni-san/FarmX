import React from "react";
import Sidebar from "../Components/Sidebar";
import ProductTable from "../Components/ProductTable";
import "../app.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <h2>Products</h2>
        <button style={{
          background:'#439c3f',
          color:'#fff',
          border:'none',
          borderRadius:'6px',
          padding:'10px 18px',
          marginBottom:'18px',
          cursor:'pointer'
        }}>+ Add Product</button>
        <ProductTable />
      </div>
    </div>
  );
}
