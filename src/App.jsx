import React, { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    tob: "",
    pob: "",
    latitude: "",
    longitude: "",
    language: "en",
  });

  const [loading, setLoading] = useState(false); // ⏳ Show download status

  const handleChange = async (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // 🔍 Auto-fetch lat/long from place name
    if (name === "pob" && value.length >= 3) {
      try {
        const res = await axios.get(`https://nominatim.openstreetmap.org/search`, {
          params: {
            q: value,
            format: "json",
            limit: 1,
          },
        });

        if (res.data.length > 0) {
          const { lat, lon } = res.data[0];
          setFormData((prev) => ({
            ...prev,
            latitude: lat,
            longitude: lon,
          }));
        }
      } catch (err) {
        console.warn("Failed to fetch coordinates:", err);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // ⏳ Show loading text

    try {
      const res = await axios.post("http://localhost:5000/generate_kundli", formData, {
        responseType: "blob", // Expecting PDF
      });

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      // ✅ Open PDF in new tab
      window.open(url, "_blank");

      setLoading(false);
    } catch (error) {
      setLoading(false);
      alert("❌ Error generating Kundli:\n" + error.message);
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* 🧾 Form area (1/8th screen width) */}
      <div style={{ width: "12.5%", padding: "10px", background: "#f4f4f4" }}>
        <h3>🪐 Kundli Form</h3>
        <form onSubmit={handleSubmit}>
          {loading && <p style={{ color: "green" }}>⏳ Generating & Opening Kundli PDF...</p>}
          <input type="text" name="name" placeholder="Name" onChange={handleChange} required /><br />
          <input type="date" name="dob" placeholder="DOB" onChange={handleChange} required /><br />
          <input type="time" name="tob" placeholder="TOB" onChange={handleChange} required /><br />
          <input type="text" name="pob" placeholder="Place of Birth" onChange={handleChange} required /><br />
          <input type="text" name="latitude" placeholder="Latitude" value={formData.latitude} onChange={handleChange} required /><br />
          <input type="text" name="longitude" placeholder="Longitude" value={formData.longitude} onChange={handleChange} required /><br />
          <select name="language" onChange={handleChange}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select><br /><br />
          <button type="submit">Generate KUNDLI</button>
        </form>
      </div>

      {/* 📺 Placeholder for future content */}
      <div style={{ flexGrow: 1, background: "#fffbe6", padding: "10px" }}>
        <h2>📺 Coming Soon: Video + Pamphlet Section</h2>
        <p>Here you can show YouTube videos, Astro tips, or PDF samples...</p>
      </div>
    </div>
  );
}

export default App