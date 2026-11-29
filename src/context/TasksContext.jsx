import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";
import { Card, Spinner } from "../ui";
import { tasksReducer } from "../state/tasksReducer";

const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

export function TasksProvider({ children }) {
  const [initialTasks, setInitialTasks] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function loadTasks() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=10"
        );
        if (!response.ok) {
          throw new Error("কাজের তালিকা আনা যায়নি");
        }
        const todos = await response.json();
        if (!ignore) {
          setInitialTasks(
            todos.map((todo) => ({
              id: todo.id,
              title: todo.title,
              done: todo.completed,
            }))
          );
          setStatus("success");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setStatus("error");
        }
      }
    }

    loadTasks();

    return () => {
      ignore = true;
    };
  }, []);

  if (status === "loading") {
    return <Spinner />;
  }
  if (status === "error") {
    return <Card>{error}</Card>;
  }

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
