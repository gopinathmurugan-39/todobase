export function Header (props: {
	todos : number
}) {
	const {todos} = props;
	return (
		<div className=" w-full p-5 bg-lime-300 shadow-lg">
			<div className="flex justify-between items-center container mx-auto">
				<h1 className="text-xl font-semibold">TODOBASE</h1>
				<span className="text-lg">Total notes: {todos}</span>
			</div>
		</div>
	)
}