import Link from "next/link";
import { Button } from "@/components/ui/button";
import { socialLogos } from "@/components/logo-cloud";

const copy: Record<string, string> = {
	X: "Your posts and threads",
	Instagram: "Photos, reels and drops",
	Telegram: "Updates and communities",
	YouTube: "Videos and shorts",
	TikTok: "Short-form and viral clips",
	LinkedIn: "Your professional side",
	Facebook: "Pages and groups",
	Discord: "Your community server",
	Pinterest: "Boards and ideas",
	Twitch: "Streams and clips",
	Reddit: "Posts and discussions",
	WhatsApp: "Direct chats and channels",
	Spotify: "Music and podcasts",
};

const featured = ["X", "Instagram", "YouTube", "TikTok", "Telegram", "Spotify"];

export function Integrations() {
	const integrations = featured
		.map((name) => socialLogos.find((logo) => logo.name === name))
		.filter((logo): logo is (typeof socialLogos)[number] => Boolean(logo));

	return (
		<section>
			<div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
				<div className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-12">
					<div className="flex flex-col justify-between gap-12 pb-6 max-lg:order-last md:mt-6">
						<div>
							<h2 className="text-balance text-4xl font-medium tracking-tight lg:text-5xl">
								Integrate with your favorite tools
							</h2>
							<p className="mt-4 mb-6 text-balance text-lg text-muted-foreground">
								Connect seamlessly with the platforms and services you already use
								to grow your audience.
							</p>
							<Button
								variant="outline"
								className="rounded-full"
								asChild
							>
								<Link href="/blog/integrations">Explore integrations</Link>
							</Button>
						</div>

						<p className="max-w-xs text-balance text-lg text-muted-foreground">
							Linkroot connects with{" "}
							<span className="font-medium text-foreground">
								the socials you already use
							</span>{" "}
							to keep everything in one place.
						</p>
					</div>

					<div className="-mx-6 px-6 [mask-image:radial-gradient(100%_80%_at_top_left,black_65%,transparent)] sm:mx-auto sm:max-w-md md:-mx-6 md:ml-auto md:mr-0">
						<div className="rounded-2xl border bg-card p-3 shadow-lg md:pb-12">
							<div className="grid grid-cols-2 gap-2">
								{integrations.map((integration) => (
									<div
										key={integration.name}
										className="cursor-pointer space-y-4 rounded-lg border p-4 transition-colors hover:bg-foreground/5"
									>
										<div
											className="flex size-fit items-center justify-center text-foreground"
											dangerouslySetInnerHTML={{ __html: integration.icon }}
										/>
										<div className="space-y-1">
											<h3 className="text-sm font-medium">{integration.name}</h3>
											<p className="line-clamp-1 text-sm text-muted-foreground md:line-clamp-2">
												{copy[integration.name] ?? "Share everything you make"}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
