"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
    ArrowUpRightIcon,
    BotMessageSquareIcon,
    BookTextIcon,
    DollarSignIcon,
    LinkIcon,
    MessageCircleIcon,
    MountainIcon,
} from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar";
import { LinkrootLogo } from "@/components/linkroot-logo";

const navGroups = [
    {
        label: "Workspace",
        items: [
            { title: "Links", url: "/dashboard", icon: LinkIcon },
            { title: "Chatbot", url: "/dashboard/chatbot", icon: BotMessageSquareIcon },
        ],
    },
    {
        label: "Explore",
        items: [
            { title: "Blog", url: "/dashboard/blog", icon: BookTextIcon },
            { title: "Pro", url: "/dashboard/pro", icon: DollarSignIcon },
        ],
    },
    {
        label: "Support",
        items: [{ title: "Contact", url: "/dashboard/contact", icon: MessageCircleIcon }],
    },
];

export function AppSidebar() {
    const pathname = usePathname();

    // The most specific matching route wins, so nested pages don't light up their parents too.
    const activeUrl = navGroups
        .flatMap((group) => group.items)
        .filter((item) => pathname === item.url || pathname.startsWith(`${item.url}/`))
        .sort((a, b) => b.url.length - a.url.length)[0]?.url;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader className="h-14 justify-center">
                <SidebarMenuButton asChild tooltip="Linkroot">
                    <Link href="/dashboard">
                        <LinkrootLogo textClassName="group-data-[collapsible=icon]:hidden" />
                    </Link>
                </SidebarMenuButton>
            </SidebarHeader>
            <SidebarContent>
                {navGroups.map((group) => (
                    <SidebarGroup key={group.label}>
                        <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
                        <SidebarMenu>
                            {group.items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={item.url === activeUrl}
                                        tooltip={item.title}
                                    >
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                ))}
            </SidebarContent>
            <SidebarFooter>
                <a
                    href="https://useland.space"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Land - a place to find ideas worth building with AI"
                    className="group/land relative block overflow-hidden rounded-xl border border-border/60 bg-background p-4 transition-colors hover:border-border hover:bg-muted/30 group-data-[collapsible=icon]:hidden"
                >
                    <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                            <span className="grid size-5 place-items-center rounded-md bg-foreground text-background">
                                <MountainIcon className="size-3" />
                            </span>
                            Land
                        </span>
                        <span className="flex items-center gap-1.5">
                            <span className="rounded-sm border border-border/60 px-1 py-px font-mono text-[9px] tracking-wider text-muted-foreground/70 uppercase">
                                Ad
                            </span>
                            <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-all duration-200 group-hover/land:-translate-y-0.5 group-hover/land:translate-x-0.5 group-hover/land:text-foreground" />
                        </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        A place to find ideas worth building with AI.
                    </p>
                    <span className="mt-2 block font-mono text-[10px] text-muted-foreground/70">
                        useland.space
                    </span>
                </a>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
