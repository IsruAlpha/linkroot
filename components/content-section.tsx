import { CpuIcon, ZapIcon } from "lucide-react";

export function ContentSection() {
	return (
		<section className="py-16 md:py-20">
			<div className="mx-auto max-w-7xl px-6">
				<div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-12">
					<h2 className="max-w-md text-balance text-4xl font-medium tracking-tight lg:text-5xl">
						Designed for power users who value minimal design.
					</h2>
					<div className="space-y-6 lg:space-y-12">
						<p className="text-balance text-lg text-muted-foreground">
							Linkroot keeps your profile, links and content connected, so people can
							find everything you make, follow what&apos;s next and reach you in one
							tap.
						</p>

						<div className="grid gap-4 pt-6 sm:grid-cols-2">
							<p className="text-balance text-lg text-muted-foreground">
								<span className="font-medium text-foreground">
									<ZapIcon className="inline size-4 -translate-y-0.5" /> Fast.
								</span>{" "}
								Set up your page in minutes, not afternoons.
							</p>

							<p className="text-balance text-lg text-muted-foreground">
								<span className="font-medium text-foreground">
									<CpuIcon className="inline size-4 -translate-y-0.5" /> Powerful.
								</span>{" "}
								Themes, links and AI in one clean place.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
