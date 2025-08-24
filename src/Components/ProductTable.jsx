import React from "react";
import "../app.css";

const products = [
  {
    img: "https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg", // wheat image
    name: "Wheat",
    type: "Cereal",
    soil: "Loamy",
    pesti: "Fungicide A",
    harvest: "2025-08-10",
    useBefore: "2025-09-15",
    loc: "26.9124° N, 75.7873° E",
    info: "High yield wheat variety"
  },
  {
    img: "https://images.pexels.com/photos/41957/rice-fields-rice-plantation-asia-41957.jpeg", // rice image
    name: "Rice",
    type: "Cereal",
    soil: "Clayey",
    pesti: "Insecticide B",
    harvest: "2025-07-20",
    useBefore: "2025-09-01",
    loc: "22.5726° N, 88.3639° E",
    info: "Basmati rice with aromatic grains"
  },
  {
    img: "https://images.pexels.com/photos/209339/pexels-photo-209339.jpeg", // maize image
    name: "Maize",
    type: "Cereal",
    soil: "Sandy Loam",
    pesti: "Herbicide C",
    harvest: "2025-08-05",
    useBefore: "2025-09-10",
    loc: "19.0760° N, 72.8777° E",
    info: "Sweet corn variety, rich in starch"
  },
  // Add more products if needed
];

export default function ProductTable() {
  return (
    <div className="product-table">
      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Crop Type</th>
            <th>Soil Type</th>
            <th>Pesticides</th>
            <th>Harvest Date</th>
            <th>Use Before</th>
            <th>Location</th>
            <th>Info</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, idx) => (
            <tr key={idx}>
              <td><img src={p.img} alt={p.name} style={{width:"48px",borderRadius:"5px"}} /></td>
              <td>{p.name}</td>
              <td>{p.type}</td>
              <td>{p.soil}</td>
              <td>{p.pesti}</td>
              <td>{p.harvest}</td>
              <td>{p.useBefore}</td>
              <td>{p.loc}</td>
              <td>{p.info}</td>
              <td><button style={{
                background:'#e34f4f',
                color:'#fff',
                border:'none',
                borderRadius:'6px',
                padding:'7px 15px',
                cursor:'pointer'
              }}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
