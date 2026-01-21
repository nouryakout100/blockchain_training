import React, { useState, useEffect, useCallback, useRef } from 'react';
import './App.css';
import WalletConnection from './components/WalletConnection';
import TaskList from './components/TaskList';
import AddTask from './components/AddTask';
import TaskFilter from './components/TaskFilter';
import TransactionHistory from './components/TransactionHistory';
import LoadingSkeleton from './components/LoadingSkeleton';
import { ethers } from 'ethers';
import TodoListABI from './abis/TodoList.json';

function App() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [tasksLoading, setTasksLoading] = useState(false);
  const [addingTask, setAddingTask] = useState(false);
  const [networkError, setNetworkError] = useState(null);
  const [transactionError, setTransactionError] = useState(null);
  const [isContractValid, setIsContractValid] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const processingRef = useRef(false);
  const retryCountRef = useRef({});
  const isDisconnectingRef = useRef(false);
  const loadTasksRef = useRef(false);

  // Contract address - Update this after deploying your contract
  const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS || '';

  // Validate contract address format
  const isValidAddress = (address) => {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
  };

  // Check if contract exists and is valid
  const validateContract = useCallback(async (contractInstance, provider) => {
    // Don't validate if disconnecting
    if (isDisconnectingRef.current) {
      return false;
    }
    
    try {
      // Check if contract has code
      const code = await provider.getCode(CONTRACT_ADDRESS);
      if (!code || code === '0x' || code === '0x0') {
        // Only log if not disconnecting
        if (!isDisconnectingRef.current) {
          console.error('No contract code found at address');
        }
        return false; // Contract doesn't exist at this address
      }
      
      // Try calling a view function to verify it's the right contract
      // Add timeout to prevent hanging
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Contract validation timeout')), 10000)
      );
      
      const validationPromise = contractInstance.getTaskCount();
      await Promise.race([validationPromise, timeoutPromise]);
      
      return true;
    } catch (error) {
      // Only log if not disconnecting
      if (!isDisconnectingRef.current) {
        console.error('Contract validation error:', error);
        // Don't fail validation on timeout or network errors - let user try
        if (error.message && error.message.includes('timeout')) {
          console.warn('Contract validation timed out, but contract code exists');
          return true; // Assume valid if code exists
        }
      }
      return false;
    }
  }, [CONTRACT_ADDRESS]);

  // Get user-friendly error message
  const getErrorMessage = useCallback((error) => {
    if (!error) return 'An unknown error occurred';
    
    const errorMessage = error.message || error.toString();
    
    // User rejected transaction
    if (errorMessage.includes('user rejected') || 
        errorMessage.includes('User denied') ||
        errorMessage.includes('User rejected') ||
        errorMessage.includes('rejected')) {
      return 'Transaction was cancelled';
    }
    
    // Insufficient funds
    if (errorMessage.includes('insufficient funds') || 
        errorMessage.includes('insufficient balance') ||
        errorMessage.includes('insufficient')) {
      return 'Insufficient funds for gas fees';
    }
    
    // Network errors
    if (errorMessage.includes('network') || 
        errorMessage.includes('Network') ||
        errorMessage.includes('network error')) {
      return 'Network error. Please check your connection';
    }
    
    // Contract errors
    if (errorMessage.includes('revert') || 
        errorMessage.includes('execution reverted') ||
        errorMessage.includes('reverted')) {
      if (errorMessage.includes('Task does not exist')) {
        return 'Task not found';
      }
      if (errorMessage.includes('Only task owner') || errorMessage.includes('task owner')) {
        return 'You can only modify your own tasks';
      }
      if (errorMessage.includes('Task content cannot be empty') || errorMessage.includes('empty')) {
        return 'Task content cannot be empty';
      }
      return 'Transaction failed. Please try again';
    }
    
    // Timeout errors
    if (errorMessage.includes('timeout') || 
        errorMessage.includes('Timeout')) {
      return 'Request timed out. Please try again';
    }
    
    // RPC errors
    if (errorMessage.includes('RPC') || 
        errorMessage.includes('rpc') ||
        errorMessage.includes('fetch')) {
      return 'Network connection issue. Please try again';
    }
    
    return 'An error occurred. Please try again';
  }, []);

  // Add transaction to history
  const addTransaction = useCallback((action, status, hash = null) => {
    const tx = {
      action,
      status,
      hash,
      timestamp: Date.now()
    };
    setTransactions(prev => [tx, ...prev].slice(0, 10)); // Keep last 10
  }, []);

  // Retry mechanism for failed transactions
  const retryTransaction = useCallback(async (fn, action, maxRetries = 3) => {
    const key = `${action}-${Date.now()}`;
    retryCountRef.current[key] = 0;

    const attempt = async () => {
      try {
        const result = await fn();
        delete retryCountRef.current[key];
        return result;
      } catch (error) {
        retryCountRef.current[key]++;
        if (retryCountRef.current[key] < maxRetries) {
          console.log(`Retrying ${action} (attempt ${retryCountRef.current[key]}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, 1000 * retryCountRef.current[key]));
          return attempt();
        } else {
          delete retryCountRef.current[key];
          throw error;
        }
      }
    };

    return attempt();
  }, []);

  // Filter tasks based on selected filter
  useEffect(() => {
    let filtered = tasks;
    
    if (filter === 'active') {
      filtered = tasks.filter(task => !task.completed);
    } else if (filter === 'completed') {
      filtered = tasks.filter(task => task.completed);
    }
    
    setFilteredTasks(filtered);
  }, [tasks, filter]);


  const connectWallet = useCallback(async () => {
    // Don't connect if user just disconnected
    if (isDisconnectingRef.current) {
      return;
    }
    
    if (!window.ethereum) {
      setNetworkError('MetaMask is not installed. Please install MetaMask to continue.');
      return;
    }

    try {
      setLoading(true);
      setNetworkError(null);
      setTransactionError(null);
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      
      // Check if user has accounts
      const accounts = await provider.send('eth_requestAccounts', []);
      if (!accounts || accounts.length === 0) {
        setNetworkError('No accounts found. Please unlock MetaMask.');
        setLoading(false);
        return;
      }

      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      if (!address) {
        setNetworkError('Failed to get wallet address.');
        setLoading(false);
        return;
      }
      
      setAccount(address);

      // Validate contract address
      if (!CONTRACT_ADDRESS) {
        setNetworkError('Contract address not configured.');
        setIsContractValid(false);
        setLoading(false);
        return;
      }

      if (!isValidAddress(CONTRACT_ADDRESS)) {
        setNetworkError('Invalid contract address format.');
        setIsContractValid(false);
        setLoading(false);
        return;
      }

      // Create contract instance
      const contractInstance = new ethers.Contract(
        CONTRACT_ADDRESS,
        TodoListABI.abi,
        signer
      );

      // Validate contract exists and is correct
      const isValid = await validateContract(contractInstance, provider);
      if (!isValid) {
        // Double-check if contract code exists
        const code = await provider.getCode(CONTRACT_ADDRESS);
        if (!code || code === '0x' || code === '0x0') {
          setNetworkError('Contract not found at this address. Please verify the contract address and network.');
        } else {
          // Contract code exists but validation failed - might be network issue
          console.warn('Contract code exists but validation failed, proceeding anyway');
          setContract(contractInstance);
          setIsContractValid(true);
          setNetworkError(null);
          setLoading(false);
          return;
        }
        setIsContractValid(false);
        setLoading(false);
        return;
      }

      setContract(contractInstance);
      setIsContractValid(true);
      setNetworkError(null);
    } catch (error) {
      // Don't show errors if user is disconnecting
      if (!isDisconnectingRef.current) {
        console.error('Error connecting wallet:', error);
        const errorMsg = getErrorMessage(error);
        setNetworkError(errorMsg);
      }
      setAccount(null);
      setContract(null);
      setIsContractValid(false);
    } finally {
      setLoading(false);
    }
  }, [CONTRACT_ADDRESS, validateContract, getErrorMessage]);

  const disconnectWallet = useCallback(() => {
    // Set flag to prevent auto-reconnection
    isDisconnectingRef.current = true;
    
    // Immediately reset all state synchronously
    processingRef.current = false;
    loadTasksRef.current = false;
    setAccount(null);
    setContract(null);
    setTasks([]);
    setFilteredTasks([]);
    setFilter('all');
    setNetworkError(null);
    setTransactionError(null);
    setIsContractValid(false);
    setTasksLoading(false);
    setLoading(false);
    setAddingTask(false);
    setTransactions([]);
    
    // Reset flag after a short delay to allow state to settle
    setTimeout(() => {
      isDisconnectingRef.current = false;
    }, 1000);
  }, []);

  const handleAccountsChanged = useCallback((accounts) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else if (accounts[0] !== account) {
      // Account changed, reconnect
      connectWallet();
    }
  }, [account, connectWallet, disconnectWallet]);

  const handleChainChanged = useCallback(() => {
    // Reload page when chain changes
    window.location.reload();
  }, []);

  const checkWalletConnection = useCallback(async () => {
    if (!window.ethereum) return;
    
    // Don't auto-reconnect if user just disconnected
    if (isDisconnectingRef.current) {
      return;
    }
    
    try {
      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      if (accounts.length > 0 && !account) {
        await connectWallet();
      }
    } catch (error) {
      // Silently fail - don't log errors during disconnect
      if (!isDisconnectingRef.current) {
        console.error('Error checking wallet connection:', error);
      }
    }
  }, [account, connectWallet]);

  const loadTasks = useCallback(async () => {
    if (!contract || !isContractValid) return;

    // Prevent multiple simultaneous calls
    if (loadTasksRef.current) {
      return;
    }

    try {
      loadTasksRef.current = true;
      setTasksLoading(true);
      setTransactionError(null);
      
      const userTasks = await retryTransaction(
        () => contract.getUserTasks(),
        'loadTasks'
      );
      
      // Validate response
      if (!userTasks || !Array.isArray(userTasks) || userTasks.length !== 4) {
        throw new Error('Invalid response from contract');
      }
      
      const [ids, contents, completedStatuses, timestamps] = userTasks;
      
      // Ensure all arrays have the same length
      const length = ids.length;
      if (contents.length !== length || completedStatuses.length !== length || timestamps.length !== length) {
        throw new Error('Invalid task data structure');
      }
      
      const tasksData = ids.map((id, index) => ({
        id: Number(id),
        content: String(contents[index] || ''),
        completed: Boolean(completedStatuses[index]),
        createdAt: Number(timestamps[index] || 0)
      })).filter(task => task.id > 0 && task.content); // Filter out invalid tasks

      setTasks(tasksData);
    } catch (error) {
      console.error('Error loading tasks:', error);
      const errorMsg = getErrorMessage(error);
      setTransactionError(errorMsg);
      // Don't clear tasks on error, keep existing ones
    } finally {
      setTasksLoading(false);
      loadTasksRef.current = false;
    }
  }, [contract, isContractValid, getErrorMessage, retryTransaction]);

  useEffect(() => {
    checkWalletConnection();
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [checkWalletConnection, handleAccountsChanged, handleChainChanged]);

  useEffect(() => {
    if (contract && account && isContractValid && !isDisconnectingRef.current) {
      loadTasks();
    }
  }, [contract, account, isContractValid, loadTasks]);

  const addTask = useCallback(async (content) => {
    if (!contract || !isContractValid) {
      setTransactionError('Please connect your wallet first');
      return;
    }

    if (processingRef.current || addingTask) {
      return; // Prevent multiple simultaneous transactions
    }

    // Validate input
    if (!content || typeof content !== 'string') {
      setTransactionError('Invalid task content');
      return;
    }

    const trimmedContent = content.trim();
    if (trimmedContent.length === 0) {
      setTransactionError('Task content cannot be empty');
      return;
    }

    if (trimmedContent.length > 200) {
      setTransactionError('Task content is too long (max 200 characters)');
      return;
    }

    let tx = null;
    try {
      processingRef.current = true;
      setAddingTask(true);
      setLoading(true);
      setTransactionError(null);
      addTransaction('Create Task', 'pending');
      
      // Add timeout for transaction submission
      const submitTimeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Transaction submission timeout')), 60000)
      );
      
      const submitPromise = contract.createTask(trimmedContent);
      tx = await Promise.race([submitPromise, submitTimeout]);
      
      addTransaction('Create Task', 'pending', tx.hash);
      
      // Add timeout for transaction confirmation
      const confirmTimeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Transaction confirmation timeout')), 120000)
      );
      
      const confirmPromise = tx.wait();
      await Promise.race([confirmPromise, confirmTimeout]);
      
      addTransaction('Create Task', 'success', tx.hash);
      
      // Reload tasks in background without blocking
      loadTasks().catch(err => {
        console.error('Error reloading tasks after add:', err);
      });
    } catch (error) {
      console.error('Error adding task:', error);
      const errorMsg = getErrorMessage(error);
      setTransactionError(errorMsg);
      addTransaction('Create Task', 'failed');
      
      // If transaction was submitted but confirmation failed, still reload tasks
      if (tx && tx.hash) {
        console.warn('Transaction submitted but confirmation failed, reloading tasks anyway');
        loadTasks().catch(err => {
          console.error('Error reloading tasks:', err);
        });
      }
    } finally {
      setLoading(false);
      setAddingTask(false);
      processingRef.current = false;
    }
  }, [contract, isContractValid, loadTasks, getErrorMessage, addTransaction, addingTask]);

  const toggleTask = useCallback(async (taskId) => {
    if (!contract || !isContractValid) {
      setTransactionError('Please connect your wallet first');
      return;
    }

    if (processingRef.current || addingTask) {
      return;
    }

    // Validate task ID
    if (!taskId || typeof taskId !== 'number' || taskId <= 0 || !Number.isInteger(taskId)) {
      setTransactionError('Invalid task ID');
      return;
    }

    // Check if task exists locally
    const taskExists = tasks.some(task => task.id === taskId);
    if (!taskExists) {
      setTransactionError('Task not found');
      return;
    }

    let tx = null;
    try {
      processingRef.current = true;
      setLoading(true);
      setTransactionError(null);
      addTransaction('Toggle Task', 'pending');
      
      // Add timeout for transaction submission
      const submitTimeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Transaction submission timeout')), 60000)
      );
      
      const submitPromise = contract.toggleTask(taskId);
      tx = await Promise.race([submitPromise, submitTimeout]);
      
      addTransaction('Toggle Task', 'pending', tx.hash);
      
      // Add timeout for transaction confirmation
      const confirmTimeout = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Transaction confirmation timeout')), 120000)
      );
      
      const confirmPromise = tx.wait();
      await Promise.race([confirmPromise, confirmTimeout]);
      
      addTransaction('Toggle Task', 'success', tx.hash);
      
      // Reload tasks in background without blocking
      loadTasks().catch(err => {
        console.error('Error reloading tasks after toggle:', err);
      });
    } catch (error) {
      console.error('Error toggling task:', error);
      const errorMsg = getErrorMessage(error);
      setTransactionError(errorMsg);
      addTransaction('Toggle Task', 'failed');
      
      // If transaction was submitted but confirmation failed, still reload tasks
      if (tx && tx.hash) {
        console.warn('Transaction submitted but confirmation failed, reloading tasks anyway');
        loadTasks().catch(err => {
          console.error('Error reloading tasks:', err);
        });
      }
    } finally {
      setLoading(false);
      processingRef.current = false;
    }
  }, [contract, isContractValid, tasks, loadTasks, getErrorMessage, addTransaction, addingTask]);


  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>To-Do List</h1>
          <p className="subtitle">Blockchain-based task manager</p>
        </header>

        <WalletConnection
          account={account}
          onConnect={connectWallet}
          onDisconnect={disconnectWallet}
          loading={loading}
        />

        {networkError && (
          <div className="error-message">
            {networkError}
          </div>
        )}

        {transactionError && (
          <div className="error-message">
            {transactionError}
            <button 
              className="dismiss-error" 
              onClick={() => setTransactionError(null)}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {!account && (
          <div className="welcome-message">
            <p>Connect your wallet to get started</p>
          </div>
        )}

        {account && contract && isContractValid && (
          <>
            <AddTask onAddTask={addTask} loading={addingTask || loading} />
            
            {tasks.length > 0 && (
              <TaskFilter filter={filter} onFilterChange={setFilter} />
            )}
            
            {tasksLoading ? (
              <LoadingSkeleton count={3} />
            ) : (
              <TaskList
                tasks={filteredTasks}
                onToggleTask={toggleTask}
                loading={loading || tasksLoading}
              />
            )}
            
            {transactions.length > 0 && (
              <TransactionHistory
                transactions={transactions}
                onClear={() => setTransactions([])}
              />
            )}
          </>
        )}

        {account && !isContractValid && !networkError && (
          <div className="info-message">
            <p>Contract validation failed. Please check the contract address.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
