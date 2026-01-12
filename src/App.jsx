import './App.css'
import Calendar from './components/Calendar'
import TaskForm from './components/TaskForm'
import TaskItem from './components/TaskItem'
import TaskContextProvider from './context/TaskcontextProvider'

function App() {

  return (
    <>
    <TaskContextProvider>
      {/* <Calendar /> */}
      <TaskForm />
      {/* <TaskItem /> */}
    </TaskContextProvider>
    </>
  )
}

export default App
