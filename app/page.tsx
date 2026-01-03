import ThreadForm from "@/components/thread-form";
import ThreadList from "@/components/thread-list";
import { useFindThreads } from "@/services/thread.service";

export default async function Threads(): Promise<React.ReactNode> {
	const threads = await useFindThreads();

	return (
		<div className="mt-4 flex flex-col items-center space-y-4">
			<h1 className="text-7xl font-semibold tracking-wider uppercase">Threads</h1>
			<ThreadForm />
			<ThreadList threads={threads} />
		</div>
	);
}
