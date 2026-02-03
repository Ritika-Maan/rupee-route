import React from 'react';

function ComparisonView({ comparison, onCreateOrder, walletConnected }) {
  if (!comparison) return null;

  const FeeBreakdown = ({ fees, type }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-purple-300">Trading Fee</span>
        <span className="text-white font-semibold">₹{fees.tradingFee.toLocaleString()}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-purple-300">Spread Cost</span>
        <span className="text-white font-semibold">₹{fees.spreadCost.toLocaleString()}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-purple-300">On-Ramp Fee</span>
        <span className="text-white font-semibold">₹{fees.onRampFee.toLocaleString()}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-purple-300">Gas Fee</span>
        <span className="text-white font-semibold">₹{fees.gasFee.toLocaleString()}</span>
      </div>
      <div className="border-t border-purple-500/30 pt-2 mt-2">
        <div className="flex justify-between">
          <span className="text-purple-200 font-semibold">Total Fees</span>
          <span className="text-white font-bold">₹{fees.totalFees.toLocaleString()}</span>
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-purple-200 font-semibold">Fee %</span>
          <span className="text-purple-400 font-bold">{fees.feePercentage}%</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="crypto-card animate-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Fee Comparison</h2>
          <p className="text-sm text-purple-300">Instant vs Batch Buy</p>
        </div>
      </div>

      {/* Savings Banner */}
      <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-300 text-sm font-semibold">Batch Execution Savings</p>
            <p className="text-white text-2xl font-bold mt-1">₹{comparison.savings.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-2 bg-green-500/30 px-3 py-1 rounded-full">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
              </svg>
              <span className="text-green-300 font-bold">{comparison.savingsPercentage}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* Instant Buy */}
        <div className="p-4 rounded-xl bg-slate-800/50 border border-purple-500/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Instant Buy</h3>
            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <FeeBreakdown fees={comparison.instant} type="instant" />
          <div className="mt-4 p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
            <p className="text-xs text-purple-300 mb-1">You Receive</p>
            <p className="text-white font-bold text-lg">{comparison.instant.tokensReceived} {comparison.symbol}</p>
          </div>
        </div>

        {/* Batch Buy */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border-2 border-purple-500/40 glow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white">Batch Buy</h3>
            <div className="flex items-center gap-1 bg-green-500/30 px-2 py-1 rounded-full">
              <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-green-300 text-xs font-bold">BEST</span>
            </div>
          </div>
          <FeeBreakdown fees={comparison.batch} type="batch" />
          <div className="mt-4 p-3 rounded-lg bg-purple-500/20 border border-purple-500/30">
            <p className="text-xs text-purple-300 mb-1">You Receive</p>
            <p className="text-white font-bold text-lg">{comparison.batch.tokensReceived} {comparison.symbol}</p>
            <p className="text-green-400 text-xs mt-1">+{comparison.extraTokens.toFixed(8)} extra</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid md:grid-cols-2 gap-3">
        <button
          onClick={() => onCreateOrder('instant')}
          disabled={!walletConnected}
          className="btn-secondary flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Execute Instantly
        </button>
        <button
          onClick={() => onCreateOrder('batch')}
          disabled={!walletConnected}
          className="btn-primary flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Join Batch (Save ₹{comparison.savings})
        </button>
      </div>

      {!walletConnected && (
        <p className="text-center text-purple-400 text-sm mt-3">
          Connect your wallet to execute orders
        </p>
      )}
    </div>
  );
}

export default ComparisonView;
