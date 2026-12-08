"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
	ArrowUpRightIcon,
	BotMessageSquareIcon,
	CheckIcon,
	DatabaseIcon,
	EyeIcon,
	Globe2Icon,
	LayoutGridIcon,
	Link2Icon,
	LockIcon,
	MousePointerClickIcon,
	PaletteIcon,
	ShieldCheckIcon,
	SmartphoneIcon,
	SparklesIcon,
	ZapIcon,
	type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type FeatureId = "page" | "speed" | "ai" | "privacy";

const features: {
	id: FeatureId;
	label: string;
	title: string;
	emphasis: string;
	body: string;
	highlights: { icon: LucideIcon; label: string }[];
	illustration: ReactNode;
}[] = [
	{
		id: "page",
		label: "Your page",
		emphasis: "Make it yours.",
		title: "Your page",
		body: "Pick a theme, rearrange your links and tune every detail until the page feels like you. No code, and no template that looks like everyone else's.",
		highlights: [
			{ icon: PaletteIcon, label: "Custom themes and patterns" },
			{ icon: LayoutGridIcon, label: "Drag and drop your links" },
			{ icon: SmartphoneIcon, label: "Looks great on every screen" },
		],
		illustration: <PageIllustration />,
	},
	{
		id: "speed",
		label: "Speed",
		emphasis: "Live in minutes.",
		title: "Speed",
		body: "Sign up, add your links, share. Your page is created for you the moment you join, so there is nothing to set up before your first link.",
		highlights: [
			{ icon: ZapIcon, label: "Instant setup on sign up" },
			{ icon: EyeIcon, label: "Live preview while you edit" },
			{ icon: Link2Icon, label: "One tap to copy and share" },
		],
		illustration: <SpeedIllustration />,
	},
	{
		id: "ai",
		label: "AI",
		emphasis: "An AI that knows you.",
		title: "AI",
		body: "Turn on your own chatbot so visitors can ask about you, your work and your links, and get real answers powered by your page.",
		highlights: [
			{ icon: BotMessageSquareIcon, label: "Your own chatbot" },
			{ icon: SparklesIcon, label: "Answers from your content" },
			{ icon: MousePointerClickIcon, label: "On only when you want it" },
		],
		illustration: <AiIllustration />,
	},
	{
		id: "privacy",
		label: "Privacy",
		emphasis: "Private by default.",
		title: "Privacy",
		body: "Secure sign-in, your own data, and nothing sold on the side. Your page only shows what you decide to publish.",
		highlights: [
			{ icon: LockIcon, label: "Secure authentication" },
			{ icon: DatabaseIcon, label: "You own your data" },
			{ icon: ShieldCheckIcon, label: "Publish only what you want" },
		],
		illustration: <PrivacyIllustration />,
	},
];

export function FeaturesSection() {
	const [activeId, setActiveId] = useState<FeatureId>("page");
	const sectionRefs = useRef<Partial<Record<FeatureId, HTMLDivElement | null>>>({});

	const scrollToFeature = (id: FeatureId) => {
		sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
		setActiveId(id);
	};

	useEffect(() => {
		const sections = features
			.map((feature) => sectionRefs.current[feature.id])
			.filter((section): section is HTMLDivElement => section != null);

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
				const nextId = visible[0]?.target.id as FeatureId | undefined;
				if (nextId) setActiveId(nextId);
			},
			{ rootMargin: "-25% 0px -55% 0px", threshold: [0.15, 0.35, 0.55, 0.75] }
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	return (
		<section id="features" className="py-16 md:py-20">
			<div className="mx-auto max-w-7xl px-6">
				<h2 className="max-w-4xl text-balance text-4xl font-medium tracking-tight text-muted-foreground lg:text-5xl">
					<span className="text-foreground">Built for the way you share.</span>
					<br />
					Everything you need, nothing you don&apos;t.
				</h2>

				<div className="mt-16 grid gap-6 md:mt-32 lg:grid-cols-[auto_1fr]">
					<div className="sticky top-24 h-fit w-56 max-lg:hidden">
						<div className="text-sm text-muted-foreground">Product</div>
						<div className="-ml-4 mt-4 flex flex-col *:justify-start">
							{features.map((feature) => (
								<button
									key={feature.id}
									type="button"
									onClick={() => scrollToFeature(feature.id)}
									className={cn(
										"flex h-9 cursor-pointer items-center rounded-md px-4 text-sm font-medium transition-colors hover:bg-muted/50",
										activeId === feature.id
											? "text-foreground"
											: "text-muted-foreground"
									)}
								>
									{feature.label}
								</button>
							))}
						</div>
					</div>

					<div className="flex flex-col gap-16 md:gap-28">
						{features.map((feature) => (
							<div
								key={feature.id}
								ref={(element) => {
									sectionRefs.current[feature.id] = element;
								}}
								id={feature.id}
								className="grid scroll-mt-32 gap-6 sm:grid-cols-2 md:grid-cols-5 lg:gap-12"
							>
								<div className="flex flex-col justify-between pb-4 md:col-span-2">
									<div className="md:pr-6 lg:pr-0">
										<h3 className="mb-6 text-sm font-medium text-muted-foreground">
											{feature.title}
										</h3>
										<p className="text-balance text-lg font-medium text-muted-foreground">
											<span className="text-foreground">{feature.emphasis}</span>{" "}
											{feature.body}
										</p>
									</div>
									<ul className="mt-8 divide-y text-muted-foreground *:flex *:items-center *:gap-3 *:py-3">
										{feature.highlights.map(({ icon: Icon, label }) => (
											<li key={label}>
												<Icon className="size-4" />
												{label}
											</li>
										))}
									</ul>
								</div>
								<div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-border/50 bg-foreground/2 p-4 md:col-span-3 md:p-8">
									<div
										aria-hidden
										className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,theme(--color-foreground/.05),transparent_70%)]"
									/>
									{feature.illustration}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

function PageIllustration() {
	return (
		<div className="relative m-auto w-full max-w-sm rounded-2xl border bg-card p-5 shadow-2xl shadow-black/20">
			<div className="flex items-center gap-3">
				<div className="size-12 rounded-full bg-linear-to-br from-zinc-300 to-zinc-600 ring-2 ring-background" />
				<div className="space-y-2">
					<div className="h-2.5 w-24 rounded-full bg-foreground/80" />
					<div className="h-2 w-36 rounded-full bg-muted-foreground/30" />
				</div>
			</div>
			<div className="mt-5 space-y-2">
				{[
					{ icon: Globe2Icon, label: "Portfolio" },
					{ icon: Link2Icon, label: "Latest video" },
					{ icon: SparklesIcon, label: "Newsletter" },
				].map(({ icon: Icon, label }) => (
					<div
						key={label}
						className="flex items-center gap-2 rounded-lg border bg-background/60 px-3 py-2.5 text-xs font-medium"
					>
						<Icon className="size-3.5 text-muted-foreground" />
						{label}
						<ArrowUpRightIcon className="ml-auto size-3 text-muted-foreground/60" />
					</div>
				))}
			</div>
			<div className="mt-5 flex items-center gap-2">
				{["bg-zinc-200", "bg-zinc-500", "bg-zinc-800", "bg-emerald-400"].map((color, index) => (
					<span
						key={color}
						className={cn(
							"size-5 rounded-full ring-2",
							color,
							index === 0 ? "ring-foreground" : "ring-transparent"
						)}
					/>
				))}
				<span className="ml-auto text-[10px] font-medium text-muted-foreground">
					4 themes
				</span>
			</div>
		</div>
	);
}

function SpeedIllustration() {
	return (
		<div className="relative m-auto w-full max-w-sm">
			<div className="rounded-2xl border bg-card p-4 shadow-2xl shadow-black/20">
				<div className="flex items-center justify-between">
					<span className="text-xs font-semibold">Add a link</span>
					<span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
						Live
					</span>
				</div>
				<div className="mt-3 space-y-2">
					<div className="flex h-9 items-center rounded-lg border bg-background px-3 text-xs text-muted-foreground">
						My portfolio
					</div>
					<div className="flex h-9 items-center rounded-lg border bg-background px-3 text-xs text-muted-foreground">
						https://linkroot.space
					</div>
				</div>
				<div className="mt-3 flex h-8 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-background">
					Publish
				</div>
			</div>
			<div className="absolute -top-3 -right-2 flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-[10px] font-semibold shadow-lg">
				<ZapIcon className="size-3 text-emerald-400" />
				0.4s to go live
			</div>
			<div className="absolute -bottom-3 -left-2 flex items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-[10px] font-semibold shadow-lg">
				<CheckIcon className="size-3 text-emerald-400" />
				linkroot.space/you
			</div>
		</div>
	);
}

function AiIllustration() {
	return (
		<div className="m-auto w-full max-w-sm space-y-3">
			<div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-foreground px-4 py-2.5 text-xs font-medium text-background">
				What does Israel build?
			</div>
			<div className="w-fit max-w-[85%] space-y-1.5 rounded-2xl rounded-bl-sm border bg-card px-4 py-3 text-xs shadow-lg">
				<div className="flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
					<SparklesIcon className="size-3" />
					Linkroot AI
				</div>
				<p>
					Israel builds Linkroot, a modern link-in-bio app with custom themes and an AI
					chatbot for your page.
				</p>
			</div>
			<div className="mr-auto flex w-fit items-center gap-1.5 rounded-full border bg-background px-3 py-1.5 text-[10px] font-medium text-muted-foreground">
				<span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
				Trained on your links
			</div>
		</div>
	);
}

function PrivacyIllustration() {
	return (
		<div className="m-auto w-full max-w-sm rounded-2xl border bg-card p-5 shadow-2xl shadow-black/20">
			<div className="grid size-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-400">
				<ShieldCheckIcon className="size-6" />
			</div>
			<div className="mt-4 space-y-2.5">
				{[
					{ icon: LockIcon, label: "Secure sign-in", detail: "AuthKit by WorkOS" },
					{ icon: DatabaseIcon, label: "Your data", detail: "Owned by you" },
					{ icon: Globe2Icon, label: "Public page", detail: "Only what you publish" },
				].map(({ icon: Icon, label, detail }) => (
					<div key={label} className="flex items-center gap-3 rounded-lg border bg-background/60 px-3 py-2.5">
						<Icon className="size-4 text-muted-foreground" />
						<div className="min-w-0 flex-1">
							<div className="text-xs font-semibold">{label}</div>
							<div className="text-[10px] text-muted-foreground">{detail}</div>
						</div>
						<CheckIcon className="size-3.5 text-emerald-400" />
					</div>
				))}
			</div>
		</div>
	);
}
