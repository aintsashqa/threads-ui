"use client";

import { useState } from "react";
import Modal from "./modal";

type Props = {
	src: string;
};

export default function ThreadImage({ src }: Readonly<Props>): React.ReactNode {
	const [previewModal, setPreviewModal] = useState(false);

	const togglePreviewModal = () => {
		setPreviewModal(!previewModal);
	};

	return (
		<div className="p-2 border border-black hover:border-gray-300 cursor-pointer" onClick={togglePreviewModal}>
			<img className="w-36 h-36 object-scale-down" src={src} />
			{previewModal && (
				<Modal mounted={previewModal} unmount={togglePreviewModal}>
					<img className="w-full h-full object-scale-down" src={src} />
				</Modal>
			)}
		</div>
	);
}
