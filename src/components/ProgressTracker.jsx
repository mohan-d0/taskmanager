export default function ProgressTracker({ tasks }) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const percentage =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="progress-tracker">
      <p>
        {completedTasks} of {totalTasks} tasks completed ({percentage}%)
      </p>
      <div
        className="progress-bar"
        role="progressbar"
        aria-label="Task completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
      >
        <div className="progress" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}