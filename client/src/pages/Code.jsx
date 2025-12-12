import React, { useEffect, useState } from "react";
// import "../App.css";
import "./code.css";
import { QRCodeCanvas } from "qrcode.react";

export default function Code() {
  const [user, setUser] = useState(null);
  const [selectedBank, setSelectedBank] = useState("");
  const [message, setMessage] = useState("");

  // Load user initially
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setSelectedBank(storedUser.bankName || "");
    }
  }, []);

  const handleBankChange = (e) => {
    setSelectedBank(e.target.value);
  };

  const handleSwitchBank = async () => {
    if (!selectedBank) {
      setMessage("Please select a bank to switch.");
      return;
    }

    if (!user) {
      setMessage("User not found. Please log in again.");
      return;
    }

    try {
      const updatedUser = { ...user, bankName: selectedBank };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      // ✅ FIXED TEMPLATE STRING
      setMessage(`Bank switched to ${selectedBank} successfully.`);
    } catch (error) {
      console.error("Error switching bank:", error);
      setMessage("Failed to switch bank. Please try again.");
    }
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="card1 m-4">
          <h2>Profile</h2>
          <p>Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container m-4">
        <h2 className="profile-heading mb-4">My Profile</h2>

        <div className="profile-grid">
          {/* User Info */}
          <div className="profile-card user-card">
            <h4>User Details</h4>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>UPI ID:</strong> {user.upi_id}</p>
            <p><strong>Current Bank:</strong> {user.bankName ? user.bankName : "Not set"}</p>
          </div>

          {/* QR Code */}
          <div className="profile-card profile-qr">
            <h4>My UPI QR Code</h4>
            <p className="small-text">Others can scan this to pay you directly to your UPI ID.</p>
            <div className="qr-wrapper">
              <QRCodeCanvas value={user.upi_id} size={220} includeMargin={true} />
            </div>
            <p className="upi-text">{user.upi_id}</p>
          </div>

          {/* Switch Bank */}
          <div className="profile-card switch-card">
            <h4>Switch Bank</h4>
            <p className="small-text">Choose a different bank account to link with FastPay.</p>

            <select className="form-select mb-3" value={selectedBank} onChange={handleBankChange}>
              <option value="">-- Select Bank --</option>
              <option value="SBI">SBI</option>
              <option value="HDFC">HDFC</option>
              <option value="ICICI">ICICI</option>
              <option value="AXIS">AXIS</option>
              <option value="KOTAK">KOTAK</option>
            </select>

            <button className="btn btn-primary" onClick={handleSwitchBank}>
              Switch Bank
            </button>

            {message && <p className="mt-2 profile-message">{message}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
