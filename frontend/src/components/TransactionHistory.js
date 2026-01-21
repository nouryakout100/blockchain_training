import React from 'react';
import './TransactionHistory.css';

function TransactionHistory({ transactions, onClear }) {
  if (!transactions || transactions.length === 0) {
    return null;
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'success':
        return 'status-success';
      case 'failed':
        return 'status-failed';
      default:
        return '';
    }
  };

  return (
    <div className="transaction-history">
      <div className="history-header">
        <h3>Recent Transactions</h3>
        {transactions.length > 0 && (
          <button className="clear-btn" onClick={onClear} aria-label="Clear history">
            Clear
          </button>
        )}
      </div>
      <div className="history-list">
        {transactions.slice(0, 5).map((tx, index) => (
          <div key={index} className="history-item">
            <div className="history-info">
              <span className="history-action">{tx.action}</span>
              <span className={`history-status ${getStatusClass(tx.status)}`}>
                {tx.status}
              </span>
            </div>
            <div className="history-time">{formatTime(tx.timestamp)}</div>
            {tx.hash && (
              <a
                href={`https://sepolia.etherscan.io/tx/${tx.hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="history-link"
              >
                View
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TransactionHistory;
