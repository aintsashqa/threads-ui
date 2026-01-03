import Form from "next/form";
import threadFromAction from "./thread-from.action";

type Props = {
	parentId?: number;
};

export default function ThreadForm({ parentId }: Readonly<Props>): React.ReactNode {
	return (
		<Form className="w-4xl" action={threadFromAction}>
			<textarea
				className="w-full px-4 py-2 border border-gray-300 rounded-md"
				name="message"
				placeholder="Message..."
				rows={4}
				cols={33}
			></textarea>
			<input
				className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-md"
				type="file"
				name="files"
				multiple
			/>
			<input type="hidden" name="parentId" value={parentId} />
			<button
				className="w-full mt-3 px-4 py-2 bg-indigo-700 text-white rounded-md hover:bg-indigo-600 cursor-pointer"
				type="submit"
			>
				Send
			</button>
		</Form>
	);
}
