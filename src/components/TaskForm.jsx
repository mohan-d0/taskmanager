import { useState } from 'react';

export default function TaskForm({ addTask }) {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('General');

  const handleSubmit = (event) => {
    event.preventDefault();
    const text = task.trim();
    if (!text) return;

    addTask({
      text,
      priority,
      category,
      completed: false,
    });

    setTask('');
    setPriority('Medium');
    setCategory('General');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          id="inp"
          type="text"
          placeholder="Enter your task"
          value={task}
          onChange={(event) => setTask(event.target.value)}
          aria-label="Task name"
          required
        />
        <span>
          <button type="submit">Add Task</button>
        </span>
      </div>

      <div id="btns">
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          aria-label="Priority"
        >
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label="Category"
        >
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
        </select>
      </div>
    </form>
  );
}