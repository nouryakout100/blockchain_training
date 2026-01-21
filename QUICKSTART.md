# ⚡ Quick Start Guide

Get your Blockchain To-Do List running in 5 minutes!

## 🎯 Prerequisites Checklist

- [ ] Node.js installed (v16+)
- [ ] MetaMask browser extension installed
- [ ] MetaMask account created
- [ ] Test ETH in your wallet (get from faucet)

## 🚀 5-Minute Setup

### 1. Deploy Smart Contract (2 minutes)

1. Go to [remix.ethereum.org](https://remix.ethereum.org)
2. Create new file `TodoList.sol`
3. Copy code from `contracts/TodoList.sol`
4. Compile (Solidity Compiler tab → Compile)
5. Deploy (Deploy & Run tab → Injected Provider → Deploy)
6. **Copy the contract address** ⚠️

### 2. Update Contract ABI (1 minute)

1. In Remix, click "ABI" button in Solidity Compiler tab
2. Copy the JSON
3. Replace content in `frontend/src/abis/TodoList.json`

### 3. Setup Frontend (2 minutes)

```bash
cd frontend
npm install
```

Create `.env` file:
```bash
echo "REACT_APP_CONTRACT_ADDRESS=0xYourContractAddressHere" > .env
```

Replace `0xYourContractAddressHere` with your actual contract address!

Start the app:
```bash
npm start
```

### 4. Connect & Use

1. Open `http://localhost:3000`
2. Click "Connect MetaMask"
3. Switch to Sepolia testnet in MetaMask
4. Add your first task! 🎉

## 🔗 Test Networks

**Sepolia (Recommended)**
- Chain ID: 11155111
- Faucet: [sepoliafaucet.com](https://sepoliafaucet.com/)

**Goerli**
- Chain ID: 5
- Faucet: [goerlifaucet.com](https://goerlifaucet.com/)

## ❓ Common Issues

**"Contract address not configured"**
→ Create `.env` file in `frontend/` directory with your contract address

**"Failed to connect wallet"**
→ Make sure MetaMask is installed and unlocked

**"Transaction failed"**
→ Check you have test ETH and are on the correct network

## 📚 Full Documentation

- See `README.md` for complete documentation
- See `DEPLOYMENT.md` for detailed deployment steps

---

**Need help?** Check the troubleshooting section in README.md
