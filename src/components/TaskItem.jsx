import { Trash2 } from "lucide-react";
import { useTask } from "../context/Taskcontext";

function TaskItem({ date }) {
  const { tasks, toggleTask, deleteTask } = useTask();

  const dayTasks = tasks.filter((task) => task.date === date);

  return (
    <ul className="space-y-2">
      {dayTasks.map((task) => (
        <li key={task.id} className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
              className="w-4 h-4 flex-shrink-0 accent-purple-600 cursor-pointer"
            />
            <span
              onClick={() => toggleTask(task.id)}
              className={`cursor-pointer break-words ${
                task.completed
                  ? "line-through text-purple-400"
                  : "text-purple-700"
              }`}
            >
              {task.title}
            </span>
          </div>
          <button
            onClick={() => deleteTask(task.id)}
            className="p-1 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors duration-200 flex-shrink-0"
            aria-label="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TaskItem;