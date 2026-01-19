import React from "react";
import { useTask } from "../context/Taskcontext";
import { Trash2 } from "lucide-react";

function TodayTasks() {
  const { tasks, toggleTask, deleteTask } = useTask();

  const today = new Date();
  const thisYear = today.getFullYear();
  const thisMonth = today.getMonth();
  const thisDay = today.getDate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 py-4 sm:py-8 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-2xl border border-purple-200 mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-purple-700 mb-2">
            Today's Tasks
          </h1>
          <p className="text-sm sm:text-base text-purple-500">
            Here are your tasks for today.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="p-4 sm:p-5 bg-white rounded-xl shadow-lg border border-purple-200"
            >
              <div className="flex justify-between items-center gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 flex-shrink-0 accent-purple-600 cursor-pointer"
                  />

                  <span
                    className={`text-base sm:text-lg break-words ${
                      task.completed
                        ? "line-through text-purple-400"
                        : "text-purple-700 font-medium"
                    }`}
                  >
                    {task.title}
                  </span>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 shadow-md flex-shrink-0"
                  aria-label="Delete task"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TodayTasks;