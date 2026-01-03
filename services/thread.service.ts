const threadsUrl = `${process.env.THREADS_BACKEND_URL}/threads`;

type CreateThreadDto = {
	message: string;
	parentId: number | null;
};

type CreatedThreadDto = {
	threadId: string;
};

export const useCreateThread = async (dto: CreateThreadDto): Promise<CreatedThreadDto | undefined> => {
	const response = await fetch(threadsUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(dto),
	});
	if (!response.ok) {
		const error = await response.json();

		switch (response.status) {
			case 400:
				throw new Error(error.message[0]);
			case 404:
				return undefined;
			default:
				throw new Error(error.message);
		}
	}

	return await response.json();
};

export type ThreadDto = {
	id: number;
	message: string;
	replies: number[];
	fileUrls: string[];
	timestamp: number;
};

export const useFindThreads = async (): Promise<ThreadDto[]> => {
	const response = await fetch(threadsUrl);
	if (!response.ok) {
		throw new Error("Failed to fetch threads");
	}

	return await response.json();
};

export const useFindThreadById = async (threadId: number): Promise<ThreadDto | undefined> => {
	const url = `${threadsUrl}/${threadId}`;
	const response = await fetch(url);
	if (!response.ok) {
		if (response.status === 404) {
			return undefined;
		}

		throw new Error("Failed to fetch thread");
	}

	return await response.json();
};
