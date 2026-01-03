const filesUrl = `${process.env.THREADS_BACKEND_URL}/files`;

export const useCreateFiles = async (threadId: number, files: File[]): Promise<void> => {
	const response = await fetch(filesUrl, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ threadId, filesCount: files.length }),
	});
	if (!response.ok) {
		const error = await response.json();

		switch (response.status) {
			case 400:
				throw new Error(error.message[0]);
			default:
				throw new Error(error.message);
		}
	}

	const data = (await response.json()) as string[];
	for (let i = 0; i < data.length; i++) {
		await fetch(data[i], {
			method: "PUT",
			body: await files[i].bytes(),
		});
	}
};
