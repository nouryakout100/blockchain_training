import React from 'react';
import './WalletConnection.css';

function WalletConnection({ account, onConnect, onDisconnect, loading }) {
  const formatAddress = (address) => {
    if (!address) return '';
    
    // Validate address format
    if (typeof address !== 'string' || address.length < 10) {
      return 'Invalid address';
    }
    
    try {
      return `${address.slice(0, 6)}...${address.slice(-4)}`;
    } catch (error) {
      return 'Invalid address';
    }
  };

  const handleConnect = () => {
    if (loading) return; // Prevent multiple clicks
    
    try {
      onConnect();
    } catch (error) {
      console.error('Error connecting wallet:', error);
    }
  };

  const handleDisconnect = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Always allow disconnect, even if loading
    try {
      onDisconnect();
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
    }
  };

  return (
    <div className="wallet-connection">
      {account ? (
        <div className="wallet-connected">
          <div className="wallet-info">
            <span className="wallet-address" title={account}>
              {formatAddress(account)}
            </span>
          </div>
          <button
            onClick={handleDisconnect}
            className="disconnect-btn"
            aria-label="Disconnect wallet"
            type="button"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={handleConnect}
          className="connect-btn"
          disabled={loading}
          aria-label="Connect wallet"
        >
          {loading ? 'Connecting...' : 'Connect Wallet'}
        </button>
      )}
    </div>
  );
}

export default WalletConnection;
