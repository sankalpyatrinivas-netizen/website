import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>

      {/* Today's Stats */}
      <div className="dashboard-cards">
        <div className="card">
          <h3>Today's Check-ins</h3>
          <p>15</p>
        </div>
        <div className="card">
          <h3>Today's Check-outs</h3>
          <p>8</p>
        </div>
        <div className="card">
          <h3>Total Present</h3>
          <p>42</p>
        </div>
        <div className="card">
          <h3>Today's Bookings</h3>
          <p>12</p>
        </div>
        <div className="card">
          <h3>Total Beds Left</h3>
          <p>20</p>
        </div>
      </div>

      {/* Monthly Stats */}
      <div className="dashboard-cards">
        <div className="card">
          <h3>This Month Earned</h3>
          <p>₹1,25,000</p>
        </div>
        <div className="card">
          <h3>This Month Expenses</h3>
          <p>₹35,000</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
