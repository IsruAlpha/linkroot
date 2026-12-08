"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextAnimate } from "@/components/ui/text-animate";

export function HeroSection() {
	return (
		<section className="relative overflow-hidden">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,theme(--color-foreground/.08),transparent_65%)]"
			/>
			<div className="mx-auto max-w-7xl px-6 pt-16 md:pt-24 xl:pt-28">
				<div className="grid items-end gap-8 md:grid-cols-[1.5fr_1fr] md:gap-6">
					<h1 className="text-balance text-[2.6rem] leading-[1.05] font-medium tracking-tight md:text-4xl lg:text-5xl xl:text-6xl">
						<TextAnimate
							animation="blurInUp"
							as="span"
							by="word"
							className="block"
							duration={0.45}
						>
							The modern linktree app
						</TextAnimate>
						<TextAnimate
							animation="blurInUp"
							as="span"
							by="word"
							className="block"
							delay={0.35}
							duration={0.45}
						>
							for your socials
						</TextAnimate>
					</h1>
					<div className="flex max-w-md flex-col gap-4 md:mx-auto">
						<p className="text-balance text-lg text-muted-foreground">
							Create your AI-native link page in minutes.
						</p>
						<div className="flex flex-wrap items-center gap-3">
							<Button asChild size="lg" className="rounded-full">
								<Link href="/sign-up">
									Get started <ArrowRightIcon data-icon="inline-end" />
								</Link>
							</Button>
							<Button asChild size="lg" variant="outline" className="rounded-full">
								<Link href="/sign-in">Sign in</Link>
							</Button>
						</div>
					</div>
				</div>

				<Link
					href="https://linkroot.space/isruwill"
					target="_blank"
					rel="noopener noreferrer"
					className="group relative mt-12 block overflow-hidden rounded-xl border border-border/60 bg-muted/20 shadow-2xl shadow-black/40 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:rounded-2xl lg:mt-20"
				>
					<Image
						alt="Linkroot dashboard with your page editor, links list and mobile preview"
						className="pointer-events-none h-auto w-full select-none transition-all duration-300 ease-out group-hover:scale-[1.02] group-hover:blur-md group-hover:brightness-75 group-focus-visible:scale-[1.02] group-focus-visible:blur-md group-focus-visible:brightness-75"
						decoding="async"
						height={659}
						priority
						src="/hero-dashboard.jpg"
						width={1205}
					/>
					<span className="absolute inset-0 flex items-center justify-center bg-background/30 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
						<span className="flex items-center gap-2 rounded-full border border-border/60 bg-background/80 px-5 py-2.5 text-sm font-medium shadow-lg backdrop-blur-md">
							See demo for Linkroot
							<svg
								aria-hidden="true"
								className="size-4"
								fill="none"
								stroke="currentColor"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								viewBox="0 0 24 24"
							>
								<line x1="7" y1="17" x2="17" y2="7" />
								<polyline points="7 7 17 7 17 17" />
							</svg>
						</span>
					</span>
				</Link>
			</div>
		</section>
	);
}
