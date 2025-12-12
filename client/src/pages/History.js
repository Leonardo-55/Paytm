import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Card, Table, Badge, Button, Alert, Spinner } from "react-bootstrap";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useNavigate } from "react-router-dom";

export default function History() {
  const [transactions, setTransactions] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const pdfRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(storedUser);
    fetchTransactions(storedUser.upi_id);
  }, [navigate]);

  const fetchTransactions = async (upi_id) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/transactions/${upi_id}`);
      setTransactions(res.data);
    } catch (err) {
      console.error("Error fetching transactions:", err);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = async () => {
    const input = pdfRef.current;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`PayGate_Transactions_${user.upi_id}_${new Date().toISOString().slice(0,10)}.pdf`);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "2rem 1rem",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            {/* Header */}
            <Card className="shadow-lg border-0 rounded-4 mb-4">
              <Card.Header className="bg-dark text-white text-center py-4">
                <h2 className="mb-0">Transaction History</h2>
                <p className="mb-0 mt-2">UPI ID: {user?.upi_id}</p>
              </Card.Header>
            </Card>

            {/* Download Button */}
            <div className="text-end mb-3">
              <Button
                variant="success"
                size="lg"
                onClick={downloadPDF}
                className="shadow rounded-3 px-4"
              >
                Download PDF
              </Button>
            </div>

            {/* Printable Area */}
            <div ref={pdfRef} className="bg-white rounded-4 shadow-lg overflow-hidden">
              {/* PDF Header */}
              <div className="p-5 text-center border-bottom" style={{ background: "#f8f9fa" }}>
                <h1 className="text-primary fw-bold">PayGate</h1>
                <h4>Transaction Statement</h4>
                <p className="text-muted">
                  Account: <strong>{user?.name || user?.email}</strong> | UPI: <strong>{user?.upi_id}</strong>
                </p>
                <p className="text-muted">
                  Generated on: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                </p>
              </div>

              {/* Transactions Table */}
              <div className="p-4">
                {transactions.length === 0 ? (
                  <Alert variant="info" className="text-center">
                    No transactions found.
                  </Alert>
                ) : (
                  <Table bordered hover responsive className="table align-middle">
                    <thead className="table-primary">
                      <tr>
                        <th>#</th>
                        <th>Type</th>
                        <th>From</th>
                        <th>To</th>
                        <th>Amount</th>
                        <th>Date & Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((tx, index) => (
                        <tr key={tx._id}>
                          <td>{index + 1}</td>
                          <td>
                            {tx.sender_upi_id === user.upi_id ? (
                              <Badge bg="danger" className="px-3 py-2">Sent</Badge>
                            ) : (
                              <Badge bg="success" className="px-3 py-2">Received</Badge>
                            )}
                          </td>
                          <td>{tx.sender_upi_id}</td>
                          <td>{tx.receiver_upi_id}</td>
                          <td className="fw-bold fs-5">
                            {tx.sender_upi_id === user.upi_id ? "-" : "+"}₹{tx.amount.toLocaleString("en-IN")}
                          </td>
                          <td>{new Date(tx.timestamp).toLocaleString("en-IN")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 text-center border-top" style={{ background: "#f8f9fa" }}>
                <p className="mb-0 text-muted">
                  Thank you for using <strong>PayGate</strong> — Fast. Secure. Simple.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}