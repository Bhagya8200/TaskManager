import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function Calendar() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  const today = new Date();
  const thisYear = today.getFullYear();
  const thisMonth = today.getMonth();
  const thisDate = today.getDate();

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 opacity-60">
      <div className="bg-white p-6 rounded-2xl w-[420px] shadow-2xl border border-purple-200">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={goToPrevMonth} className="text-purple-600 hover:bg-purple-50 p-2 rounded-lg transition-colors">
            <ChevronLeft size={24} />
          </button>

          <div className="flex gap-2">
            {/* Month Dropdown */}
            <select
              value={currentMonth}
              onChange={(e) => setCurrentMonth(Number(e.target.value))}
              className="bg-purple-50 text-purple-700 rounded-lg px-3 py-1 border border-purple-200 focus:outline-none focus:border-purple-400 cursor-pointer font-medium"
            >
              {monthNames.map((name, index) => (
                <option key={name} value={index}>
                  {name}
                </option>
              ))}
            </select>

            {/* Year Dropdown */}
            <select
              value={currentYear}
              onChange={(e) => setCurrentYear(Number(e.target.value))}
              className="bg-purple-50 text-purple-700 rounded-lg px-3 py-1 border border-purple-200 focus:outline-none focus:border-purple-400 cursor-pointer font-medium"
            >
              {Array.from({ length: 21 }, (_, i) => currentYear - 10 + i).map(
                (year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                )
              )}
            </select>
          </div>

          <button onClick={goToNextMonth} className="text-purple-600 hover:bg-purple-50 p-2 rounded-lg transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 text-purple-600 font-bold mb-2">
          {days.map((day) => (
            <div key={day} className="text-center text-sm">
              {day}
            </div>
          ))}
        </div>

        {/* Dates */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const isToday = currentYear === thisYear && currentMonth === thisMonth && i + 1 === thisDate;
            
            return (
              <div
                key={i + 1}
                className={`text-center p-3 rounded-lg cursor-pointer transition-colors
                  ${
                    isToday
                      ? "bg-purple-600 text-white font-bold shadow-lg"
                      : "text-purple-700 hover:bg-purple-100"
                  }
                `}
              >
                {i + 1}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Calendar;