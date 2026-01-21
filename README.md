# 📋 Blockchain-Based To-Do List

A decentralized To-Do List application built on blockchain technology that allows users to create, manage, and track tasks in a transparent and tamper-proof environment. All tasks are stored on a smart contract deployed to the blockchain, ensuring data integrity and immutability.

## 🎯 Project Overview

This project demonstrates practical understanding of:
- **Blockchain fundamentals** and decentralized systems
- **Smart contract development** using Solidity
- **Web3 integration** with React.js and Ethers.js
- **Wallet-based authentication** using MetaMask
- **dApp architecture** and user interaction patterns

## ✨ Features

- ✅ **Add Tasks**: Create new tasks stored immutably on the blockchain
- 📋 **View Tasks**: Display all your tasks with creation timestamps
- ✅ **Complete Tasks**: Mark tasks as completed (toggle status)
- ✏️ **Edit Tasks**: Update task content with modal interface
- 🗑️ **Delete Tasks**: Remove tasks from your list
- 🔍 **Filter Tasks**: Filter by All, Active, or Completed
- 📜 **Transaction History**: View recent transaction status and links
- 🔄 **Retry Mechanism**: Automatic retry for failed network requests
- 💀 **Loading Skeletons**: Beautiful loading states during data fetching
- 🔒 **Immutable Storage**: All data stored on-chain, tamper-proof
- 💼 **Wallet Integration**: Connect using MetaMask wallet
- 🌐 **Transparent**: All transactions are verifiable on the blockchain
- 🧪 **Comprehensive Testing**: Unit tests for components

## 🛠️ Technologies Used

- **Solidity** ^0.8.19 - Smart contract development
- **React.js** ^18.2.0 - Frontend framework
- **Ethers.js** ^6.9.0 - Ethereum JavaScript library
- **MetaMask** - Crypto wallet for user interaction
- **Remix IDE** - For contract deployment and testing

## 📁 Project Structure

```
blockchain_training/
├── contracts/
│   └── TodoList.sol          # Smart contract
├── frontend/
│   ├── public/
│   │   └── index.html        # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletConnection.js
│   │   │   ├── AddTask.js
│   │   │   └── TaskList.js
│   │   ├── abis/
│   │   │   └── TodoList.json # Contract ABI
│   │   ├── App.js            # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **MetaMask** browser extension installed
- **Remix IDE** account (for contract deployment)
- Basic understanding of blockchain concepts

### Step 1: Deploy the Smart Contract

1. **Open Remix IDE**
   - Go to [remix.ethereum.org](https://remix.ethereum.org)

2. **Create New File**
   - Click "File Explorer" → "Create new file"
   - Name it `TodoList.sol`
   - Copy the contents from `contracts/TodoList.sol`

3. **Compile the Contract**
   - Go to "Solidity Compiler" tab
   - Select compiler version `0.8.19` or higher
   - Click "Compile TodoList.sol"

4. **Deploy the Contract**
   - Go to "Deploy & Run Transactions" tab
   - Select environment: "Injected Provider - MetaMask"
   - Choose network: **Sepolia Testnet** (recommended for testing)
   - Click "Deploy"
   - **Important**: Copy the deployed contract address

5. **Get Contract ABI**
   - After compilation, go to "Solidity Compiler" tab
   - Click "ABI" button below the contract name
   - Copy the ABI JSON
   - Replace the content in `frontend/src/abis/TodoList.json` with the copied ABI

### Step 2: Set Up the Frontend

1. **Navigate to Frontend Directory**
   ```bash
   cd frontend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Contract Address**
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Open `.env` and add your deployed contract address:
     ```
     REACT_APP_CONTRACT_ADDRESS=0xYourContractAddressHere
     ```

4. **Start Development Server**
   ```bash
   npm start
   ```
   - The app will open at `http://localhost:3000`

### Step 3: Use the Application

1. **Connect MetaMask**
   - Click "Connect MetaMask" button
   - Approve the connection request
   - Make sure you're on the same network as your deployed contract

2. **Add Tasks**
   - Enter a task description
   - Click "Add Task"
   - Confirm the transaction in MetaMask
   - Wait for transaction confirmation

3. **Manage Tasks**
   - View all your tasks
   - Click checkbox to mark tasks as completed
   - All changes are recorded on the blockchain

## 🔧 Smart Contract Functions

### Public Functions

- `createTask(string memory _content)` - Create a new task
- `toggleTask(uint256 _id)` - Toggle task completion status
- `updateTask(uint256 _id, string memory _newContent)` - Update task content
- `deleteTask(uint256 _id)` - Delete a task from user's list
- `getTask(uint256 _id)` - Get a specific task by ID
- `getUserTasks()` - Get all tasks for the caller
- `getTaskCount()` - Get total number of tasks

### Events

- `TaskCreated` - Emitted when a new task is created
- `TaskCompleted` - Emitted when a task's completion status changes
- `TaskUpdated` - Emitted when a task is updated
- `TaskDeleted` - Emitted when a task is deleted

## 🌐 Network Configuration

### Test Networks (Recommended for Development)

- **Sepolia Testnet**: Network ID `11155111`
- **Goerli Testnet**: Network ID `5`
- **Mumbai (Polygon)**: Network ID `80001`

### Getting Test ETH

For test networks, you can get free test ETH from:
- [Sepolia Faucet](https://sepoliafaucet.com/)
- [Alchemy Faucet](https://sepoliafaucet.com/)
- [Chainlink Faucet](https://faucets.chain.link/)

## 📝 Contract Deployment Checklist

- [ ] Contract compiled successfully
- [ ] Contract deployed to testnet
- [ ] Contract address copied
- [ ] Contract ABI exported and updated in frontend
- [ ] `.env` file configured with contract address
- [ ] MetaMask connected to correct network
- [ ] Test transaction successful

## 🐛 Troubleshooting

### "Contract address not configured"
- Make sure `.env` file exists in `frontend/` directory
- Verify `REACT_APP_CONTRACT_ADDRESS` is set correctly
- Restart the development server after changing `.env`

### "Failed to connect wallet"
- Ensure MetaMask is installed and unlocked
- Check that MetaMask is connected to the correct network
- Try refreshing the page

### "Transaction failed"
- Verify you have enough ETH for gas fees
- Check that you're on the correct network
- Ensure contract address is correct

### "Failed to load tasks"
- Verify contract address is correct
- Check network connection
- Ensure contract is deployed and verified

## 📚 Learning Resources

- [Solidity Documentation](https://docs.soliditylang.org/)
- [Ethers.js Documentation](https://docs.ethers.org/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [Remix IDE Guide](https://remix-ide.readthedocs.io/)

## 🔐 Security Notes

- This is a **learning project** - not production-ready
- Always use test networks for development
- Never share your private keys or seed phrases
- Be cautious with real ETH on mainnet
- Review gas costs before confirming transactions

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit improvements!

## 🌐 Deployment to GitHub Pages

Deploy your application to GitHub Pages for free hosting:

### Quick Deploy

1. **Create GitHub Repository**
   - Go to [github.com/new](https://github.com/new)
   - Create a public repository named `blockchain_training`

2. **Update Homepage in package.json**
   - Edit `frontend/package.json`
   - Replace `YOUR_USERNAME` in the homepage field:
     ```json
     "homepage": "https://YOUR_USERNAME.github.io/blockchain_training"
     ```

3. **Push Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/blockchain_training.git
   git push -u origin main
   ```

4. **Deploy**
   ```bash
   cd frontend
   npm install
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository → **Settings** → **Pages**
   - Source: `gh-pages` branch → `/ (root)`
   - Click **Save**

Your app will be live at: `https://YOUR_USERNAME.github.io/blockchain_training`

📖 **Full deployment guide**: See [GITHUB_PAGES_DEPLOYMENT.md](./GITHUB_PAGES_DEPLOYMENT.md)  
⚡ **Quick start**: See [DEPLOY_QUICKSTART.md](./DEPLOY_QUICKSTART.md)

## 📧 Support

For issues or questions, please open an issue in the repository.

---

**Happy Building! 🚀**
