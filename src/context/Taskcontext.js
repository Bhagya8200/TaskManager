import { createContext, useContext } from "react";

const TaskContext = createContext(null);

export default TaskContext;

export function useTask() {
  return useContext(TaskContext);
}
