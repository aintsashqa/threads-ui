"use server";

import { useCreateFiles } from "@/services/file.service";
import { useCreateThread } from "@/services/thread.service";
import { notFound, redirect } from "next/navigation";

export default async function threadFromAction(formData: FormData): Promise<void> {
	const message = formData.get("message") as string;
	const parentId = formData.get("parentId") as string;

	const thread = await useCreateThread({ message, parentId: parentId !== "" ? +parentId : null });
	if (!thread) {
		notFound();
	}

	const files = (formData.getAll("files") as File[]).filter((file) => file.size > 0);
	if (files.length > 0) {
		await useCreateFiles(+thread.threadId, files);
	}

	if (parentId !== "") {
		redirect(`/thread/${parentId}`);
	}
	redirect(`/thread/${thread.threadId}`);
}
