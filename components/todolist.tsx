import { Todo } from "@/types/todo.types";
import TodoItem from "./todoitem";


type Props = {
    todos: Todo[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

export default function TodoList({ todos, onToggle, onDelete }: Props) {
    if (todos.length === 0) return <p>No todos yet</p>;

    return (
        <ul>
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
}
