import { LogoCloud } from "@/components/logo-cloud";

export function LogosSection() {
	return (
		<section className="bg-background">
			<div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
				<p className="text-center text-sm font-medium text-muted-foreground">
					One page for all your socials
				</p>
				<div className="mt-6">
					<LogoCloud />
				</div>
			</div>
		</section>
	);
}
