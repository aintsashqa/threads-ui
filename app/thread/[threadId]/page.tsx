import ThreadCard from "@/components/thread-card";
import ThreadForm from "@/components/thread-form";
import ThreadList from "@/components/thread-list";
import { useFindThreadById } from "@/services/thread.service";
import { notFound } from "next/navigation";

type Params = {
	threadId: string;
};

type Props = {
	params: Promise<Params>;
};

export default async function ThreadId({ params }: Readonly<Props>): Promise<React.ReactNode> {
	const { threadId } = await params;
	const thread = await useFindThreadById(+threadId);
	if (!thread) {
		notFound();
	}

	const replies = await Promise.all(thread.replies.map((id) => useFindThreadById(id)));
	const filteredReplies = replies.filter((reply) => reply !== undefined);

	return (
		<>
			<ThreadCard thread={thread} />
			<ThreadList threads={filteredReplies} parentId={+threadId} />
			<ThreadForm parentId={+threadId} />
		</>
	);
}
