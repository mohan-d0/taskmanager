import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import ProgressTracker from './components/ProgressTracker.jsx';
import './style.css';

function loadTasks() {
  const saved = localStorage.getItem('tasks');
  if (!saved) return [];

  try {
    const tasks = JSON.parse(saved);
    if (Array.isArray(tasks)) return tasks;

    console.error('Saved tasks in localStorage are not an array.');
  } catch (error) {
    console.error('Failed to parse saved tasks from localStorage.', error);
  }

  return [];
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const updateTask = (updatedTask, index) => {
    setTasks((prev) => prev.map((item, i) => (i === index ? updatedTask : item)));
  };

  const deleteTask = (index) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  const clearTasks = () => {
    setTasks([]);
  };

  return (
    <div className="app">
      <header className="header-container">
        <h1 className="title">TaskBuddy</h1>
        <p className="tagline">Your friendly task manager</p>
      </header>

      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
      <ProgressTracker tasks={tasks} />

      {tasks.length > 0 && (
        <button type="button" className="clear-btn" onClick={clearTasks}>
          Clear All Tasks
        </button>
      )}
    </div>
  );
}