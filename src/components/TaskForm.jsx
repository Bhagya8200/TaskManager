import { useState } from "react";
import TaskItem from "./TaskItem";
import { useTask } from "../context/Taskcontext";

function TaskForm() {
  const today = new Date();
  const thisYear = today.getFullYear();
  const thisMonth = today.getMonth();
  const thisDate = today.getDate();

  const dateKey = new Date(thisYear, thisMonth, thisDate)
    .toISOString()
    .split("T")[0];

  const getNext7Days = () => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i);

      return {
        label: d.toDateString(), // UI
        key: d.toISOString().split("T")[0], // logic
      };
    });
  };

  const days = getNext7Days();

  const [taskText, setTaskText] = useState("");
  const { addTask } = useTask();
  const [selectedDate, setSelectedDate] = useState(days[0].key);

  const cardColors = [
    "bg-purple-100 border-purple-300",
    "bg-pink-100 border-pink-300",
    "bg-blue-100 border-blue-300",
  ];

  const handleAddTask = () => {
    addTask(taskText, selectedDate);
    setTaskText("");
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Input Section */}
          <div className="bg-white p-6 rounded-2xl shadow-2xl border border-purple-200 mb-8">
            <h1 className="text-3xl font-bold text-purple-700 mb-6 text-center">
              Task Manager
            </h1>
            <div className="flex flex-wrap gap-3 justify-center items-center">
              <input
                type="text"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                placeholder="Enter a task"
                className="bg-purple-50 p-3 border border-purple-200 rounded-lg outline-none focus:border-purple-400 flex-1 min-w-[200px] text-purple-700 placeholder-purple-400"
              />
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-purple-50 p-3 border border-purple-200 rounded-lg outline-none focus:border-purple-400 cursor-pointer text-purple-700 font-medium"
              >
                {days.map((day) => (
                  <option key={day.key} value={day.key}>
                    {day.label}
                  </option>
                ))}
              </select>

              <button
                onClick={handleAddTask}
                className="bg-purple-600 hover:bg-purple-700 text-white duration-200 px-6 py-3 rounded-lg font-semibold shadow-lg"
              >
                Add Task
              </button>
            </div>
          </div>

          {/* Task Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {days.map((day, index) => (
              <div
                key={day.key}
                className={`${
                  cardColors[index % 3]
                } border-2 rounded-2xl p-4 shadow-lg`}
              >
                <h3 className="text-purple-700 font-bold text-lg mb-3">
                  {day.label}
                </h3>
                <TaskItem date={day.key} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default TaskForm;