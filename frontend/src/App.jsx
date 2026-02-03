import React, { useState } from "react";

import WalletConnect from "./components/WalletConnect";
import OrderForm from "./components/OrderForm";
import ComparisonView from "./components/ComparisonView";
import BatchWindow from "./components/BatchWindow";
import Dashboard from "./components/Dashboard";
import ExecutionLog from "./components/ExecutionLog";

import api from "./services/api";

function App() {

  // Wallet
  const [account, setAccount] = useState("");
  const [connected, setConnected] = useState(false);

  // Order state
  const [selectedCrypto, setSelectedCrypto] = useState("BTC");
  const [inrAmount, setInrAmount] = useState("");
  const [comparison, setComparison] = useState(null);

  /**
   * Compare instant vs batch
   */
  const handleCompare = async (amount, symbol) => {
    try {

      const res = await api.post("/orders/compare", {
        inrAmount: amount,
        symbol
      });

      setComparison(res.data);

    } catch (err) {
      console.error("Compare error:", err);
      alert("Failed to compare. Backend issue.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Header */}
      <header className="bg-gray-800 p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-400">
          RupeeRoute (Demo Mode)
        </h1>

        <WalletConnect
          setAccount={setAccount}
          setConnected={setConnected}
        />
      </header>

      {/* Main */}
      <main className="p-6 space-y-6">

        {/* Order Form */}
        <OrderForm
          selectedCrypto={selectedCrypto}
          setSelectedCrypto={setSelectedCrypto}
          inrAmount={inrAmount}
          setInrAmount={setInrAmount}
          onCompare={handleCompare}
        />

        {/* Comparison */}
        {comparison && (
          <ComparisonView comparison={comparison} />
        )}

        {/* Batch Window */}
        <BatchWindow />

        {/* Dashboard */}
        <Dashboard account={account} />

        {/* Execution Log */}
        <ExecutionLog />

      </main>

    </div>
  );
}

export default App;
