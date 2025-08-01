import React, { useState } from 'react';
import { useTask } from '../context/TaskContext';
import CreateTask from '../components/CreateTask';
import { PlusIcon, FilterIcon, SearchIcon } from 'lucide-react';
import { TaskStatus, TaskPriority } from '../types';

const Tasks: React.FC = () => {
  const { tasks, updateTask, deleteTask, getTasksByStatus } = useTask();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<TaskStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.URGENT: return 'bg-red-100 text-red-800 border-red-200';
      case TaskPriority.HIGH: return 'bg-orange-100 text-orange-800 border-orange-200';
      case TaskPriority.MEDIUM: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case TaskPriority.LOW: return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO: return 'bg-slate-100 text-slate-800';
      case TaskStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-800';
      case TaskStatus.REVIEW: return 'bg-purple-100 text-purple-800';
      case TaskStatus.DONE: return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    updateTask(taskId, { status: newStatus });
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  if (showCreateForm) {
    return (
      <div className="layout-container">
        <div className="main-content">
          <CreateTask 
            onClose={() => setShowCreateForm(false)}
            onTaskCreated={() => setShowCreateForm(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="layout-container">
      <div className="main-content">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
            <p className="text-gray-600">Manage your tasks with AI-powered suggestions</p>
          </div>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary flex items-center"
          >
            <PlusIcon className="w-4 h-4 mr-2" />
            Create Task
          </button>
        </div>

        {/* Filters and Search */}
        <div className="glass-card mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input pl-10"
              />
            </div>
            
            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <FilterIcon className="w-4 h-4 text-gray-500" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as TaskStatus | 'all')}
                className="form-input"
              >
                <option value="all">All Status</option>
                <option value={TaskStatus.TODO}>To Do</option>
                <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                <option value={TaskStatus.REVIEW}>Review</option>
                <option value={TaskStatus.DONE}>Done</option>
              </select>
            </div>
          </div>
        </div>

        {/* Task Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="glass-card text-center">
            <div className="text-2xl font-bold text-blue-600">{getTasksByStatus(TaskStatus.TODO).length}</div>
            <div className="text-sm text-gray-600">To Do</div>
          </div>
          <div className="glass-card text-center">
            <div className="text-2xl font-bold text-yellow-600">{getTasksByStatus(TaskStatus.IN_PROGRESS).length}</div>
            <div className="text-sm text-gray-600">In Progress</div>
          </div>
          <div className="glass-card text-center">
            <div className="text-2xl font-bold text-purple-600">{getTasksByStatus(TaskStatus.REVIEW).length}</div>
            <div className="text-sm text-gray-600">Review</div>
          </div>
          <div className="glass-card text-center">
            <div className="text-2xl font-bold text-green-600">{getTasksByStatus(TaskStatus.DONE).length}</div>
            <div className="text-sm text-gray-600">Done</div>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="glass-card text-center py-12">
              <div className="text-gray-500 mb-4">
                {searchTerm || filterStatus !== 'all' ? 'No tasks match your filters' : 'No tasks yet'}
              </div>
              <button
                onClick={() => setShowCreateForm(true)}
                className="btn btn-primary"
              >
                Create Your First Task
              </button>
            </div>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className="glass-card hover:shadow-lg transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                      <div className="flex gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                          {task.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-3">{task.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span>Category: {task.category}</span>
                      {task.dueDate && (
                        <span>Due: {formatDate(task.dueDate)}</span>
                      )}
                      <span>Created: {formatDate(task.createdAt)}</span>
                    </div>
                    
                    {task.tags && task.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {task.tags.map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {task.aiSuggestions && (
                      <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="text-xs font-semibold text-blue-900 mb-1">🤖 AI Insights</div>
                        <div className="text-xs text-blue-800">{task.aiSuggestions.reasoning}</div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col gap-2 min-w-[120px]">
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value as TaskStatus)}
                      className="form-input text-sm"
                    >
                      <option value={TaskStatus.TODO}>To Do</option>
                      <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
                      <option value={TaskStatus.REVIEW}>Review</option>
                      <option value={TaskStatus.DONE}>Done</option>
                    </select>
                    
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="btn btn-secondary text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
