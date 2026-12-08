"use client";

import { useEffect, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function StatsSection() {
	const convexCount = useQuery(api.users.getUserCount);
	const [accountCount, setAccountCount] = useState<number | null>(null);

	useEffect(() => {
		let active = true;
		fetch("/api/user-count")
			.then((response) => response.json())
			.then((data) => {
				if (active && typeof data.count === "number") setAccountCount(data.count);
			})
			.catch(() => {});
		return () => {
			active = false;
		};
	}, []);

	const count = accountCount ?? convexCount;

	return (
		<section className="py-16 md:py-20">
			<div className="mx-auto max-w-7xl px-6">
				<p className="max-w-4xl text-balance text-4xl font-medium tracking-tight text-muted-foreground lg:text-5xl">
					<span className="text-foreground">Grow with confidence.</span> Your whole
					presence on one page, ready in minutes.
				</p>

				<div className="mt-20 grid gap-12 md:grid-cols-3 xl:mt-28">
					<div className="space-y-3 border-t pt-6">
						{count === undefined ? (
							<div className="h-12 w-28 animate-pulse rounded-md bg-muted" aria-hidden />
						) : (
							<div className="text-5xl font-semibold tracking-tight tabular-nums">
								{count}
							</div>
						)}
						<p className="text-muted-foreground">Creators on Linkroot</p>
					</div>
					<div className="space-y-3 border-t pt-6">
						<div className="text-5xl font-semibold tracking-tight">1 link</div>
						<p className="text-muted-foreground">For everything you make</p>
					</div>
					<div className="space-y-3 border-t pt-6">
						<div className="text-5xl font-semibold tracking-tight">$0</div>
						<p className="text-muted-foreground">To get started</p>
					</div>
				</div>
			</div>
		</section>
	);
}
