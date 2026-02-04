"use client";

import TodoForm from "@/components/todoform";
import TodoList from "@/components/todolist";
import { Todo } from "@/types/todo.types";
import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([{id: 1, title: "sdbcjsdfdsjhcj", completed: false}])

  const addTodo = (title: string) => {
    setTodos([
      ...todos,
      { id: Date.now(), title, completed: false },
    ]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    // <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    <main
    className="flex flex-col gap-3"
      style={{ maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>📝 Todo App</h1>
      <TodoForm
        onAdd={addTodo}
      />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </main>
  );
}
