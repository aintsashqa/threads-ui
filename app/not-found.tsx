import Link from "next/link";

export default function NotFound() {
	return (
		<div className="w-screen h-screen flex flex-col items-center justify-center gap-y-5">
			<h1 className="text-9xl font-semibold tracking-wider">404</h1>
			<Link className="flex gap-x-3" href="/">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					strokeWidth={1.5}
					stroke="currentColor"
					className="size-6"
				>
					<path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
				</svg>
				<div className="text-xl">Go Home</div>
			</Link>
		</div>
	);
}
