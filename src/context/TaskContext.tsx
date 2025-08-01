import React, { createContext, useContext, useReducer } from 'react';
import type { Task, Project, TaskContextType, TaskStatus, TaskPriority } from '../types';

const TaskContext = createContext<TaskContextType | undefined>(undefined);

interface TaskState {
  tasks: Task[];
  projects: Project[];
}

type TaskAction = 
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: { id: string; updates: Partial<Task> } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_TASKS'; payload: Task[] };

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.updates, updatedAt: new Date() }
            : task
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
      };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    default:
      return state;
  }
};

// Mock data for development
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design landing page',
    description: 'Create a modern landing page design for the application',
    status: 'in_progress',
    priority: 'high',
    category: 'Design',
    dueDate: new Date('2025-08-05'),
    createdBy: '1',
    createdAt: new Date('2025-08-01'),
    updatedAt: new Date('2025-08-01'),
    tags: ['ui', 'design', 'frontend'],
  },
  {
    id: '2',
    title: 'Implement authentication',
    description: 'Add user login and registration functionality',
    status: 'todo',
    priority: 'medium',
    category: 'Backend',
    dueDate: new Date('2025-08-03'),
    createdBy: '1',
    createdAt: new Date('2025-08-01'),
    updatedAt: new Date('2025-08-01'),
    tags: ['auth', 'backend', 'security'],
  },
];

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: mockTasks,
    projects: [],
  });

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    dispatch({ type: 'UPDATE_TASK', payload: { id, updates } });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const getTasksByStatus = (status: TaskStatus) => {
    return state.tasks.filter(task => task.status === status);
  };

  const getTasksByPriority = (priority: TaskPriority) => {
    return state.tasks.filter(task => task.priority === priority);
  };

  // Gemini Pro API integration
  const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';
  const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY_HERE'; // Replace with your actual API key

  async function aiSuggestTask(title: string, description: string) {
    try {
      const prompt = `Based on this task, suggest the priority (urgent, high, medium, low) and category:
      Title: ${title}
      Description: ${description}
      
      Return ONLY a valid JSON object without any markdown formatting or code blocks. Use this exact format:
      {"suggestedPriority": "priority", "suggestedCategory": "category", "reasoning": "explanation"}`;

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        }),
      });
      
      if (!response.ok) throw new Error('Gemini API error');
      const data = await response.json();
      
      // Parse the response from Gemini
      let responseText = data.candidates[0].content.parts[0].text;
      
      // Clean the response text - remove markdown code blocks if present
      responseText = responseText.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
      
      const suggestions = JSON.parse(responseText);
      
      return {
        suggestedPriority: suggestions.suggestedPriority,
        suggestedCategory: suggestions.suggestedCategory,
        reasoning: suggestions.reasoning,
      };
    } catch (err) {
      console.error('Gemini API error:', err);
      if (err instanceof SyntaxError) {
        console.error('Failed to parse JSON response. Raw response:', err.message);
      }
      return null;
    }
  }

  const value: TaskContextType = {
    tasks: state.tasks,
    projects: state.projects,
    addTask,
    updateTask,
    deleteTask,
    getTasksByStatus,
    getTasksByPriority,
    aiSuggestTask, // <-- Add to context
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};
