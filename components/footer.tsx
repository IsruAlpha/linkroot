import Link from "next/link";
import { LinkrootLogo } from "@/components/linkroot-logo";
import { GithubIcon } from "@/components/ui/github";
import { TwitterIcon } from "@/components/ui/twitter";

type FooterLink = { href: string; label: string; external?: boolean };

const footerLinks: { name: string; links: FooterLink[] }[] = [
	{
		name: "Product",
		links: [
			{ href: "/#features", label: "Features" },
			{ href: "/#pricing", label: "Pricing" },
			{ href: "/blog", label: "Blog" },
		],
	},
	{
		name: "Company",
		links: [
			{ href: "/contact", label: "Contact" },
			{ href: "/blog/integrations", label: "Integrations" },
			{ href: "/blog/privacy", label: "Privacy" },
		],
	},
	{
		name: "Social",
		links: [
			{ href: "https://x.com/IFirew91900", label: "X", external: true },
			{ href: "https://github.com/IsruAlpha/linkroot", label: "GitHub", external: true },
		],
	},
];

export function Footer() {
	return (
		<footer>
			<div className="mx-auto max-w-7xl space-y-16 px-6 pt-32 pb-6">
				<div className="grid grid-cols-2 gap-x-3 gap-y-12 sm:grid-cols-4 lg:grid-cols-6">
					<div className="col-span-full lg:col-span-3">
						<Link href="/" aria-label="Linkroot home">
							<LinkrootLogo />
						</Link>
						<p className="mt-4 max-w-xs text-sm text-muted-foreground">
							One link for everything you make. Your page, your links, your people.
						</p>
					</div>

					{footerLinks.map((group) => (
						<div key={group.name}>
							<span className="text-sm text-foreground">{group.name}</span>
							<ul className="mt-4 list-inside space-y-4">
								{group.links.map((link) => (
									<li key={link.label}>
										{link.external ? (
											<a
												href={link.href}
												target="_blank"
												rel="noreferrer"
												className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
											>
												{link.label}
											</a>
										) : (
											<Link
												href={link.href}
												className="text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
											>
												{link.label}
											</Link>
										)}
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className="mt-24 grid gap-x-3 gap-y-6 border-t pt-6 sm:grid-cols-2">
					<div className="flex items-center gap-1">
						<a
							href="https://x.com/IFirew91900"
							target="_blank"
							rel="noreferrer"
							aria-label="X"
							className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground"
						>
							<TwitterIcon size={18} />
						</a>
						<a
							href="https://github.com/IsruAlpha/linkroot"
							target="_blank"
							rel="noreferrer"
							aria-label="GitHub"
							className="rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground"
						>
							<GithubIcon size={18} />
						</a>
					</div>
					<span className="block text-sm text-muted-foreground sm:text-right">
						&copy; {new Date().getFullYear()} Linkroot. Built by{" "}
						<a
							href="https://x.com/IFirew91900"
							target="_blank"
							rel="noreferrer"
							className="text-foreground/70 underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
						>
							Israel
						</a>
						.
					</span>
				</div>
			</div>
		</footer>
	);
}
