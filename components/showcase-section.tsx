import {
	BotMessageSquareIcon,
	Globe2Icon,
	PaletteIcon,
	ZapIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function ShowcaseSection() {
	return (
		<section className="py-16 md:py-20">
			<div className="mx-auto max-w-7xl space-y-12 px-6">
				<h2 className="max-w-4xl text-balance text-4xl font-medium tracking-tight text-muted-foreground lg:text-5xl">
					<span className="text-foreground">Your page, connected.</span>
					<br />
					Share it once, everywhere.
				</h2>

				<div className="relative overflow-hidden rounded-3xl border border-border/50 bg-muted/20 px-4 py-10 md:px-8 md:py-16">
					<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,theme(--color-foreground/.06),transparent_65%)]" />
					<div className="relative flex items-center justify-center gap-4 md:gap-6">
						<ThemeCard className="hidden max-w-52 rotate-[-4deg] translate-y-6 lg:block" />
						<PagePreview className="z-10 w-full max-w-[17rem] shrink-0" />
						<ChatCard className="hidden max-w-52 rotate-[4deg] translate-y-6 lg:block" />
					</div>
				</div>

				<div className="mt-12 grid gap-3 *:max-w-xs sm:grid-cols-2 md:mt-16 md:gap-y-6 lg:mt-24 lg:grid-cols-4 lg:gap-6">
					<p className="text-balance text-muted-foreground">
						<span className="font-medium text-foreground">
							<ZapIcon className="inline size-4 -translate-y-0.5" /> Lightning fast.
						</span>{" "}
						Add a link and it&apos;s live on your page.
					</p>
					<p className="text-balance text-muted-foreground">
						<span className="font-medium text-foreground">
							<PaletteIcon className="inline size-4 -translate-y-0.5" /> Custom themes.
						</span>{" "}
						Patterns and colors for every mood.
					</p>
					<p className="text-balance text-muted-foreground">
						<span className="font-medium text-foreground">
							<BotMessageSquareIcon className="inline size-4 -translate-y-0.5" /> AI chatbot.
						</span>{" "}
						Answers about you, from your content.
					</p>
					<p className="text-balance text-muted-foreground">
						<span className="font-medium text-foreground">
							<Globe2Icon className="inline size-4 -translate-y-0.5" /> Every platform.
						</span>{" "}
						One page for all your socials.
					</p>
				</div>
			</div>
		</section>
	);
}

function PagePreview({ className }: { className?: string }) {
	return (
		<div
			className={cn(
				"rounded-[1.75rem] border bg-background p-4 shadow-2xl shadow-black/30",
				className
			)}
		>
			<div className="flex flex-col items-center pt-2 text-center">
				<div className="size-14 rounded-full bg-linear-to-br from-zinc-300 to-zinc-600 ring-2 ring-background" />
				<div className="mt-3 text-sm font-semibold">Israel</div>
				<div className="mt-0.5 text-[11px] text-muted-foreground">
					Building Linkroot, weird and useful stuff.
				</div>
			</div>
			<div className="mt-4 space-y-2">
				{["My portfolio", "Latest project", "Newsletter"].map((label, index) => (
					<div
						key={label}
						className={cn(
							"flex items-center justify-center rounded-xl border px-3 py-2.5 text-xs font-medium",
							index === 0 && "bg-foreground text-background"
						)}
					>
						{label}
					</div>
				))}
			</div>
			<div className="mt-4 pb-1 text-center text-[9px] tracking-widest text-muted-foreground uppercase">
				Powered by Linkroot
			</div>
		</div>
	);
}

function ThemeCard({ className }: { className?: string }) {
	return (
		<div className={cn("w-full rounded-2xl border bg-card p-4 shadow-xl", className)}>
			<div className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
				Theme
			</div>
			<div className="mt-3 grid grid-cols-3 gap-2">
				{["bg-zinc-900", "bg-emerald-900", "bg-indigo-900", "bg-amber-900", "bg-rose-900", "bg-sky-900"].map(
					(color, index) => (
						<div
							key={color}
							className={cn(
								"aspect-square rounded-lg ring-2 ring-offset-2 ring-offset-card",
								color,
								index === 1 ? "ring-foreground" : "ring-transparent"
							)}
						/>
					)
				)}
			</div>
			<div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
				<PaletteIcon className="size-3" />
				6 patterns included
			</div>
		</div>
	);
}

function ChatCard({ className }: { className?: string }) {
	return (
		<div className={cn("w-full rounded-2xl border bg-card p-4 shadow-xl", className)}>
			<div className="flex items-center gap-1.5 text-[10px] font-semibold text-muted-foreground">
				<BotMessageSquareIcon className="size-3" />
				Chatbot
			</div>
			<div className="mt-3 space-y-2 text-[10px]">
				<div className="ml-auto w-fit max-w-[85%] rounded-xl rounded-br-sm bg-foreground px-2.5 py-1.5 font-medium text-background">
					What do you do?
				</div>
				<div className="w-fit max-w-[90%] rounded-xl rounded-bl-sm border px-2.5 py-1.5">
					I build Linkroot, a modern link-in-bio app.
				</div>
			</div>
			<div className="mt-3 flex h-7 items-center rounded-full border px-2.5 text-[9px] text-muted-foreground">
				Ask anything…
			</div>
		</div>
	);
}
