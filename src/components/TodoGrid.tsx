import type { Todo } from "../types/todo"
import { TodoCard } from "./TodoCard"

type Props = {
	todos: Todo[]
	onDelete: (id: string) => void
	onUpdate: (id: string, updates: Partial<Todo>) => void
}

export function TodoGrid({ todos, onDelete, onUpdate }: Props) {
	if (todos.length === 0) {
		return (
		<p className="text-center text-neutral-500 mt-10">
			No notes yet.
		</p>
		)
	}

	return (
		<div className="columns-1 sm:columns-2 lg:columns-3 gap-4 mt-6 container mx-auto">
			{todos.map(todo => (
				<div key={todo.id} className="break-inside-avoid mb-4">
					<TodoCard
						todo={todo}
						onDelete={onDelete}
						onUpdate={onUpdate}
					/>
				</div>
			))}
		</div>
	)
}
