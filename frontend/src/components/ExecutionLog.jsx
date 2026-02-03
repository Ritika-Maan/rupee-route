import React from 'react';

function ExecutionLog({ orders }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'pending':
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'failed':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      default:
        return 'text-purple-400 bg-purple-500/20 border-purple-500/30';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'pending':
        return (
          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        );
      case 'failed':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-IN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="crypto-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-teal-600 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">Your Orders</h2>
          <p className="text-sm text-purple-300">Transaction history</p>
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {orders && orders.length > 0 ? (
          orders.map((order) => (
            <div
              key={order.orderId}
              className="p-4 rounded-xl bg-slate-800/50 border border-purple-500/20 hover:border-purple-500/40 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </span>
                  <span className="text-purple-300 text-xs">
                    #{order.orderId}
                  </span>
                </div>
                <span className="text-purple-400 text-xs">
                  {formatDate(order.createdAt)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-purple-300 mb-1">Amount</p>
                  <p className="text-white font-bold">₹{order.inrAmount.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-purple-300 mb-1">Crypto</p>
                  <p className="text-white font-bold">{order.symbol}</p>
                </div>
                {order.tokensReceived > 0 && (
                  <>
                    <div>
                      <p className="text-xs text-purple-300 mb-1">Received</p>
                      <p className="text-green-400 font-bold text-sm">
                        {order.tokensReceived.toFixed(8)} {order.symbol}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-purple-300 mb-1">Type</p>
                      <p className="text-white font-semibold text-sm">
                        {order.orderType === 'batch' ? (
                          <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Batch
                          </span>
                        ) : (
                          'Instant'
                        )}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {order.batchId && (
                <div className="mt-3 pt-3 border-t border-purple-500/20">
                  <span className="text-xs text-purple-400">
                    Batch #{order.batchId} • Position #{order.batchPosition}
                  </span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-purple-500/30 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-purple-400 text-sm">No orders yet</p>
            <p className="text-purple-500 text-xs mt-1">Your transaction history will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExecutionLog;
