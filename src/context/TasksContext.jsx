import { createContext, useContext, useReducer } from "react";
import { Card, Spinner } from "../ui";
import { useFetch } from "../hooks/useFetch";
import { tasksReducer } from "../state/tasksReducer";

const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

export function TasksProvider({ children }) {
  const { data, status, error } = useFetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=10"
  );

  if (status === "loading") {
    return <Spinner />;
  }
  if (status === "error") {
    return <Card>{error}</Card>;
  }

  const initialTasks = data.map((todo) => ({
    id: todo.id,
    title: todo.title,
    done: todo.completed,
    userId: todo.userId,
  }));

  return <TasksStore initialTasks={initialTasks}>{children}</TasksStore>;
}

function TasksStore({ initialTasks, children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  return (
    <TasksContext value={tasks}>
      <TasksDispatchContext value={dispatch}>{children}</TasksDispatchContext>
    </TasksContext>
  );
}

export function useTasks() {
  return useContext(TasksContext);
}

export function useTasksDispatch() {
  return useContext(TasksDispatchContext);
}
