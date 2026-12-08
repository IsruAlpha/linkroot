import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header"
import { withAuth } from "@workos-inc/authkit-nextjs"

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // Redirect unauthenticated users to sign-in
    await withAuth({ ensureSignedIn: true });

    return (
        <div className="overflow-hidden">
            <SidebarProvider className="relative h-svh">
                <AppSidebar />
                <SidebarInset className="flex min-h-0 flex-col">
                    <AppHeader />
                    <div className="flex flex-1 flex-col overflow-y-auto font-outfit">
                        {children}
                    </div>
                </SidebarInset>
            </SidebarProvider>
        </div>
    )
}
