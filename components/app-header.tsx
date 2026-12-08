"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLinkIcon } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { NavUser } from "@/components/nav-user";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

const pageTitles: Record<string, string> = {
    "/dashboard": "Links",
    "/dashboard/chatbot": "Chatbot",
    "/dashboard/blog": "Blog",
    "/dashboard/pro": "Pro",
    "/dashboard/contact": "Contact",
    "/blog": "Blog",
    "/pricing": "Pro",
    "/contact": "Contact",
};

function titleFor(pathname: string) {
    if (pageTitles[pathname]) return pageTitles[pathname];
    if (pathname.startsWith("/dashboard/blog/")) return "Blog";
    return "Dashboard";
}

export function AppHeader() {
    const pathname = usePathname();
    const user = useQuery(api.users.getMe);
    const title = titleFor(pathname);

    return (
        <header className="sticky top-0 z-50 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border/60 bg-background/80 px-4 backdrop-blur md:px-6">
            <div className="flex items-center gap-3">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-2 h-4 data-[orientation=vertical]:self-center" />
                <span className="text-sm font-medium">{title}</span>
            </div>
            <div className="flex items-center gap-2">
                {user?.username && (
                    <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="hidden rounded-full sm:inline-flex"
                    >
                        <Link href={`/${user.username}`} target="_blank">
                            View page
                            <ExternalLinkIcon className="size-3.5" />
                        </Link>
                    </Button>
                )}
                <Separator orientation="vertical" className="mx-1 h-4 data-[orientation=vertical]:self-center" />
                <NavUser compact />
            </div>
        </header>
    );
}
