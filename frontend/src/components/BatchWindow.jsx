import React, { useState, useEffect } from 'react';

function BatchWindow({ activeBatch }) {
  const [timeRemaining, setTimeRemaining] = useState(0);

  useEffect(() => {
    if (activeBatch?.timeRemaining) {
      setTimeRemaining(activeBatch.timeRemaining);
    }
  }, [activeBatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining(prev => Math.max(0, prev - 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = activeBatch?.expiresAt 
    ? ((timeRemaining) / (15 * 60 * 1000)) * 100 
    : 0;

  return (
    <div className="crypto-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Active Batch Window</h2>
          <p className="text-sm text-purple-300">
            {activeBatch?.status === 'open' ? 'Collecting orders' : 'Processing'}
          </p>
        </div>
      </div>

      {activeBatch && activeBatch.batchId ? (
        <>
          {/* Timer */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-purple-300">Time Remaining</span>
              <span className="text-sm text-purple-300">Batch #{activeBatch.batchId}</span>
            </div>
            <div className="text-center py-6 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/30">
              <div className="text-5xl font-bold text-white mb-2 font-mono">
                {formatTime(timeRemaining)}
              </div>
              <div className="text-purple-300 text-sm">until execution</div>
            </div>
            <div className="mt-3 batch-progress">
              <div 
                className="batch-progress-bar" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Batch Stats */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-3 rounded-lg bg-slate-800/50 border border-purple-500/20">
              <p className="text-xs text-purple-300 mb-1">Total Pool</p>
              <p className="text-xl font-bold text-white">₹{activeBatch.totalINR?.toLocaleString() || 0}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-800/50 border border-purple-500/20">
              <p className="text-xs text-purple-300 mb-1">Participants</p>
              <p className="text-xl font-bold text-white">{activeBatch.participants || 0}</p>
            </div>
          </div>

          {/* Recent Orders */}
          {activeBatch.orders && activeBatch.orders.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-purple-200 mb-3">Recent Orders</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {activeBatch.orders.slice(-5).reverse().map((order, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 border border-purple-500/10"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-purple-200 font-mono">
                        {order.walletAddress}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-white">
                      ₹{order.inrAmount.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeBatch.orders?.length === 0 && (
            <div className="text-center py-8">
              <svg className="w-16 h-16 mx-auto text-purple-500/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <p className="text-purple-400 text-sm">No orders yet</p>
              <p className="text-purple-500 text-xs mt-1">Be the first to join this batch!</p>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12">
          <svg className="w-16 h-16 mx-auto text-purple-500/30 mb-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-purple-400 text-sm">Loading batch data...</p>
        </div>
      )}
    </div>
  );
}

export default BatchWindow;
