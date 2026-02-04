"use client"

import { useState } from "react"

type props = {
    onAdd: (title: string) => void
}

export default function TodoForm({ onAdd }: props) {
    const [title, setTitle] = useState<string>("")

    const submitHandler = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title);
        setTitle("");
    };

    return (
        <form onSubmit={submitHandler}>
            <div className="flex gap-2">
            <input
                id="title"
                type="text"
                value={title}
                placeholder="Title"
                onChange={(e) => setTitle(e.target.value)}
                className="outline-none border border-gray-200 text-sm px-2 py-1 rounded-sm"
            />
             <button type="submit" className="border border-gray-200 px-4 py-1 text-sm rounded-sm cursor-pointer">Add</button>
            </div>
        </form>
    )

}
