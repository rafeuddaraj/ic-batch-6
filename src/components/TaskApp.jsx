import { useEffect, useRef, useState } from "react";
import { Stack, Row, Button } from "../ui";
import { useTasks, useTasksDispatch } from "../context/TasksContext";
import SearchBar from "./SearchBar";
import FilterTabs from "./FilterTabs";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";
import TaskDetails from "./TaskDetails";
import TaskSummary from "./TaskSummary";
import ThemeToggle from "./ThemeToggle";
import OfflineBanner from "./OfflineBanner";
import { useDebounce } from "../hooks/useDebounce";

export default function TaskApp() {
  const tasks = useTasks();
  const dispatch = useTasksDispatch();
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const searchRef = useRef(null);
  const debouncedSearchText = useDebounce(searchText, 400);

  const visibleTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(debouncedSearchText.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "done" ? task.done : !task.done);
    return matchesSearch && matchesStatus;
  });
  const doneCount = tasks.filter((task) => task.done).length;
  const remainingCount = tasks.length - doneCount;
  const selectedTask = tasks.find((task) => task.id === selectedTaskId);

  useEffect(() => {
    document.title = `TaskFlow (${remainingCount})`;
  }, [remainingCount]);

  useEffect(() => {
    function handleKeyDown(e) {
      const tag = document.activeElement.tagName;
      if (e.key === "/" && tag !== "INPUT") {
        e.preventDefault();
        searchRef.current.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <Stack>
      <OfflineBanner />
      <Row>
        <SearchBar
          ref={searchRef}
          searchText={searchText}
          onSearchChange={setSearchText}
        />
        <ThemeToggle />
      </Row>
      <FilterTabs statusFilter={statusFilter} onFilterChange={setStatusFilter} />
      <AddTaskForm />
      <TaskList
        tasks={visibleTasks}
        selectedTaskId={selectedTaskId}
        onSelectTask={setSelectedTaskId}
      />
      {selectedTask && <TaskDetails task={selectedTask} />}
      <TaskSummary
        total={tasks.length}
        done={doneCount}
        remaining={remainingCount}
      />
      <Button
        variant="secondary"
        onClick={() => dispatch({ type: "cleared_completed" })}
      >
        শেষ হওয়া কাজ মুছুন
      </Button>
    </Stack>
  );
}
