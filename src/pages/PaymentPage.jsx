import React, { useState } from "react";

const paymentMethods = [
  { key: "netbanking", label: "Net Banking", icon: "🏦" },
  { key: "creditcard", label: "Credit Card", icon: "💳" },
  { key: "upi", label: "UPI", icon: "🔗", recommended: true },
];

const upiApps = [
  { key: "amazon", label: "Amazon Pay", icon: "a" },
  { key: "gpay", label: "Google Pay", icon: "G" },
  { key: "paytm", label: "Paytm", icon: "P" },
  { key: "phonepe", label: "Phone Pe", icon: "⚡" },
];

export default function SocialImpactPlan() {
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  
  return (
    <div style={styles.bg}>
      <div style={styles.container}>
        <div style={styles.backLink}>&lt; Back</div>
        <h2 style={styles.title}>Social Impact Plan</h2>
        <div style={styles.subtitle}>Enter Your Payment Details</div>
        <div style={styles.paymentRow}>
          {paymentMethods.map(method => (
            <div
              key={method.key}
              style={{
                ...styles.methodBox,
                backgroundColor:
                  selectedMethod === method.key ? "#d3f1fc" : "#fff",
                border:
                  selectedMethod === method.key
                    ? "2px solid #32b5f6"
                    : "1px solid #eaeaea",
              }}
              onClick={() => setSelectedMethod(method.key)}
            >
              <span style={styles.methodIcon}>{method.icon}</span>
              <span>{method.label}</span>
              {method.recommended && selectedMethod === "upi" && (
                <span style={styles.recommended}>Recommended</span>
              )}
            </div>
          ))}
        </div>
        <div style={styles.thankBox}>
          👍 Thanks for choosing our preferred mode of payment
        </div>
        <div style={styles.upiApps}>
          {upiApps.map(app => (
            <div key={app.key} style={styles.appIcon}>
              <div style={styles.logo}>{app.icon}</div>
              <div>{app.label}</div>
            </div>
          ))}
        </div>
        <div style={styles.inputSection}>
          <label htmlFor="upiid" style={styles.label}>
            Enter your UPI ID *
          </label>
          <input
            type="text"
            id="upiid"
            value={upiId}
            onChange={e => setUpiId(e.target.value)}
            style={styles.input}
          />
        </div>
        <div style={styles.amountBox}>
          <span>
            <strong>Total Amount: ₹304.7/month</strong>
          </span>
          <div style={styles.subtext}>Including mandate maintenance charge</div>
        </div>
        <button style={styles.pledgeButton}>Pledge ₹304.7 / Month</button>
        <div style={styles.note}>
          <strong>Note:</strong> This Account will be linked to the subscription
          and future payments will be charged automatically. On clicking
          "Pledge" button you will be redirected to the UPI app.
        </div>
      </div>
    </div>
  );
}

const styles = {
  bg: {
    background: "#e8f7fa",
    minHeight: "100vh",
    padding: "40px 0",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "400px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 2px 12px #ccddea80",
    padding: "32px 24px",
  },
  backLink: {
    color: "#39b6fc",
    fontSize: "16px",
    marginBottom: "16px",
    cursor: "pointer",
  },
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "12px",
  },
  subtitle: {
    textAlign: "center",
    fontSize: "16px",
    color: "#555",
    marginBottom: "16px",
  },
  paymentRow: {
    display: "flex",
    gap: "8px",
    marginBottom: "18px",
  },
  methodBox: {
    flex: "1",
    padding: "14px 8px",
    borderRadius: "7px",
    textAlign: "center",
    cursor: "pointer",
    position: "relative",
    transition: "background .3s, border .3s",
  },
  methodIcon: {
    fontSize: "26px",
    display: "block",
    marginBottom: "9px",
  },
  recommended: {
    fontSize: "11px",
    color: "#fff",
    background: "#32b5f6",
    borderRadius: "6px",
    padding: "2px 8px",
    position: "absolute",
    top: "4px",
    right: "12px",
    fontWeight: "bold",
  },
  thankBox: {
    background: "#d3f1fc",
    color: "#39b6fc",
    borderRadius: "6px",
    padding: "10px 14px",
    fontSize: "15px",
    margin: "14px 0"
  },
  upiApps: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "24px",
    marginTop: "10px",
  },
  appIcon: {
    flex: "1",
    textAlign: "center",
    fontSize: "13px",
    padding: "8px",
  },
  logo: {
    fontSize: "30px",
    marginBottom: "4px",
  },
  inputSection: {
    marginBottom: "14px",
  },
  label: {
    fontSize: "15px",
    marginBottom: "5px",
    display: "block",
  },
  input: {
    width: "100%",
    padding: "9px",
    border: "1px solid #c0e1ea",
    borderRadius: "5px",
    fontSize: "16px",
  },
  amountBox: {
    background: "#e6f3f9",
    borderRadius: "6px",
    padding: "10px 14px",
    fontSize: "16px",
    marginBottom: "14px",
    color: "#27292f",
  },
  subtext: {
    fontSize: "13px",
    color: "#63696b",
    marginTop: "4px"
  },
  pledgeButton: {
    width: "100%",
    background: "#39b6fc",
    color: "#fff",
    border: "none",
    borderRadius: "7px",
    padding: "13px 0",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: "14px"
  },
  note: {
    fontSize: "12px",
    color: "#666",
    marginTop: "8px"
  }
};
