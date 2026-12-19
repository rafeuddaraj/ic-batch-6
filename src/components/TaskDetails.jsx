import { Card, Badge, Spinner } from "../ui";
import { useFetch } from "../hooks/useFetch";

export default function TaskDetails({ task }) {
  const { data: user, status } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${task.userId}`
  );

  return (
    <Card>
      <h2>{task.title}</h2>
      <Badge tone={task.done ? "green" : "gray"}>
        {task.done ? "শেষ" : "বাকি"}
      </Badge>
      {status === "loading" && <Spinner />}
      {status === "success" && <p>দায়িত্বে: {user.name}</p>}
    </Card>
  );
}
