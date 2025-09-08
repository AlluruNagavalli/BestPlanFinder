import React, { useState } from "react";

const plans = [
  {
    id: 1,
    operator: "Jio",
    price: 239,
    validity: 28,
    data: "1.5GB",
    calling: "Unlimited",
    features: ["SMS", "Roaming"],
  },
  {
    id: 2,
    operator: "Airtel",
    price: 299,
    validity: 28,
    data: "2GB",
    calling: "Unlimited",
    features: ["OTT", "SMS"],
  },
  {
    id: 3,
    operator: "Vi",
    price: 199,
    validity: 28,
    data: "1GB",
    calling: "Limited",
    features: ["SMS"],
  },
  {
    id: 4,
    operator: "BSNL",
    price: 399,
    validity: 56,
    data: "2GB",
    calling: "Unlimited",
    features: ["OTT", "SMS", "Roaming"],
  },
];

export default function App() {
  const [budget, setBudget] = useState("");
  const [data, setData] = useState("");
  const [validity, setValidity] = useState("");
  const [calling, setCalling] = useState("");
  const [features, setFeatures] = useState([]);
  const [recommendation, setRecommendation] = useState(null);
  const [matches, setMatches] = useState([]);

  const handleFeatureChange = (e) => {
    const { value, checked } = e.target;
    setFeatures((prev) =>
      checked ? [...prev, value] : prev.filter((f) => f !== value)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let filtered = plans.filter((plan) => {
      return (
        (!budget || plan.price <= budget) &&
        (!data || plan.data === data) &&
        (!validity || plan.validity === parseInt(validity)) &&
        (!calling || plan.calling === calling || calling === "Doesn't matter") &&
        (features.length === 0 ||
          features.every((f) => plan.features.includes(f)))
      );
    });

    if (filtered.length > 0) {
      setRecommendation(filtered[0]); // Best match
      setMatches(filtered);
    } else {
      setRecommendation(null);
      setMatches([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        📱 Best Mobile Plan Finder
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg"
      >
        <label className="block mb-3">
          Monthly Budget (₹):
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="mt-1 w-full border p-2 rounded-lg"
          />
        </label>

        <label className="block mb-3">
          Daily Data:
          <select
            value={data}
            onChange={(e) => setData(e.target.value)}
            className="mt-1 w-full border p-2 rounded-lg"
          >
            <option value="">Select</option>
            <option value="1GB">1GB</option>
            <option value="1.5GB">1.5GB</option>
            <option value="2GB">2GB</option>
            <option value="Unlimited">Unlimited</option>
          </select>
        </label>

        <label className="block mb-3">
          Validity:
          <select
            value={validity}
            onChange={(e) => setValidity(e.target.value)}
            className="mt-1 w-full border p-2 rounded-lg"
          >
            <option value="">Select</option>
            <option value="28">28 days</option>
            <option value="56">56 days</option>
            <option value="84">84 days</option>
            <option value="365">365 days</option>
          </select>
        </label>

        <label className="block mb-3">
          Calling Preference:
          <select
            value={calling}
            onChange={(e) => setCalling(e.target.value)}
            className="mt-1 w-full border p-2 rounded-lg"
          >
            <option value="">Select</option>
            <option value="Unlimited">Unlimited</option>
            <option value="Limited">Limited</option>
            <option value="Doesn't matter">Doesn't matter</option>
          </select>
        </label>

        <div className="mb-3">
          Extra Features:
          <div className="flex flex-wrap gap-3 mt-2">
            {["OTT", "SMS", "Roaming"].map((f) => (
              <label key={f} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={f}
                  onChange={handleFeatureChange}
                />
                <span>{f}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
        >
          🔍 Find Best Plan
        </button>
      </form>

      {/* Recommendation */}
      {recommendation && (
        <div className="mt-6 w-full max-w-2xl">
          <h2 className="text-2xl font-semibold text-green-600 mb-4">
            ✅ Best Recommended Plan
          </h2>
          <div className="bg-green-100 p-4 rounded-xl shadow-md">
            <h3 className="text-xl font-bold">
              {recommendation.operator} - ₹{recommendation.price}
            </h3>
            <p>
              {recommendation.validity} days | {recommendation.data}/day |{" "}
              {recommendation.calling} Calls
            </p>
            <p className="text-sm text-gray-600">
              Features: {recommendation.features.join(", ")}
            </p>
          </div>
        </div>
      )}

      {/* Other Matches */}
      {matches.length > 1 && (
        <div className="mt-6 w-full max-w-2xl">
          <h2 className="text-2xl font-semibold text-blue-600 mb-4">
            Other Matching Plans
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {matches.slice(1).map((plan) => (
              <div
                key={plan.id}
                className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <h3 className="text-lg font-bold">
                  {plan.operator} - ₹{plan.price}
                </h3>
                <p>
                  {plan.validity} days | {plan.data}/day | {plan.calling} Calls
                </p>
                <p className="text-sm text-gray-600">
                  Features: {plan.features.join(", ")}
                </p>
                <button className="mt-2 bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600">
                  Recharge Now
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Match */}
      {recommendation === null && matches.length === 0 && (
        <p className="mt-6 text-red-500 font-semibold">
          ❌ No matching plans found.
        </p>
      )}
    </div>
  );
}
