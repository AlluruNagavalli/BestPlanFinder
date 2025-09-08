import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Network logos
import jioLogo from "./assets/logos/jio.png";
import airtelLogo from "./assets/logos/airtel.png";
import bsnlLogo from "./assets/logos/bsnl.png";
import viLogo from "./assets/logos/vi.png";

const networks = [
  { name: "Jio", logo: jioLogo },
  { name: "Airtel", logo: airtelLogo },
  { name: "BSNL", logo: bsnlLogo },
  { name: "Vi", logo: viLogo },
];

// Plans data (no `/` in data)
const plansData = [
  // Jio
  { network: "Jio", type: "Prepaid", duration: 28, data: "1GB-per-day", price: 199 },
  { network: "Jio", type: "Prepaid", duration: 56, data: "1.5GB-per-day", price: 399 },
  { network: "Jio", type: "Prepaid", duration: 84, data: "2GB-per-day", price: 599 },
  { network: "Jio", type: "Postpaid", duration: 30, data: "Unlimited", price: 699 },
  // Airtel
  { network: "Airtel", type: "Prepaid", duration: 28, data: "1GB-per-day", price: 249 },
  { network: "Airtel", type: "Prepaid", duration: 56, data: "1.5GB-per-day", price: 449 },
  { network: "Airtel", type: "Prepaid", duration: 84, data: "2GB-per-day", price: 649 },
  { network: "Airtel", type: "Postpaid", duration: 30, data: "Unlimited", price: 799 },
  // BSNL
  { network: "BSNL", type: "Prepaid", duration: 28, data: "1GB-per-day", price: 199 },
  { network: "BSNL", type: "Prepaid", duration: 56, data: "1.25GB-per-day", price: 349 },
  { network: "BSNL", type: "Prepaid", duration: 84, data: "1.5GB-per-day", price: 499 },
  { network: "BSNL", type: "Postpaid", duration: 30, data: "Unlimited", price: 599 },
  // Vi
  { network: "Vi", type: "Prepaid", duration: 28, data: "1.5GB-per-day", price: 219 },
  { network: "Vi", type: "Prepaid", duration: 56, data: "2GB-per-day", price: 419 },
  { network: "Vi", type: "Prepaid", duration: 84, data: "2.5GB-per-day", price: 619 },
  { network: "Vi", type: "Postpaid", duration: 30, data: "Unlimited", price: 699 },
];

export default function Home() {
  const navigate = useNavigate();
  const [selectedNetwork, setSelectedNetwork] = useState("");
  const [planType, setPlanType] = useState("");
  const [duration, setDuration] = useState("");
  const [dailyData, setDailyData] = useState("");

  const filteredPlans = plansData.filter(
    (plan) =>
      (!selectedNetwork || plan.network === selectedNetwork) &&
      (!planType || plan.type === planType) &&
      (!duration || plan.duration === parseInt(duration)) &&
      (!dailyData || plan.data === dailyData)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl p-8 animate-fadeIn">
        <h1 className="text-3xl font-bold text-blue-600 mb-6 text-center">
          Find the Best Mobile Plan
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Network Dropdown */}
          <div>
            <label className="block font-semibold mb-2 text-gray-700">Network</label>
            <select
              className="w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 transition"
              value={selectedNetwork}
              onChange={(e) => setSelectedNetwork(e.target.value)}
            >
              <option value="">Select Network</option>
              {networks.map((net) => (
                <option key={net.name} value={net.name}>
                  {net.name}
                </option>
              ))}
            </select>
          </div>

          {/* Plan Type */}
          <div>
            <label className="block font-semibold mb-2 text-gray-700">Plan Type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="type"
                  value=""
                  checked={planType === ""}
                  onChange={(e) => setPlanType(e.target.value)}
                  className="accent-gray-500"
                />
                All
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="type"
                  value="Prepaid"
                  checked={planType === "Prepaid"}
                  onChange={(e) => setPlanType(e.target.value)}
                  className="accent-green-500"
                />
                Prepaid
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="type"
                  value="Postpaid"
                  checked={planType === "Postpaid"}
                  onChange={(e) => setPlanType(e.target.value)}
                  className="accent-blue-500"
                />
                Postpaid
              </label>
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block font-semibold mb-2 text-gray-700">Duration (days)</label>
            <select
              className="w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 transition"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="">Select Duration</option>
              <option value="28">28</option>
              <option value="56">56</option>
              <option value="84">84</option>
              <option value="30">30 (Postpaid)</option>
            </select>
          </div>

          {/* Daily Data */}
          <div>
            <label className="block font-semibold mb-2 text-gray-700">Daily Data</label>
            <select
              className="w-full border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 transition"
              value={dailyData}
              onChange={(e) => setDailyData(e.target.value)}
            >
              <option value="">Select Data</option>
              <option value="1GB-per-day">1GB/day</option>
              <option value="1.25GB-per-day">1.25GB/day</option>
              <option value="1.5GB-per-day">1.5GB/day</option>
              <option value="2GB-per-day">2GB/day</option>
              <option value="2.5GB-per-day">2.5GB/day</option>
              <option value="Unlimited">Unlimited</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPlans.length > 0 ? (
            filteredPlans.map((plan, idx) => {
              const netLogo = networks.find((n) => n.name === plan.network)?.logo;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-2xl p-4 flex flex-col items-center hover:shadow-xl transition transform hover:scale-105"
                >
                  <img src={netLogo} alt={plan.network} className="h-16 mb-4" />
                  <h2 className="text-xl font-semibold text-gray-800">
                    {plan.network} {plan.type}
                  </h2>
                  <p className="text-gray-600">
                    {plan.duration} days | {plan.data.replace("-", "/")}
                  </p>
                  <p className="text-green-600 font-bold text-lg mt-2">₹{plan.price}</p>
                  <button
                    className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-1 rounded-lg transition transform hover:scale-105"
                    onClick={() =>
                      navigate(
                        `/plan/${plan.network}/${plan.type}/${plan.duration}/${plan.data}/${plan.price}`
                      )
                    }
                  >
                    Recharge Now
                  </button>
                </div>
              );
            })
          ) : (
            <p className="col-span-full text-center text-gray-500 mt-10">
              No plans found for selected options.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
