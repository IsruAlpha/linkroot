export default function DashboardLoading() {
	return (
		<div className="mx-auto w-full max-w-7xl space-y-8 p-4 md:p-6" aria-busy="true" aria-label="Loading page">
			<div className="space-y-2">
				<div className="h-5 w-40 animate-pulse rounded-md bg-muted" />
				<div className="h-4 w-64 max-w-full animate-pulse rounded-md bg-muted/70" />
			</div>
			<div className="h-10 w-full animate-pulse rounded-xl bg-muted/60" />
			<div className="h-40 w-full animate-pulse rounded-xl bg-muted/50" />
			<div className="space-y-3">
				<div className="h-5 w-24 animate-pulse rounded-md bg-muted" />
				{Array.from({ length: 3 }).map((_, index) => (
					<div key={index} className="h-16 w-full animate-pulse rounded-xl bg-muted/50" />
				))}
			</div>
		</div>
	);
}
