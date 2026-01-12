import { useTask } from "../context/Taskcontext";

function TaskItem({ date }) {
  const { tasks, toggleTask, deleteTask } = useTask();

  const dayTasks = tasks.filter((task) => task.date === date);

  return (
    <ul className="space-y-2">
      {dayTasks.map((task) => (
        <li key={task.id} className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            className="w-4 h-4 accent-purple-600 cursor-pointer"
          />
          <span
            onClick={() => toggleTask(task.id)}
            className={`cursor-pointer ${
              task.completed
                ? "line-through text-purple-400"
                : "text-purple-700"
            }`}
          >
            {task.title}
          </span>
          <button
            onClick={() => deleteTask(task.id)}
            className="ml-auto text-red-500 hover:text-red-700"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskItem;