"use client";

import { Button } from "@/components/ui/button";
import { CheckIcon } from "lucide-react";
import { CheckoutLink } from "@convex-dev/polar/react";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import Link from "next/link";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

type PricingPlan = {
	name: string;
	tagline: string;
	price: string;
	period?: string;
	featuresTitle: string;
	features: string[];
	href?: string;
	polarKey?: string;
	isPopular?: boolean;
};

const pricingPlans: PricingPlan[] = [
	{
		name: "Starter",
		tagline: "For everyone starting out",
		price: "Free",
		featuresTitle: "Free, forever:",
		features: ["Unlimited links", "Social media icons", "Linkroot branding"],
		href: "#",
	},
	{
		name: "Pro",
		isPopular: true,
		polarKey: "pro",
		tagline: "For creators who want more",
		price: "$5",
		period: "mo",
		featuresTitle: "Everything in Starter, plus:",
		features: [
			"Remove Linkroot branding",
			"Custom colors & fonts",
			"Create your chatbot",
			"AI powered",
		],
	},
];

export function PricingSection() {
	return (
		<section id="pricing" className="py-16 md:py-20">
			<div className="mx-auto max-w-7xl px-6">
				<div className="max-w-md space-y-6">
					<h2 className="text-balance text-4xl font-medium tracking-tight text-muted-foreground lg:text-5xl">
						<span className="text-foreground">Start free.</span>
						<br />
						Upgrade as you scale.
					</h2>
				</div>

				<div className="mt-12 grid gap-6 border *:p-8 max-lg:mx-auto max-lg:max-w-sm lg:mt-20 lg:grid-cols-2">
					{pricingPlans.map((plan) => (
						<PricingCard key={plan.name} plan={plan} />
					))}
				</div>
			</div>
		</section>
	);
}

function PricingCard({ plan }: { plan: PricingPlan }) {
	const { user } = useAuth();
	const convexUser = useQuery(api.users.getMe);
	const polarUser = useQuery(api.users.getMeForPolar);
	const polarProductIds = useQuery(api.polar.getProductIds);
	const signUpUrl = "/sign-up?return_to=/pricing";

	const isLoggedIn = !!user;
	const isPro = !!convexUser?.isPro;
	const hasEmail = !!polarUser?.email;
	const polarProductId =
		plan.polarKey === "pro" && polarProductIds ? polarProductIds.pro : undefined;

	return (
		<div
			className={
				plan.isPopular
					? "relative flex flex-col gap-8 bg-card shadow-xl max-lg:border-y lg:border-x"
					: "flex flex-col gap-8 max-lg:border-b lg:border-r"
			}
		>
			{plan.isPopular && (
				<div className="absolute top-0 right-0 w-fit translate-x-px -translate-y-px rounded-bl bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 [corner-shape:bevel]">
					Popular
				</div>
			)}
			<div>
				<p className="text-lg font-medium">{plan.name}</p>
				<p className="text-lg font-medium text-muted-foreground">{plan.tagline}</p>

				<div className="my-8 block text-4xl font-medium tracking-tight">
					{plan.price}{" "}
					{plan.period && (
						<span className="text-lg text-muted-foreground">/ {plan.period}</span>
					)}
				</div>

				<PlanAction
					plan={plan}
					isLoggedIn={isLoggedIn}
					isPro={isPro}
					hasEmail={hasEmail}
					polarProductId={polarProductId}
					signUpUrl={signUpUrl}
				/>
			</div>

			<div className="space-y-3 text-muted-foreground">
				<p className="text-xs uppercase">{plan.featuresTitle}</p>
				<ul className="list-outside space-y-3">
					{plan.features.map((feature) => (
						<li key={feature} className="flex items-center gap-3">
							<CheckIcon className="size-3 text-muted-foreground" />
							{feature}
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

function PlanAction({
	plan,
	isLoggedIn,
	isPro,
	hasEmail,
	polarProductId,
	signUpUrl,
}: {
	plan: PricingPlan;
	isLoggedIn: boolean;
	isPro: boolean;
	hasEmail: boolean;
	polarProductId?: string;
	signUpUrl: string;
}) {
	const variant = plan.isPopular ? "default" : "outline";
	const className = "w-full rounded-full";

	if (!isLoggedIn) {
		return (
			<Button asChild className={className} variant={variant}>
				<Link href={signUpUrl}>Get started</Link>
			</Button>
		);
	}

	if (!plan.polarKey) {
		/* Starter plan */
		return (
			<Button className={className} variant="outline" disabled>
				{!isPro ? "Current plan" : "Basic member"}
			</Button>
		);
	}

	/* Pro plan */
	if (isPro) {
		return (
			<Button className={className} variant="outline" disabled>
				Current plan
			</Button>
		);
	}

	if (!hasEmail) {
		return (
			<Button asChild className={className} variant={variant}>
				<Link href="/dashboard">Add email first</Link>
			</Button>
		);
	}

	if (polarProductId) {
		return (
			<CheckoutLink
				polarApi={api.polar}
				productIds={[polarProductId]}
				className="w-full"
				lazy
			>
				<Button className={className} variant={variant}>
					Get started
				</Button>
			</CheckoutLink>
		);
	}

	return (
		<Button className={className} variant={variant} disabled>
			Loading…
		</Button>
	);
}
