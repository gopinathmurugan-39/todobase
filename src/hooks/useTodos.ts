import { useEffect, useState } from "react";
import type { Todo } from "../types/todo";

const STORAGE_KEY = "todos";

export function useTodos () {
	const [todos, setTodos] = useState<Todo[]>(() => {
		const saved = localStorage.getItem(STORAGE_KEY)
		return saved ? JSON.parse(saved) : []
	});

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
	}, [todos]);

	const addTodo = (todo: Todo) => {
		setTodos((prev) => [...prev, todo]);
	}

	const deleteTodo = (id: string) => {
		setTodos((prev: Todo[]) => prev.filter(item => item.id !== id));
	}

	const updateTodo = (id: string, updates: Partial<Todo>) => {
		setTodos(prev =>
			prev.map(todo =>
			todo.id === id
				? { ...todo, ...updates }
				: todo
			)
		)
	}


	return {
		todos,
		addTodo,
		updateTodo,
		deleteTodo
	};
}