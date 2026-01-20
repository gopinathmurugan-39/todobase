import { useRef, useState } from "react"
import type { Todo } from "../types/todo"
import { useClickOutside } from "../hooks/useClickOutside"


type Props = {
  onAdd: (todo: Todo) => void
}

export function TodoCreate({ onAdd }: Props) {
	const [isExpanded, setIsExpanded] = useState(false)
	const [title, setTitle] = useState("")
	const [content, setContent] = useState("")

	const wrapperRef = useRef<HTMLDivElement>(null);
	const textareaRef = useRef<HTMLTextAreaElement>(null)

	useClickOutside(wrapperRef, () => {
		if (!title.trim() && !content.trim()) {
			setIsExpanded(false)
		}
	})

	function reset() {
		setTitle("")
		setContent("")
		setIsExpanded(false)
	}

	function handleSubmit() {
		if (!content.trim()) return

		onAdd({
			id: crypto.randomUUID(),
			title: title.trim() || undefined,
			content: content.trim(),
			lastUpdated: Date.now(),
		})

		reset();
	}

	function handleKeyDown(e: React.KeyboardEvent) {
		if (e.key === "Escape") {
			reset()
		}

		if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
			handleSubmit()
		}
	}

	return (
		<div className="w-full max-w-3xl mx-auto px-4 mt-6">
			<div
				ref={wrapperRef}
				className={`rounded-xl bg-lime-100 p-4 shadow-sm transition-shadow ${
					isExpanded ? "shadow-md" : ""
				}`}
				onKeyDown={handleKeyDown}
			>
			{isExpanded && (
				<input
				type="text"
				placeholder="Title"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
				className="w-full mb-2 bg-transparent outline-none text-sm font-medium"
				/>
			)}

			<textarea
				ref={textareaRef}
				placeholder="Take a note..."
				value={content}
				onChange={(e) => setContent(e.target.value)}
				onFocus={() => setIsExpanded(true)}
				rows={isExpanded ? 5 : 1}
				className="w-full resize-none bg-transparent outline-none text-sm"
			/>

			{isExpanded && (
				<div className="flex justify-end mt-3">
				<button
					onClick={handleSubmit}
					disabled={!content.trim()}
					className="text-sm px-3 py-1 rounded hover:bg-neutral-100 disabled:opacity-40 cursor-pointer"
				>
					Add
				</button>
				</div>
			)}
			</div>
		</div>
	)
}
