import React from "react";
import "../app.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>FarmLens</h2>
      <ul>
        <li className="active">Products</li>
        <li>Orders</li>
        <li>Reports</li>
        <li>Market Insights</li>
        <li>Settings</li>
      </ul>
      <br />
      <div style={{marginTop: "40px"}}>
        <div style={{fontSize: "16px"}}>Animesh <span style={{fontSize:"10px"}}>Admin</span></div>
        <div style={{marginTop:"18px", color:"#f9d923",fontSize:"16px"}}>Product Updates</div>
        <div style={{color:'#e34f4f',marginTop:"18px",fontSize:"16px"}}>Help Center</div>
      </div>
    </div>
  );
}
