function TaskItem({ task, index, toggleTask, deleteTask }) {
  return (
    <div className="task">
      <span
        onClick={() => toggleTask(index)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {task.text}
      </span>

      <button onClick={() => deleteTask(index)}>❌</button>
    </div>
  );
}

export default TaskItem;