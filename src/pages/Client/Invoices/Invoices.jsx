import { useEffect, useMemo, useState } from "react"
import Navbar from "../../../components/Navbar/Navbar"
import { clientApiFetch } from "../../../services/clientApi"
import "./Invoices.css"

function Invoices() {
  const [invoices, setInvoices] = useState([])
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadingDetails, setLoadingDetails] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    loadInvoices()
  }, [])

  const loadInvoices = async () => {
    try {
      setLoading(true)
      setError("")

      const response = await clientApiFetch(
        "/client/invoices"
      )

      setInvoices(response.data || [])
    } catch (err) {
      console.error("Failed to load invoices:", err)
      setError(
        err.message || "Failed to load invoices"
      )
    } finally {
      setLoading(false)
    }
  }

  const summary = useMemo(() => {
    return invoices.reduce(
      (result, invoice) => {
        const total = Number(invoice.grandTotal || 0)
        const paid = Number(invoice.amountPaid || 0)
        const outstanding = Number(
          invoice.balanceDue || 0
        )

        result.total += total
        result.paid += paid
        result.outstanding += outstanding

        return result
      },
      {
        total: 0,
        paid: 0,
        outstanding: 0,
      }
    )
  }, [invoices])

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount || 0))
  }

  const formatDate = (date) => {
    if (!date) return "—"

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    )
  }

  const getDisplayStatus = (invoice) => {
    const paymentStatus =
      String(invoice.paymentStatus || "")
        .toLowerCase()

    if (paymentStatus === "paid") {
      return "Paid"
    }

    if (paymentStatus === "partial") {
      return "Partial"
    }

    if (
      invoice.dueDate &&
      Number(invoice.balanceDue || 0) > 0 &&
      new Date(invoice.dueDate) < new Date()
    ) {
      return "Overdue"
    }

    return "Pending"
  }

  const getServiceName = (invoice) => {
    if (
      invoice.items &&
      invoice.items.length > 0
    ) {
      return (
        invoice.items[0].service ||
        "Professional Services"
      )
    }

    return "Professional Services"
  }

  const getProjectName = (invoice) => {
    if (invoice.order?.orderNumber) {
      return `Order ${invoice.order.orderNumber}`
    }

    if (invoice.quotation?.quotationNumber) {
      return `Quotation ${invoice.quotation.quotationNumber}`
    }

    return "Project Invoice"
  }

  const handleViewInvoice = async (invoice) => {
    try {
      setLoadingDetails(true)

      const response = await clientApiFetch(`/client/invoices/${invoice.id}`)

      setSelectedInvoice(response.data)
    } catch (err) {
      console.error(
        "Failed to load invoice details:",
        err
      )

      alert(
        err.message ||
          "Failed to load invoice details"
      )
    } finally {
      setLoadingDetails(false)
    }
  }

  return (
    <>
      <Navbar />

      <main className="invoices-page">
        <div className="invoices-container">

          {/* Header */}
          <div className="invoices-header">
            <div>
              <h1>Invoices</h1>

              <p className="invoices-subtitle">
                View your project invoices, payment
                status, and billing history.
              </p>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="invoice-section">
              <div className="invoice-empty-state">
                Loading invoices...
              </div>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="invoice-section">
              <div className="invoice-empty-state">
                <h3>Unable to load invoices</h3>

                <p>{error}</p>

                <button
                  className="invoice-view-btn"
                  onClick={loadInvoices}
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          {!loading && !error && (
            <>
              {/* Summary */}
              <div className="invoice-summary">

                <div className="invoice-summary-card">
                  <span>TOTAL INVOICED</span>

                  <strong>
                    {formatCurrency(
                      summary.total
                    )}
                  </strong>

                  <p>All invoices</p>
                </div>

                <div className="invoice-summary-card">
                  <span>PAID</span>

                  <strong>
                    {formatCurrency(
                      summary.paid
                    )}
                  </strong>

                  <p>Amount paid</p>
                </div>

                <div className="invoice-summary-card">
                  <span>OUTSTANDING</span>

                  <strong>
                    {formatCurrency(
                      summary.outstanding
                    )}
                  </strong>

                  <p>Pending payment</p>
                </div>

              </div>

              {/* Invoice History */}
              <section className="invoice-section">

                <div className="invoice-section-heading">
                  <h2>Invoice History</h2>

                  <span>
                    {invoices.length}{" "}
                    {invoices.length === 1
                      ? "invoice"
                      : "invoices"}
                  </span>
                </div>

                {invoices.length === 0 ? (
                  <div className="invoice-empty-state">
                    <h3>No invoices found</h3>

                    <p>
                      You don't have any invoices
                      available yet.
                    </p>
                  </div>
                ) : (
                  <div className="invoice-list">

                    {invoices.map((invoice) => {
                      const status =
                        getDisplayStatus(
                          invoice
                        )

                      return (
                        <div
                          className="invoice-card"
                          key={invoice.id}
                        >

                          <div className="invoice-main">

                            <div className="invoice-icon">
                              ₹
                            </div>

                            <div>
                              <p>
                                {
                                  invoice.invoiceNumber
                                }
                              </p>

                              <h3>
                                {getProjectName(
                                  invoice
                                )}
                              </h3>

                              <span>
                                {getServiceName(
                                  invoice
                                )}
                              </span>
                            </div>

                          </div>

                          <div className="invoice-details">

                            <div>
                              <small>
                                AMOUNT
                              </small>

                              <strong>
                                {formatCurrency(
                                  invoice.grandTotal
                                )}
                              </strong>
                            </div>

                            <div>
                              <small>
                                {invoice.dueDate
                                  ? "DUE DATE"
                                  : "DATE"}
                              </small>

                              <span>
                                {formatDate(
                                  invoice.dueDate ||
                                    invoice.invoiceDate
                                )}
                              </span>
                            </div>

                            <span
                              className={`invoice-status ${status.toLowerCase()}`}
                            >
                              {status}
                            </span>

                            <button
                              className="invoice-view-btn"
                              onClick={() =>
                                handleViewInvoice(
                                  invoice
                                )
                              }
                              disabled={
                                loadingDetails
                              }
                            >
                              View
                            </button>

                          </div>

                        </div>
                      )
                    })}

                  </div>
                )}

              </section>
            </>
          )}

        </div>
      </main>

      {/* Invoice Details Modal */}
      {selectedInvoice && (
        <div
          className="invoice-modal"
          onClick={() =>
            setSelectedInvoice(null)
          }
        >
          <div
            className="invoice-modal-box"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="invoice-modal-header">

              <div>
                <span>
                  INVOICE DETAILS
                </span>

                <h2>
                  {
                    selectedInvoice.invoiceNumber
                  }
                </h2>
              </div>

              <button
                className="invoice-close-btn"
                onClick={() =>
                  setSelectedInvoice(null)
                }
              >
                ×
              </button>

            </div>

            <div className="invoice-modal-content">

              <div>
                <small>ORDER</small>

                <strong>
                  {selectedInvoice.order
                    ?.orderNumber ||
                    "—"}
                </strong>
              </div>

              <div>
                <small>SERVICE</small>

                <strong>
                  {getServiceName(
                    selectedInvoice
                  )}
                </strong>
              </div>

              <div>
                <small>INVOICE DATE</small>

                <strong>
                  {formatDate(
                    selectedInvoice.invoiceDate
                  )}
                </strong>
              </div>

              <div>
                <small>DUE DATE</small>

                <strong>
                  {formatDate(
                    selectedInvoice.dueDate
                  )}
                </strong>
              </div>

              <div>
                <small>SUBTOTAL</small>

                <strong>
                  {formatCurrency(
                    selectedInvoice.subtotal
                  )}
                </strong>
              </div>

              <div>
                <small>DISCOUNT</small>

                <strong>
                  {formatCurrency(
                    selectedInvoice.discount
                  )}
                </strong>
              </div>

              <div>
                <small>TAX</small>

                <strong>
                  {formatCurrency(
                    selectedInvoice.tax
                  )}
                </strong>
              </div>

              <div>
                <small>TOTAL</small>

                <strong>
                  {formatCurrency(
                    selectedInvoice.grandTotal
                  )}
                </strong>
              </div>

              <div>
                <small>AMOUNT PAID</small>

                <strong>
                  {formatCurrency(
                    selectedInvoice.amountPaid
                  )}
                </strong>
              </div>

              <div>
                <small>BALANCE DUE</small>

                <strong>
                  {formatCurrency(
                    selectedInvoice.balanceDue
                  )}
                </strong>
              </div>

              <div>
                <small>STATUS</small>

                <span
                  className={`invoice-status ${getDisplayStatus(
                    selectedInvoice
                  ).toLowerCase()}`}
                >
                  {getDisplayStatus(
                    selectedInvoice
                  )}
                </span>
              </div>

            </div>

            <div className="invoice-modal-actions">

              <button
                className="invoice-modal-close"
                onClick={() =>
                  setSelectedInvoice(null)
                }
              >
                Close
              </button>

            </div>

          </div>
        </div>
      )}

    </>
  )
}

export default Invoices

