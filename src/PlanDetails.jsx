import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Logos
import jioLogo from "./assets/logos/jio.png";
import airtelLogo from "./assets/logos/airtel.png";
import bsnlLogo from "./assets/logos/bsnl.png";
import viLogo from "./assets/logos/vi.png";

export default function PlanDetails() {
  const { network, type, duration, data, price } = useParams();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("");
  const [coupon, setCoupon] = useState("");

  const networks = { Jio: jioLogo, Airtel: airtelLogo, BSNL: bsnlLogo, Vi: viLogo };
  const decodedData = data; // already safe

  const paymentMethods = [
    "GPay",
    "PhonePe",
    "Paytm",
    "BHIM UPI",
    "Credit/Debit Card",
    "Net Banking",
    "Wallet",
  ];

  const handlePay = () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    // Coupon logic
    let finalPrice = parseInt(price);
    let couponApplied = "None";

    if (coupon.toUpperCase() === "SAVE10") {
      finalPrice = Math.round(finalPrice * 0.9); // 10% discount
      couponApplied = "SAVE10 (10% off)";
    }

    alert(
      `Payment successful!\nPlan: ${network} ${type}\nDuration: ${duration} days | ${decodedData.replace(
        "-",
        "/"
      )}\nOriginal Price: ₹${price}\nCoupon: ${couponApplied}\nFinal Price: ₹${finalPrice}\nPayment Method: ${paymentMethod}`
    );

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 flex justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full animate-fadeIn">
        <div className="flex flex-col items-center mb-6">
          <img src={networks[network]} alt={network} className="h-20 mb-4" />
          <h1 className="text-2xl font-bold text-blue-600 text-center">
            Confirm Your Plan
          </h1>
        </div>

        <div className="mb-6 space-y-1 text-gray-700">
          <p><strong>Network:</strong> {network}</p>
          <p><strong>Type:</strong> {type}</p>
          <p><strong>Duration:</strong> {duration} days</p>
          <p><strong>Daily Data:</strong> {decodedData.replace("-", "/")}</p>
          <p className="text-green-600 font-bold"><strong>Price:</strong> ₹{price}</p>
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2 text-gray-700">
            Select Payment Method:
          </label>
          <div className="flex flex-col gap-2">
            {paymentMethods.map((method) => (
              <label key={method} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="accent-blue-500"
                />
                {method}
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2 text-gray-700">
            Coupon Code (if applicable)
          </label>
          <input
            type="text"
            placeholder="Enter coupon code"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            className="w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
          />
          <p className="text-gray-500 text-sm mt-1">
            Example: SAVE10 → gives 10% discount
          </p>
        </div>

        <button
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg transition transform hover:scale-105"
          onClick={handlePay}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
