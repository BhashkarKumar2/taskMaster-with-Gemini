import React from 'react';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { TaskStatus, TaskPriority } from '../types';
import { 
  CheckSquareIcon, 
  ClockIcon, 
  AlertTriangleIcon,
  TrendingUpIcon 
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { tasks } = useTask();
  const { user } = useAuth();

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === TaskStatus.DONE).length,
    inProgress: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
    urgent: tasks.filter(t => t.priority === TaskPriority.URGENT).length,
  };

  const recentTasks = tasks
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-gray-600 text-lg">Here's what's happening with your tasks today.</p>
      </div>

      {/* Stats Grid */}
      <div className="dashboard-grid">
        <div className="glass-card">
          <div className="flex items-center">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <CheckSquareIcon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Tasks</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex items-center">
            <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg">
              <TrendingUpIcon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-gray-900">{stats.completed}</p>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex items-center">
            <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl shadow-lg">
              <ClockIcon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Progress</p>
              <p className="text-3xl font-bold text-gray-900">{stats.inProgress}</p>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <div className="flex items-center">
            <div className="p-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-lg">
              <AlertTriangleIcon className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Urgent</p>
              <p className="text-3xl font-bold text-gray-900">{stats.urgent}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="glass-card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Tasks</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentTasks.map((task, index) => (
            <div key={task.id} className="px-6 py-4 animate-fade-in" style={{animationDelay: `${index * 100}ms`}}>
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-900 truncate">
                    {task.title}
                  </h3>
                  <p className="text-sm text-gray-600 truncate mt-1">
                    {task.description}
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-xs text-gray-500">Category:</span>
                    <span className="text-xs text-gray-700 font-medium">{task.category}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3 ml-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    task.priority === TaskPriority.URGENT ? 'bg-red-100 text-red-800' :
                    task.priority === TaskPriority.HIGH ? 'bg-orange-100 text-orange-800' :
                    task.priority === TaskPriority.MEDIUM ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {task.priority}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    task.status === TaskStatus.DONE ? 'bg-green-100 text-green-800' :
                    task.status === TaskStatus.IN_PROGRESS ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {recentTasks.length === 0 && (
            <div className="px-6 py-8 text-center">
              <p className="text-gray-600">No tasks yet. Create your first task to get started!</p>
              <button className="mt-4 btn btn-primary">
                Create Task
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
