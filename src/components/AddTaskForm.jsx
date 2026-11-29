import { useRef, useState } from "react";
import { Stack, Row, Input, Button } from "../ui";
import { useTasksDispatch } from "../context/TasksContext";

export default function AddTaskForm() {
  const dispatch = useTasksDispatch();
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("typing");
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  const isEmpty = title.trim() === "";
  const isSubmitting = status === "submitting";

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: title.trim(), completed: false }),
        }
      );
      if (!response.ok) {
        throw new Error("সার্ভারে কাজটা পাঠানো যায়নি");
      }
      dispatch({ type: "added", id: Date.now(), title: title.trim() });
      setTitle("");
      setStatus("success");
      inputRef.current.focus();
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  }

  function handleTitleChange(e) {
    setTitle(e.target.value);
    setStatus("typing");
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack>
        <Row>
          <Input
            ref={inputRef}
            value={title}
            onChange={handleTitleChange}
            placeholder="নতুন কাজ"
            readOnly={isSubmitting}
          />
          <Button type="submit" disabled={isEmpty || isSubmitting}>
            {isSubmitting ? "যোগ হচ্ছে..." : "যোগ করুন"}
          </Button>
        </Row>
        {status === "success" && <p>কাজ যোগ হয়েছে</p>}
        {status === "error" && <p>{error}</p>}
      </Stack>
    </form>
  );
}
