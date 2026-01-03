import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";

type Props = {
	mounted: boolean;
	unmount: () => void;
} & React.PropsWithChildren;

export default function Modal({ mounted, unmount, children }: Readonly<Props>): React.ReactNode {
	return (
		<Dialog open={mounted} onClose={() => unmount()} className="relative z-50">
			<DialogBackdrop className="fixed inset-0 bg-black/80" />
			<div className="fixed inset-0 flex w-screen items-center justify-center p-4">
				<DialogPanel className="border border-gray-300 bg-white max-w-9/12 max-h-11/12 overflow-y-auto">
					<button className="absolute top-12 right-12 cursor-pointer" onClick={() => unmount()}>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							strokeWidth={1.5}
							stroke="currentColor"
							className="size-12"
						>
							<path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
						</svg>
					</button>
					{children}
				</DialogPanel>
			</div>
		</Dialog>
	);
}
