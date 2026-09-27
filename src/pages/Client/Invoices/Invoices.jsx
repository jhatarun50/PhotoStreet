import { useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import "./Invoices.css";

function Invoices() {
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const invoices = [
    {   
      id: "INV-2026-001",
      project: "Summer Collection 2026",
      service: "Product Photography",
      amount: "₹50,000",
      dateLabel: "DATE",
      date: "01 Sep 2026",
      status: "Paid",
    },
    {
      id: "INV-2026-002",
      project: "Urban Stories",
      service: "Brand Campaign",
      amount: "₹25,000",
      dateLabel: "DUE DATE",
      date: "20 Sep 2026",
      status: "Pending",
    },
    {
      id: "INV-2026-003",
      project: "Autumn Editorial",
      service: "Fashion Campaign",
      amount: "₹50,000",
      dateLabel: "DATE",
      date: "05 Sep 2026",
      status: "Overdue",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="invoices-page">
        <div className="invoices-container">

          <div className="invoices-header">
            <div>
              
              <h1>Invoices</h1>

              <p className="invoices-subtitle">
                View your project invoices, payment status,
                and billing history.
              </p>
            </div>
          </div>

          {/* Summary */}
          <div className="invoice-summary">

            <div className="invoice-summary-card">
              <span>TOTAL INVOICED</span>
              <strong>₹1,25,000</strong>
              <p>All invoices</p>
            </div>

            <div className="invoice-summary-card">
              <span>PAID</span>
              <strong>₹1,00,000</strong>
              <p>Paid invoices</p>
            </div>

            <div className="invoice-summary-card">
              <span>OUTSTANDING</span>
              <strong>₹25,000</strong>
              <p>Pending payment</p>
            </div>

          </div>

          {/* Invoice List */}
          <section className="invoice-section">

            <div className="invoice-section-heading">
              <h2>Invoice History</h2>
              <span>3 invoices</span>
            </div>

            <div className="invoice-list">

              {invoices.map((invoice) => (
                <div
                  className="invoice-card"
                  key={invoice.id}
                >

                  <div className="invoice-main">

                    <div className="invoice-icon">
                      ₹
                    </div>

                    <div>
                      <p>{invoice.id}</p>

                      <h3>
                        {invoice.project}
                      </h3>

                      <span>
                        {invoice.service}
                      </span>
                    </div>

                  </div>

                  <div className="invoice-details">

                    <div>
                      <small>AMOUNT</small>
                      <strong>
                        {invoice.amount}
                      </strong>
                    </div>

                    <div>
                      <small>
                        {invoice.dateLabel}
                      </small>

                      <span>
                        {invoice.date}
                      </span>
                    </div>

                    <span
                      className={`invoice-status ${
                        invoice.status.toLowerCase()
                      }`}
                    >
                      {invoice.status}
                    </span>

                    <button
                      className="invoice-view-btn"
                      onClick={() =>
                        setSelectedInvoice(invoice)
                      }
                    >
                      View
                    </button>

                  </div>

                </div>
              ))}

            </div>


          </section>

        </div>
      </main>

      {/* Invoice Details Modal */}

      {selectedInvoice && (
        <div
          className="invoice-modal"
          onClick={() => setSelectedInvoice(null)}
        >
          <div
            className="invoice-modal-box"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="invoice-modal-header">
              <div>
                <span>INVOICE DETAILS</span>

                <h2>
                  {selectedInvoice.id}
                </h2>
              </div>

              <button
                className="invoice-close-btn"
                onClick={() => setSelectedInvoice(null)}
              >
                ×
              </button>
            </div>

            <div className="invoice-modal-content">

              <div>
                <small>PROJECT</small>
                <strong>
                  {selectedInvoice.project}
                </strong>
              </div>

              <div>
                <small>SERVICE</small>
                <strong>
                  {selectedInvoice.service}
                </strong>
              </div>

              <div>
                <small>AMOUNT</small>
                <strong>
                  {selectedInvoice.amount}
                </strong>
              </div>

              <div>
                <small>
                  {selectedInvoice.dateLabel}
                </small>
                <strong>
                  {selectedInvoice.date}
                </strong>
              </div>

              <div>
                <small>STATUS</small>

                <span
                  className={`invoice-status ${
                    selectedInvoice.status.toLowerCase()
                  }`}
                >
                  {selectedInvoice.status}
                </span>
              </div>

            </div>

<div className="invoice-modal-actions">

  <button
    className="invoice-download-btn"
    onClick={() =>
      alert(`Download started for ${selectedInvoice.id}`)
    }
  >
    ↓ Download Invoice
  </button>

  <button
    className="invoice-modal-close"
    onClick={() => setSelectedInvoice(null)}
  >
    Close
  </button>

</div>

          </div>
        </div>
      )}

    </>
  );
}

export default Invoices;