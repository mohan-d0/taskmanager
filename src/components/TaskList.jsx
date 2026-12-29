export default function TaskList({ tasks, updateTask, deleteTask }) {
  const toggleComplete = (index) => {
    const updatedTask = {
      ...tasks[index],
      completed: !tasks[index].completed,
    };
    updateTask(updatedTask, index);
  };

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li key={index} className={task.completed ? 'completed' : ''}>
          <div>
            <span>{task.text}</span>
            <small>
              {' '}
              ({task.priority}, {task.category})
            </small>
          </div>
          <div className="task-actions">
            <button
              type="button"
              onClick={() => toggleComplete(index)}
              aria-label={`${task.completed ? 'Undo completion' : 'Complete'}: ${task.text}`}
            >
              {task.completed ? 'Undo' : 'Complete'}
            </button>
            <button
              type="button"
              onClick={() => deleteTask(index)}
              aria-label={`Delete: ${task.text}`}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}