import { ThreadDto } from "@/services/thread.service";
import ThreadCard from "./thread-card";

type Props = {
	parentId?: number;
	threads: ThreadDto[];
};

export default async function ThreadList({ threads, parentId }: Readonly<Props>): Promise<React.ReactNode> {
	return (
		<>
			{threads.map((thread) => (
				<ThreadCard key={thread.id} thread={thread} />
			))}
		</>
	);
}
