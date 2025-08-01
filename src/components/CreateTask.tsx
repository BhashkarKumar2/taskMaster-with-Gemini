import React, { useState } from 'react';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { TaskStatus, TaskPriority } from '../types';
import { PlusIcon, SparklesIcon, CalendarIcon } from 'lucide-react';

interface CreateTaskProps {
  onClose?: () => void;
  onTaskCreated?: () => void;
}

const CreateTask: React.FC<CreateTaskProps> = ({ onClose, onTaskCreated }) => {
  const { addTask, aiSuggestTask } = useTask();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: TaskStatus.TODO as TaskStatus,
    priority: TaskPriority.MEDIUM as TaskPriority,
    category: '',
    dueDate: '',
    tags: '',
  });
  
  const [aiSuggestions, setAiSuggestions] = useState<{
    suggestedPriority: string;
    suggestedCategory: string;
    reasoning: string;
  } | null>(null);
  
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [showAISuggestions, setShowAISuggestions] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGetAISuggestions = async () => {
    if (!formData.title || !formData.description) {
      alert('Please enter a title and description first');
      return;
    }

    setIsLoadingAI(true);
    try {
      const suggestions = await aiSuggestTask(formData.title, formData.description);
      if (suggestions) {
        setAiSuggestions(suggestions);
        setShowAISuggestions(true);
        // Auto-apply suggestions
        setFormData(prev => ({
          ...prev,
          priority: suggestions.suggestedPriority as TaskPriority,
          category: suggestions.suggestedCategory,
        }));
      }
    } catch (error) {
      console.error('Error getting AI suggestions:', error);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    const taskData = {
      title: formData.title,
      description: formData.description,
      status: formData.status,
      priority: formData.priority,
      category: formData.category || 'General',
      createdBy: user?.id || '1',
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
      aiSuggestions: aiSuggestions ? {
        suggestedPriority: aiSuggestions.suggestedPriority as TaskPriority,
        suggestedCategory: aiSuggestions.suggestedCategory,
        reasoning: aiSuggestions.reasoning,
      } : undefined,
    };

    addTask(taskData);
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      status: TaskStatus.TODO as TaskStatus,
      priority: TaskPriority.MEDIUM as TaskPriority,
      category: '',
      dueDate: '',
      tags: '',
    });
    setAiSuggestions(null);
    setShowAISuggestions(false);

    if (onTaskCreated) onTaskCreated();
    if (onClose) onClose();
  };

  return (
    <div className="glass-card max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <PlusIcon className="w-6 h-6 mr-2" />
          Create New Task
        </h2>
        {onClose && (
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div className="form-group">
          <label htmlFor="title" className="form-label">Task Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            required
            value={formData.title}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter task title"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="description" className="form-label">Description *</label>
          <textarea
            id="description"
            name="description"
            required
            value={formData.description}
            onChange={handleChange}
            className="form-input"
            rows={3}
            placeholder="Describe the task in detail"
          />
        </div>

        {/* AI Suggestions Button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleGetAISuggestions}
            disabled={isLoadingAI || !formData.title || !formData.description}
            className="btn btn-secondary flex items-center"
          >
            <SparklesIcon className="w-4 h-4 mr-2" />
            {isLoadingAI ? 'Getting AI Suggestions...' : 'Get AI Suggestions'}
          </button>
        </div>

        {/* AI Suggestions Display */}
        {showAISuggestions && aiSuggestions && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">🤖 AI Suggestions</h3>
            <div className="text-sm space-y-1">
              <p><strong>Suggested Priority:</strong> {aiSuggestions.suggestedPriority}</p>
              <p><strong>Suggested Category:</strong> {aiSuggestions.suggestedCategory}</p>
              <p><strong>Reasoning:</strong> {aiSuggestions.reasoning}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Priority */}
          <div className="form-group">
            <label htmlFor="priority" className="form-label">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="form-input"
            >
              <option value={TaskPriority.LOW}>Low</option>
              <option value={TaskPriority.MEDIUM}>Medium</option>
              <option value={TaskPriority.HIGH}>High</option>
              <option value={TaskPriority.URGENT}>Urgent</option>
            </select>
          </div>

          {/* Status */}
          <div className="form-group">
            <label htmlFor="status" className="form-label">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-input"
            >
              <option value={TaskStatus.TODO}>To Do</option>
              <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
              <option value={TaskStatus.REVIEW}>Review</option>
              <option value={TaskStatus.DONE}>Done</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Category */}
          <div className="form-group">
            <label htmlFor="category" className="form-label">Category</label>
            <input
              id="category"
              name="category"
              type="text"
              value={formData.category}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., Frontend, Backend, Design"
            />
          </div>

          {/* Due Date */}
          <div className="form-group">
            <label htmlFor="dueDate" className="form-label">Due Date</label>
            <div className="relative">
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
                className="form-input pr-10"
              />
              <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="form-group">
          <label htmlFor="tags" className="form-label">Tags</label>
          <input
            id="tags"
            name="tags"
            type="text"
            value={formData.tags}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter tags separated by commas (e.g., urgent, frontend, bug)"
          />
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="btn btn-primary flex-1"
          >
            Create Task
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
