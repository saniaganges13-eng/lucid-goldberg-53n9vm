import React, { useState } from "react";

const CommunityMaintenanceApp = () => {
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({
    description: "",
    category: "Road Repair",
    priority: "Low",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReport = {
      ...formData,
      id: Date.now(),
      status: "Acknowledged",
      date: new Date().toLocaleDateString(),
    };
    setReports([newReport, ...reports]);
    setFormData({ description: "", category: "Road Repair", priority: "Low" });
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      <header>
        <h1 style={{ color: "#2c3e50" }}>CivicCare: Community Maintenance</h1>
        <p>Empowering you to report and track neighborhood issues.</p>
      </header>

      {/* Problem Reporting Form */}
      <section
        style={{
          background: "#f4f4f4",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      >
        <h2>Report an Issue</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "10px" }}>
            <label>Description: </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Category: </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              style={{ padding: "5px" }}
            >
              <option value="Road Repair">Road Repair</option>
              <option value="Graffiti Removal">Graffiti Removal</option>
              <option value="Trash Pickup">Trash Pickup</option>
              <option value="Infrastructure">Infrastructure</option>
            </select>
          </div>

          <div style={{ marginBottom: "10px" }}>
            <label>Priority: </label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              style={{ padding: "5px" }}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              padding: "10px 20px",
              backgroundColor: "#27ae60",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Submit Report
          </button>
        </form>
      </section>

      {/* Real-Time Tracking Section */}
      <section>
        <h2>Live Status Tracker</h2>
        {reports.length === 0 ? (
          <p>No issues reported yet.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #ddd" }}>
                <th style={{ textAlign: "left", padding: "10px" }}>Issue</th>
                <th style={{ textAlign: "left", padding: "10px" }}>Category</th>
                <th style={{ textAlign: "left", padding: "10px" }}>Priority</th>
                <th style={{ textAlign: "left", padding: "10px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px" }}>{report.description}</td>
                  <td style={{ padding: "10px" }}>{report.category}</td>
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        color:
                          report.priority === "High"
                            ? "red"
                            : report.priority === "Medium"
                            ? "orange"
                            : "green",
                        fontWeight: "bold",
                      }}
                    >
                      {report.priority}
                    </span>
                  </td>
                  <td style={{ padding: "10px", fontStyle: "italic" }}>
                    {report.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default CommunityMaintenanceApp;
