import { Header } from "./components/Header";
import { TodoCreate } from "./components/TodoCreate";
import { TodoGrid } from "./components/TodoGrid";
import { useTodos } from "./hooks/useTodos";

function App() {

	const {todos, addTodo, updateTodo, deleteTodo} = useTodos();
	return (
		<>
			<Header todos={todos?.length} />
			<TodoCreate onAdd={addTodo} />
			<TodoGrid todos={todos} onDelete={deleteTodo} onUpdate={updateTodo}/>
		</>
	)
}

export default App
