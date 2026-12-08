"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { LinkrootLogo } from "@/components/linkroot-logo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@workos-inc/authkit-nextjs/components";

export const navLinks = [
	{
		label: "Features",
		href: "/#features",
	},
	{
		label: "Pricing",
		href: "/#pricing",
	},
	{
		label: "Blog",
		href: "/blog",
	},
];

export function Header() {
	const [menuState, setMenuState] = useState(false);
	const { user } = useAuth();

	useEffect(() => {
		if (!menuState) return;
		document.documentElement.classList.add("overflow-hidden");
		return () => document.documentElement.classList.remove("overflow-hidden");
	}, [menuState]);

	return (
		<>
			<header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
				<nav className="mx-auto max-w-7xl">
					<div className="flex h-16 items-center justify-between gap-6 px-6">
					<Link href="/" aria-label="Linkroot home" className="flex items-center">
						<LinkrootLogo />
					</Link>

					<ul className="hidden gap-8 text-sm lg:flex">
						{navLinks.map((item) => (
							<li key={item.label}>
								<Link
									href={item.href}
									className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>

					<div className="hidden items-center gap-3 lg:flex">
						{!user ? (
							<>
								<Button asChild variant="outline" size="sm" className="rounded-full">
									<Link href="/sign-in">Sign in</Link>
								</Button>
								<Button asChild size="sm" className="rounded-full">
									<Link href="/sign-up">Get started</Link>
								</Button>
							</>
						) : (
							<Button asChild size="sm" className="rounded-full">
								<Link href="/dashboard">Dashboard</Link>
							</Button>
						)}
					</div>

					<button
						onClick={() => setMenuState(!menuState)}
						aria-label={menuState ? "Close menu" : "Open menu"}
						aria-expanded={menuState}
						className="relative z-50 flex size-9 cursor-pointer items-center justify-center lg:hidden"
					>
						{menuState ? <X className="size-5" /> : (
							<span aria-hidden className="flex w-4.5 flex-col items-center gap-[7px]">
								<span className="h-0.5 w-full rounded-full bg-foreground" />
								<span className="h-0.5 w-full rounded-full bg-foreground" />
							</span>
						)}
					</button>
				</div>
				</nav>
			</header>

			{menuState && (
				<div className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col overflow-y-auto bg-background px-6 py-8 lg:hidden">
					<ul>
						{navLinks.map((item) => (
							<li key={item.label}>
								<Link
									href={item.href}
									onClick={() => setMenuState(false)}
									className="block py-3 text-2xl font-medium text-foreground"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
					<div className="mt-6 flex flex-col gap-3 border-t border-border/30 pt-6">
						{!user ? (
							<>
								<Button asChild variant="outline" className="w-full rounded-full">
									<Link href="/sign-in" onClick={() => setMenuState(false)}>
										Sign in
									</Link>
								</Button>
								<Button asChild className="w-full rounded-full">
									<Link href="/sign-up" onClick={() => setMenuState(false)}>
										Get started
									</Link>
								</Button>
							</>
						) : (
							<Button asChild className="w-full rounded-full">
								<Link href="/dashboard" onClick={() => setMenuState(false)}>
									Dashboard
								</Link>
							</Button>
						)}
					</div>
				</div>
			)}
		</>
	);
}
