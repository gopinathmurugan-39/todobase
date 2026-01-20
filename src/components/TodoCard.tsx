import { useCallback, useRef, useState } from "react";
import { useClickOutside } from "../hooks/useClickOutside";
import type { Todo } from "../types/todo";

type Props = {
  todo: Todo
  onDelete: (id: string) => void
  onUpdate?: (id: string, updates: Partial<Todo>) => void
}

export function TodoCard({ todo, onDelete, onUpdate }: Props) {
	const [isEditing, setIsEditing] = useState(false)
	const [draftTitle, setDraftTitle] = useState(todo.title ?? "")
	const [draftContent, setDraftContent] = useState(todo.content)

	const cardRef = useRef<HTMLDivElement>(null)

	const cancelEdit = useCallback(() => {
		setDraftTitle(todo.title ?? "")
		setDraftContent(todo.content)
		setIsEditing(false)
	}, [todo])

	useClickOutside(cardRef, () => {
		if (isEditing) cancelEdit()
	})

	function saveEdit() {
		if (!onUpdate) return

		if (!draftContent.trim()) {
			cancelEdit()
			return
		}

		onUpdate(todo.id, {
			title: draftTitle.trim() || undefined,
			content: draftContent.trim(),
			lastUpdated: Date.now(),
		})

		setIsEditing(false)
	}

	return (
		<div
			ref={cardRef}
			className="flex flex-col rounded-xl bg-stone-200 p-4 shadow-sm hover:shadow-md transition-shadow"
		>
			{!isEditing ? (
				<>
				{todo.title && (
					<h3 className="text-sm font-medium mb-1">{todo.title}</h3>
				)}

				<p className="text-sm text-neutral-700 whitespace-pre-wrap">
					{todo.content}
				</p>

				<div className="flex gap-3 mt-auto text-xs text-neutral-500 justify-end">
					{onUpdate && (
						<button
							onClick={() => setIsEditing(true)}
							className="hover:text-blue-500 cursor-pointer"
						>
							Edit
						</button>
					)}

					<button
						onClick={() => onDelete(todo.id)}
						className="hover:text-red-600 cursor-pointer"
					>
						Delete
					</button>
				</div>
				</>
			) : (
				<>
				<input
					type="text"
					placeholder="Title"
					value={draftTitle}
					onChange={(e) => setDraftTitle(e.target.value)}
					className="w-full mb-2 bg-transparent outline-none text-sm font-medium"
				/>

				<textarea
					value={draftContent}
					onChange={(e) => setDraftContent(e.target.value)}
					rows={isEditing ? 10 : 3}
					className="w-full resize-none bg-transparent outline-none text-sm"
				/>

				<div className="flex justify-end gap-2 mt-3 text-sm">
					<button
						onClick={cancelEdit}
						className="px-3 py-1 rounded hover:bg-neutral-100 cursor-pointer"
					>
					Cancel
					</button>

					<button
						onClick={saveEdit}
						className="px-3 py-1 rounded bg-lime-600 text-white hover:bg-lime-700 cursor-pointer"
					>
					Save
					</button>
				</div>
				</>
			)}
		</div>
	)
}
