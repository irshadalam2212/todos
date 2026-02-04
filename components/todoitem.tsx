"use client "

import { Todo } from "@/types/todo.types"

type props = {
    todo: Todo
    onToggle: (id: number) => void
    onDelete: (id: number) => void
}

export default function TodoItem({ todo, onToggle, onDelete }: props) {
    console.log(todo, "log: todo")
    return (
        <li className="flex justify-between border border-gray-200 rounded-sm px-2 py-1">
            <div className="flex items-center gap-3">
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />
            <span className={`${todo.completed ? "text-gray-300 line-through" : "text-gray-500"}`}>
                {todo.title}
            </span>
            </div>
            <button 
            onClick={() => onDelete(todo.id)} 
            className="text-gray-700 text-sm underline cursor-pointer">Delete</button>
        </li>
    );
}