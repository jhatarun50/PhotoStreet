import { useState } from "react";
import { LOGO_URL } from "../../lib/media";
import { useLocation, useNavigate } from "react-router-dom";
import "./PaymentOptions.css";

const paymentMethods = [
  {
    id: "upi",
    icon: "↗",
    title: "UPI",
    description: "Google Pay, PhonePe, Paytm & other UPI apps"
  },
  {
    id: "netbanking",
    icon: "🏦",
    title: "Net Banking",
    description: "Pay directly through your bank account"
  },
  {
    id: "card",
    icon: "💳",
    title: "Debit / Credit Card",
    description: "Visa, Mastercard, RuPay & supported cards"
  },
  {
    id: "wallet",
    icon: "👛",
    title: "Wallet",
    description: "Supported digital wallets"
  }
];

export default function PaymentOptions() {
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [processing, setProcessing] = useState(false);

  const applicationData = location.state?.application || {};

  const handlePayment = () => {
    setProcessing(true);

    /*
      This is currently a UI flow.
      Later this button can call your real
      payment gateway/backend API.
    */

    setTimeout(() => {
      setProcessing(false);

      alert(
        `Payment flow started using ${
          paymentMethods.find(
            (method) => method.id === selectedMethod
          )?.title
        }.`
      );
    }, 800);
  };

  return (
    <div className="payment-page">

      {/* NAVBAR */}

      <nav className="payment-nav">

        <button
          className="payment-back"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <img
          src={LOGO_URL}
          alt="PhotoStreets"
        />

        <span>
          SECURE CHECKOUT
        </span>

      </nav>


      {/* MAIN */}

      <main className="payment-container">

        <div className="payment-heading">

          <small>
            PHOTOSTREETS / PAYMENT
          </small>

          <h1>
            Choose your
            <br />
            <em>payment method.</em>
          </h1>

          <p>
            Select a secure payment method to continue
            with your PhotoStreets project.
          </p>

        </div>


        {/* PROJECT SUMMARY */}

        <section className="payment-summary">

          <div>

            <small>
              PROJECT
            </small>

            <h2>
              {applicationData.projectType ||
                "Creative Production Project"}
            </h2>

            {applicationData.company && (
              <p>
                {applicationData.company}
              </p>
            )}

          </div>


          <div className="summary-details">

            {applicationData.name && (
              <span>
                <small>CLIENT</small>
                <b>{applicationData.name}</b>
              </span>
            )}

            {applicationData.timeline && (
              <span>
                <small>TIMELINE</small>
                <b>{applicationData.timeline}</b>
              </span>
            )}

            {applicationData.budget && (
              <span>
                <small>ESTIMATED BUDGET</small>
                <b>{applicationData.budget}</b>
              </span>
            )}

          </div>

        </section>


        {/* PAYMENT METHODS */}

        <section className="payment-methods">

          <div className="methods-heading">

            <div>
              <small>
                PAYMENT OPTIONS
              </small>

              <h3>
                How would you like to pay?
              </h3>
            </div>

            <span>
              🔒 Secure
            </span>

          </div>


          <div className="payment-method-grid">

            {paymentMethods.map((method) => (

              <button
                type="button"
                key={method.id}
                className={
                  selectedMethod === method.id
                    ? "payment-method active"
                    : "payment-method"
                }
                onClick={() =>
                  setSelectedMethod(method.id)
                }
              >

                <span className="method-icon">
                  {method.icon}
                </span>

                <span className="method-info">

                  <strong>
                    {method.title}
                  </strong>

                  <small>
                    {method.description}
                  </small>

                </span>

                <span className="method-check">
                  {selectedMethod === method.id
                    ? "✓"
                    : ""}
                </span>

              </button>

            ))}

          </div>

        </section>


        {/* SELECTED PAYMENT */}

        <section className="selected-payment">

          <div>

            <small>
              SELECTED PAYMENT METHOD
            </small>

            <strong>
              {
                paymentMethods.find(
                  (method) =>
                    method.id === selectedMethod
                )?.title
              }
            </strong>

          </div>

          <button
            className="pay-now-button"
            onClick={handlePayment}
            disabled={processing}
          >

            {processing
              ? "Processing..."
              : "Pay Now →"}

          </button>

        </section>


        {/* SECURITY */}

        <div className="payment-security">

          <span>
            🔒
          </span>

          <p>
            Your payment information is handled through
            the selected secure payment method. PhotoStreets
            does not store your complete payment credentials.
          </p>

        </div>

      </main>


      {/* FOOTER */}

      <footer className="payment-footer">

        <div>

          <img
            src={LOGO_URL}
            alt="PhotoStreets"
          />

          <p>
            Creative production, connected.
          </p>

        </div>

        <small>
          © 2026 PhotoStreets · Secure Payment
        </small>

      </footer>

    </div>
  );
}