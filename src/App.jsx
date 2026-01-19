import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Calendar from './components/Calendar'
import Navbar from './components/Navbar'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import TaskContextProvider from './context/TaskcontextProvider'
import TodayTasks from './components/TodayTasks'

function App() {

  return (
    <>
    <TaskContextProvider>
      <Navbar />
        <Routes>
          <Route path="/" element={<TodayTasks />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/tasks" element={<TaskForm />} />
        </Routes>
      {/* <Calendar /> */}
      {/* <TaskForm /> */}
      {/* <TaskItem /> */}
    </TaskContextProvider>
    </>
  )
}

export default App
