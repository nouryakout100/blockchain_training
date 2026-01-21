# 🚀 Deployment Guide

This guide will walk you through deploying the Blockchain To-Do List application step by step.

## Part 1: Smart Contract Deployment

### Using Remix IDE

1. **Access Remix IDE**
   - Visit [remix.ethereum.org](https://remix.ethereum.org)
   - No account required for basic usage

2. **Create Contract File**
   - Click "File Explorer" in the left sidebar
   - Click the "+" icon to create a new file
   - Name it `TodoList.sol`
   - Copy the entire contents from `contracts/TodoList.sol` in this project

3. **Compile the Contract**
   - Click "Solidity Compiler" tab (second icon from top)
   - Select compiler version: `0.8.19` or compatible
   - Click "Compile TodoList.sol"
   - ✅ You should see green checkmarks if compilation succeeds

4. **Get Contract ABI**
   - In the "Solidity Compiler" tab
   - Scroll down to find "CONTRACT" section
   - Click "ABI" button next to "TodoList"
   - Copy the entire JSON output
   - Replace the content in `frontend/src/abis/TodoList.json` with this ABI

5. **Deploy to Testnet**
   - Click "Deploy & Run Transactions" tab (third icon)
   - Select "Environment": "Injected Provider - MetaMask"
   - **Important**: Connect MetaMask and switch to a testnet:
     - Sepolia Testnet (recommended)
     - Goerli Testnet
     - Mumbai (Polygon)
   - Click "Deploy" button
   - Confirm transaction in MetaMask
   - ⏳ Wait for deployment confirmation

6. **Copy Contract Address**
   - After deployment, find your contract in "Deployed Contracts" section
   - Click the copy icon next to the contract address
   - **Save this address** - you'll need it for the frontend

### Getting Test ETH

Before deploying, ensure you have test ETH:

- **Sepolia Faucet**: [sepoliafaucet.com](https://sepoliafaucet.com/)
- **Alchemy Faucet**: [sepoliafaucet.com](https://sepoliafaucet.com/)
- **Chainlink Faucet**: [faucets.chain.link](https://faucets.chain.link/)

## Part 2: Frontend Setup

### Prerequisites

- Node.js v16+ installed
- npm or yarn package manager

### Installation Steps

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   This will install:
   - React and React DOM
   - Ethers.js (v6)
   - React Scripts

3. **Configure Environment Variables**
   - Create `.env` file in `frontend/` directory:
     ```bash
     cp .env.example .env
     ```
   - Edit `.env` and add your contract address:
     ```
     REACT_APP_CONTRACT_ADDRESS=0xYourActualContractAddressHere
     ```
   - Replace `0xYourActualContractAddressHere` with the address you copied from Remix

4. **Start Development Server**
   ```bash
   npm start
   ```
   - Browser should open automatically at `http://localhost:3000`
   - If not, navigate manually to that URL

## Part 3: Testing the Application

### Initial Setup

1. **Install MetaMask** (if not already installed)
   - Chrome: [chrome.google.com/webstore](https://chrome.google.com/webstore)
   - Firefox: [addons.mozilla.org](https://addons.mozilla.org)
   - Create a new wallet or import existing one

2. **Add Test Network to MetaMask**
   - Click MetaMask extension
   - Go to Settings → Networks → Add Network
   - For Sepolia:
     - Network Name: Sepolia
     - RPC URL: `https://sepolia.infura.io/v3/YOUR_INFURA_KEY`
     - Chain ID: `11155111`
     - Currency Symbol: `ETH`
     - Block Explorer: `https://sepolia.etherscan.io`

3. **Get Test ETH**
   - Use one of the faucets mentioned above
   - Request test ETH to your MetaMask address

### Using the Application

1. **Connect Wallet**
   - Click "Connect MetaMask" button
   - Approve connection request
   - Verify wallet address is displayed

2. **Add Your First Task**
   - Type a task description
   - Click "Add Task"
   - Confirm transaction in MetaMask
   - Wait for confirmation (usually 10-30 seconds)
   - Task should appear in your list

3. **Complete a Task**
   - Click the checkbox next to any task
   - Confirm transaction in MetaMask
   - Task should be marked as completed

## Troubleshooting

### Contract Deployment Issues

**Problem**: "Insufficient funds"
- **Solution**: Get more test ETH from a faucet

**Problem**: "Transaction failed"
- **Solution**: Check you're on the correct network, ensure sufficient gas

**Problem**: "Contract compilation errors"
- **Solution**: Verify Solidity version matches (0.8.19), check for syntax errors

### Frontend Issues

**Problem**: "Contract address not configured"
- **Solution**: 
  - Verify `.env` file exists in `frontend/` directory
  - Check `REACT_APP_CONTRACT_ADDRESS` is set correctly
  - Restart development server (`npm start`)

**Problem**: "Failed to connect wallet"
- **Solution**:
  - Ensure MetaMask is installed and unlocked
  - Check MetaMask is on the same network as deployed contract
  - Refresh the page

**Problem**: "Failed to load tasks"
- **Solution**:
  - Verify contract address is correct
  - Check network matches deployment network
  - Ensure contract is deployed successfully

**Problem**: "Transaction reverted"
- **Solution**:
  - Check you have enough ETH for gas
  - Verify contract address is correct
  - Ensure you're calling functions correctly

## Production Deployment

### Frontend Deployment Options

1. **Vercel**
   ```bash
   npm install -g vercel
   cd frontend
   vercel
   ```
   - Don't forget to add environment variables in Vercel dashboard

2. **Netlify**
   ```bash
   npm run build
   # Upload build folder to Netlify
   ```
   - Add `REACT_APP_CONTRACT_ADDRESS` in Netlify environment variables

3. **GitHub Pages**
   - Build the project: `npm run build`
   - Deploy `build` folder to GitHub Pages
   - Update `package.json` with homepage field

### Mainnet Deployment

⚠️ **Warning**: Only deploy to mainnet after thorough testing!

1. Deploy contract to Ethereum Mainnet using Remix
2. Verify contract on Etherscan
3. Update frontend `.env` with mainnet contract address
4. Deploy frontend with mainnet configuration

## Next Steps

- ✅ Test all functionality on testnet
- ✅ Verify transactions on block explorer
- ✅ Test with multiple wallets
- ✅ Consider adding error handling improvements
- ✅ Add loading states for better UX
- ✅ Consider adding task deletion (if needed)

## Support

If you encounter issues:
1. Check browser console for errors
2. Verify MetaMask transaction logs
3. Check contract on block explorer
4. Review Remix IDE deployment logs

---

**Happy Deploying! 🎉**
