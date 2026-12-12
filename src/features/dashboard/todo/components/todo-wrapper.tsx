import TodoCard from "./todo-card";
import type { TodoGetPayload } from "../../../../../generated/prisma/models";

type TodoWrapperProps = {
  todos: TodoGetPayload<{}>[];
};

export default function TodoWrapper({ todos }: TodoWrapperProps) {
  return (
    <div className="mt-6 grid gap-6">
      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          title={todo.title}
          id={todo.id}
          isFavorite={todo.isFavorite}
          isCompleted={todo.isCompleted}
        />
      ))}

      {todos.length === 0 && (
        <p className="text-center text-muted-foreground py-6">
          No tasks found.
        </p>
      )}
    </div>
  );
}
