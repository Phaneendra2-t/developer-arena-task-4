class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.taskIdCounter = this.getNextTaskId();
        
        this.initializeElements();
        this.bindEvents();
        this.render();
    }

    initializeElements() {
        this.taskInput = document.getElementById('taskInput');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.taskList = document.getElementById('taskList');
        this.taskCount = document.getElementById('taskCount');
        this.emptyState = document.getElementById('emptyState');
        this.clearCompletedBtn = document.getElementById('clearCompletedBtn');
        this.filterButtons = document.querySelectorAll('.filter-btn');
    }

    bindEvents() {
        // Add task events
        this.addTaskBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });

        // Filter events
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Clear completed tasks
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompletedTasks());

        // Auto-save on page unload
        window.addEventListener('beforeunload', () => this.saveTasks());
    }

    addTask() {
        const taskText = this.taskInput.value.trim();
        
        if (taskText === '') {
            this.showInputError();
            return;
        }

        const newTask = {
            id: this.taskIdCounter++,
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(newTask);
        this.taskInput.value = '';
        this.saveTasks();
        this.render();
        this.showTaskAddedAnimation();
    }

    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.render();
        }
    }

    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(t => t.id === taskId);
        if (taskIndex > -1) {
            // Add delete animation
            const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskElement) {
                taskElement.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    this.tasks.splice(taskIndex, 1);
                    this.saveTasks();
                    this.render();
                }, 300);
            }
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        this.filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            }
        });

        this.render();
    }

    clearCompletedTasks() {
        const completedTasks = this.tasks.filter(task => task.completed);
        
        if (completedTasks.length === 0) {
            return;
        }

        if (confirm(`Are you sure you want to delete ${completedTasks.length} completed task(s)?`)) {
            this.tasks = this.tasks.filter(task => !task.completed);
            this.saveTasks();
            this.render();
        }
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            case 'completed':
                return this.tasks.filter(task => task.completed);
            default:
                return this.tasks;
        }
    }

    render() {
        const filteredTasks = this.getFilteredTasks();
        
        // Update task count
        this.updateTaskCount();
        
        // Update clear button state
        this.updateClearButton();

        // Show/hide empty state
        if (filteredTasks.length === 0) {
            this.taskList.classList.add('hidden');
            this.emptyState.classList.remove('hidden');
            this.updateEmptyStateMessage();
        } else {
            this.taskList.classList.remove('hidden');
            this.emptyState.classList.add('hidden');
        }

        // Render tasks
        this.taskList.innerHTML = '';
        filteredTasks.forEach(task => {
            const taskElement = this.createTaskElement(task);
            this.taskList.appendChild(taskElement);
        });
    }

    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''} new-task`;
        li.setAttribute('data-task-id', task.id);
        
        // Remove new-task class after animation
        setTimeout(() => {
            li.classList.remove('new-task');
        }, 600);

        li.innerHTML = `
            <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="taskManager.toggleTask(${task.id})">
                ${task.completed ? '<i class="fas fa-check"></i>' : ''}
            </div>
            <div class="task-text ${task.completed ? 'completed' : ''}">${this.escapeHtml(task.text)}</div>
            <div class="task-actions">
                <button class="delete-btn" onclick="taskManager.deleteTask(${task.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        return li;
    }

    updateTaskCount() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.completed).length;
        const pendingTasks = totalTasks - completedTasks;

        let countText = '';
        switch (this.currentFilter) {
            case 'pending':
                countText = `${pendingTasks} pending task${pendingTasks !== 1 ? 's' : ''}`;
                break;
            case 'completed':
                countText = `${completedTasks} completed task${completedTasks !== 1 ? 's' : ''}`;
                break;
            default:
                countText = `${totalTasks} total task${totalTasks !== 1 ? 's' : ''}`;
                if (totalTasks > 0) {
                    countText += ` (${completedTasks} completed)`;
                }
        }

        this.taskCount.textContent = countText;
    }

    updateClearButton() {
        const completedTasks = this.tasks.filter(task => task.completed).length;
        this.clearCompletedBtn.disabled = completedTasks === 0;
        this.clearCompletedBtn.textContent = `Clear Completed (${completedTasks})`;
    }

    updateEmptyStateMessage() {
        const emptyStateContent = this.emptyState.querySelector('h3');
        const emptyStateDesc = this.emptyState.querySelector('p');

        switch (this.currentFilter) {
            case 'pending':
                emptyStateContent.textContent = 'No pending tasks';
                emptyStateDesc.textContent = 'Great job! All tasks are completed.';
                break;
            case 'completed':
                emptyStateContent.textContent = 'No completed tasks';
                emptyStateDesc.textContent = 'Complete some tasks to see them here.';
                break;
            default:
                emptyStateContent.textContent = 'No tasks yet';
                emptyStateDesc.textContent = 'Add your first task to get started!';
        }
    }

    showInputError() {
        this.taskInput.style.borderColor = '#ff4757';
        this.taskInput.placeholder = 'Please enter a task...';
        
        setTimeout(() => {
            this.taskInput.style.borderColor = '';
            this.taskInput.placeholder = 'Add a new task...';
        }, 2000);
    }

    showTaskAddedAnimation() {
        this.addTaskBtn.classList.add('success');
        setTimeout(() => {
            this.addTaskBtn.classList.remove('success');
        }, 600);
    }

    // Local Storage Methods
    saveTasks() {
        try {
            localStorage.setItem('taskManagerTasks', JSON.stringify(this.tasks));
            localStorage.setItem('taskManagerCounter', this.taskIdCounter.toString());
        } catch (error) {
            console.error('Failed to save tasks to localStorage:', error);
        }
    }

    loadTasks() {
        try {
            const savedTasks = localStorage.getItem('taskManagerTasks');
            return savedTasks ? JSON.parse(savedTasks) : [];
        } catch (error) {
            console.error('Failed to load tasks from localStorage:', error);
            return [];
        }
    }

    getNextTaskId() {
        try {
            const savedCounter = localStorage.getItem('taskManagerCounter');
            return savedCounter ? parseInt(savedCounter) : 1;
        } catch (error) {
            console.error('Failed to load task counter from localStorage:', error);
            return 1;
        }
    }

    // Utility Methods
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Export/Import functionality (bonus feature)
    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `tasks-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    importTasks(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedTasks = JSON.parse(e.target.result);
                if (Array.isArray(importedTasks)) {
                    this.tasks = importedTasks;
                    this.taskIdCounter = Math.max(...this.tasks.map(t => t.id), 0) + 1;
                    this.saveTasks();
                    this.render();
                    alert('Tasks imported successfully!');
                }
            } catch (error) {
                alert('Failed to import tasks. Please check the file format.');
            }
        };
        reader.readAsText(file);
    }
}

// Add CSS for delete animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-100%);
        }
    }
`;
document.head.appendChild(style);

// Initialize the Task Manager when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to add task
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        document.getElementById('taskInput').focus();
    }
    
    // Escape to clear input
    if (e.key === 'Escape') {
        document.getElementById('taskInput').value = '';
        document.getElementById('taskInput').blur();
    }
});
