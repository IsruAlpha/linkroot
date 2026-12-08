"use client";

import Link from "next/link";
import {
    LogOutIcon,
    CreditCardIcon,
    UserIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/base-badge";
import { cn } from "@/lib/utils";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export function NavUser({ compact = false }: { compact?: boolean }) {
    const user = useQuery(api.users.getMe);
    const name = user?.name || user?.email?.split("@")[0] || "User";
    const email = user?.email ?? "";
    const isPro = user?.isPro || false;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    className={cn(
                        "flex cursor-pointer items-center gap-2 rounded-full p-0.5 outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring",
                        !compact && "pr-2"
                    )}
                    aria-label="Account menu"
                >
                    <Avatar className="size-8 border border-border">
                        <AvatarImage src={user?.image ?? ""} alt={name} />
                        <AvatarFallback className="bg-muted text-xs text-muted-foreground">
                            {name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    {!compact && (
                        <span className="hidden max-w-36 truncate text-sm font-medium sm:block">
                            {name}
                        </span>
                    )}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuLabel className="flex items-center gap-2 font-normal">
                    <Avatar className="size-8">
                        <AvatarImage src={user?.image ?? ""} alt={name} />
                        <AvatarFallback className="bg-muted text-xs text-muted-foreground">
                            {name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                            <span className="truncate font-medium text-foreground">{name}</span>
                            <Badge
                                variant={isPro ? "primary" : "outline"}
                                className={cn(
                                    "h-4 px-1.5 text-[10px] font-bold uppercase tracking-tight",
                                    isPro ? "bg-white text-black" : "border-border text-muted-foreground"
                                )}
                            >
                                {isPro ? "Pro" : "Free"}
                            </Badge>
                        </div>
                        <div className="max-w-full truncate text-xs text-muted-foreground">{email}</div>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard">
                            <UserIcon />
                            My page
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/dashboard/pro">
                            <CreditCardIcon />
                            Subscription
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                                <DropdownMenuItem variant="destructive" asChild>
                    <Link href="/sign-out">
                        <LogOutIcon />
                        Log out
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
