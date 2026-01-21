// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract TodoList {
    // Task structure
    struct Task {
        uint256 id;
        string content;
        bool completed;
        address owner;
        uint256 createdAt;
    }

    // Mapping to store tasks by ID
    mapping(uint256 => Task) public tasks;
    
    // Counter for task IDs
    uint256 public taskCount = 0;
    
    // Mapping to store user's task IDs
    mapping(address => uint256[]) public userTasks;
    
    // Events
    event TaskCreated(uint256 indexed id, address indexed owner, string content, uint256 timestamp);
    event TaskCompleted(uint256 indexed id, address indexed owner, bool completed);
    
    /**
     * @dev Create a new task
     * @param _content The content/description of the task
     */
    function createTask(string memory _content) public {
        require(bytes(_content).length > 0, "Task content cannot be empty");
        
        taskCount++;
        tasks[taskCount] = Task({
            id: taskCount,
            content: _content,
            completed: false,
            owner: msg.sender,
            createdAt: block.timestamp
        });
        
        userTasks[msg.sender].push(taskCount);
        
        emit TaskCreated(taskCount, msg.sender, _content, block.timestamp);
    }
    
    /**
     * @dev Toggle task completion status
     * @param _id The ID of the task to toggle
     */
    function toggleTask(uint256 _id) public {
        require(_id > 0 && _id <= taskCount, "Task does not exist");
        require(tasks[_id].owner == msg.sender, "Only task owner can toggle");
        
        tasks[_id].completed = !tasks[_id].completed;
        
        emit TaskCompleted(_id, msg.sender, tasks[_id].completed);
    }
    
    /**
     * @dev Get a specific task by ID
     * @param _id The ID of the task
     * @return id The task ID
     * @return content The task content/description
     * @return completed Whether the task is completed
     * @return owner The address of the task owner
     * @return createdAt The timestamp when the task was created
     */
    function getTask(uint256 _id) public view returns (
        uint256 id,
        string memory content,
        bool completed,
        address owner,
        uint256 createdAt
    ) {
        require(_id > 0 && _id <= taskCount, "Task does not exist");
        Task memory task = tasks[_id];
        return (task.id, task.content, task.completed, task.owner, task.createdAt);
    }
    
    /**
     * @dev Get all task IDs for the caller
     * @return Array of task IDs
     */
    function getUserTaskIds() public view returns (uint256[] memory) {
        return userTasks[msg.sender];
    }
    
    /**
     * @dev Get total number of tasks
     * @return Total task count
     */
    function getTaskCount() public view returns (uint256) {
        return taskCount;
    }
    
    /**
     * @dev Get all tasks for the caller
     * @return ids Array of task IDs
     * @return contents Array of task contents/descriptions
     * @return completedStatuses Array of completion statuses
     * @return timestamps Array of creation timestamps
     */
    function getUserTasks() public view returns (
        uint256[] memory ids,
        string[] memory contents,
        bool[] memory completedStatuses,
        uint256[] memory timestamps
    ) {
        uint256[] memory taskIds = userTasks[msg.sender];
        uint256 length = taskIds.length;
        
        ids = new uint256[](length);
        contents = new string[](length);
        completedStatuses = new bool[](length);
        timestamps = new uint256[](length);
        
        for (uint256 i = 0; i < length; i++) {
            Task memory task = tasks[taskIds[i]];
            ids[i] = task.id;
            contents[i] = task.content;
            completedStatuses[i] = task.completed;
            timestamps[i] = task.createdAt;
        }
        
        return (ids, contents, completedStatuses, timestamps);
    }
}
