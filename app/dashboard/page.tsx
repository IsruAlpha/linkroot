"use client"

import { useQuery, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import {
    Plus,
    Link2,
    Pencil,
    Trash2,
    GripVertical,
    Camera,
    Loader2,
    Palette,
    Crop,
    Sparkles,
} from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { AddLinkModal } from "../../components/add-link-modal"
import { EditLinkModal } from "../../components/edit-link-modal"
import SocialCard from "../../components/forgeui/social-card"
import { useEffect, useRef } from "react"
import { toast } from "sonner"
import { getPlatformIcon } from "../../components/platform-icons"
import { cn } from "@/lib/utils"
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd"
import { useRouter } from "next/navigation"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/base-popover"
import { Badge } from "@/components/ui/base-badge"
import { ThemeSelector } from "../../components/theme-selector"
import { Background, PATTERNS } from "@/lib/patterns"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { ImageCrop, ImageCropContent, ImageCropApply } from "@/components/kibo-ui/image-crop"
import { CopyButton } from "@/components/ui/copy-button"
import { LinkrootGlobe } from "@/components/ui/linkroot-globe"
import type { Doc } from "@/convex/_generated/dataModel"

type LinkDoc = Doc<"links">

export default function DashboardPage() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [isEditModalOpen, setIsEditModalOpen] = useState(false)
    const [editingLink, setEditingLink] = useState<LinkDoc | null>(null)
    const [isEditingProfile, setIsEditingProfile] = useState(false)
    const [isUploadingImage, setIsUploadingImage] = useState(false)
    const [cropFile, setCropFile] = useState<File | null>(null)
    const [isCropDialogOpen, setIsCropDialogOpen] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Convex queries and mutations
    const user = useQuery(api.users.getMe)
    const storeUser = useMutation(api.users.storeUser)
    const updateProfile = useMutation(api.users.updateProfile)
    const updateBranding = useMutation(api.users.updateBranding)
    const updateTheme = useMutation(api.users.updateTheme)
    const updateAvatarEffect = useMutation(api.users.updateAvatarEffect)
    const links = useQuery(api.links.getLinks, user ? { userId: user._id } : "skip")

    const addLink = useMutation(api.links.addLink)
    const updateLinkMutation = useMutation(api.links.updateLink)
    const toggleLinkMutation = useMutation(api.links.toggleLink)
    const deleteLinkMutation = useMutation(api.links.deleteLink)
    const reorderLinksMutation = useMutation(api.links.reorderLinks)

    const router = useRouter()
    const [localLinks, setLocalLinks] = useState<LinkDoc[]>([])

    useEffect(() => {
        if (links) setLocalLinks(links)
    }, [links])

    const onDragEnd = async (result: DropResult) => {
        if (!result.destination) return
        if (result.source.index === result.destination.index) return

        const items = Array.from(localLinks)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        const updatedItems = items.map((item, index) => ({ ...item, order: index }))
        setLocalLinks(updatedItems)

        try {
            await reorderLinksMutation({
                updates: updatedItems.map(item => ({ _id: item._id, order: item.order }))
            })
        } catch {
            setLocalLinks(links || [])
            toast.error("Failed to reorder links")
        }
    }

    // Image upload mutations
    const generateUploadUrl = useMutation(api.files.generateUploadUrl)
    const saveImageUrl = useMutation(api.files.saveImageUrl)

    // Form states for editing profile
    const [editName, setEditName] = useState("")
    const [editBio, setEditBio] = useState("")
    const [editUsername, setEditUsername] = useState("")
    const [hasInitializedForm, setHasInitializedForm] = useState(false)

    useEffect(() => {
        storeUser()
    }, [storeUser])

    useEffect(() => {
        if (user && !hasInitializedForm) {
            setEditName(user.name || "")
            setEditBio(user.bio || "")
            setEditUsername(user.username || "")
            setHasInitializedForm(true)
        }
    }, [user, hasInitializedForm])

    // Sync form with latest user data only when NOT editing or when starting to edit
    // This prevents background updates (like image storage ID resolving) from wiping current typing
    const startEditing = () => {
        if (user) {
            setEditName(user.name || "")
            setEditBio(user.bio || "")
            setEditUsername(user.username || "")
        }
        setIsEditingProfile(true)
    }

    if (user === undefined) {
        return (
            <div className="flex h-full items-center justify-center text-muted-foreground">
                Loading your dashboard…
            </div>
        )
    }

    const handleUpdateProfile = async () => {
        if (!user) return
        try {
            await updateProfile({
                name: editName,
                bio: editBio,
                username: editUsername,
            })
            setIsEditingProfile(false)
            toast.success("Profile updated!")
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Failed to update profile")
        }
    }

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setCropFile(file)
        setIsCropDialogOpen(true)
        // Reset the input so the same file can be re-selected
        e.target.value = ""
    }

    const handleCroppedUpload = async (croppedDataUrl: string) => {
        setIsCropDialogOpen(false)
        setCropFile(null)
        setIsUploadingImage(true)
        try {
            // Convert data URL to blob
            const res = await fetch(croppedDataUrl)
            const blob = await res.blob()

            const postUrl = await generateUploadUrl()
            const result = await fetch(postUrl, {
                method: "POST",
                headers: { "Content-Type": blob.type },
                body: blob,
            })
            const { storageId } = await result.json()
            await saveImageUrl({ storageId })
            toast.success("Profile photo updated!")
        } catch {
            toast.error("Failed to upload image")
        } finally {
            setIsUploadingImage(false)
        }
    }

    const openEditLink = (link: LinkDoc) => {
        setEditingLink(link)
        setIsEditModalOpen(true)
    }

    const publicUrl = user?.username ? `https://linkroot.space/${user.username}` : undefined

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 p-4 font-outfit md:p-6 lg:flex-row">
            {/* Editor Column */}
            <div className="w-full max-w-2xl flex-1 space-y-8">
                <section className="space-y-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h1 className="text-xl font-semibold tracking-tight">Your page</h1>
                            <p className="text-sm text-muted-foreground">
                                Manage your profile, links and how people see you.
                            </p>
                        </div>
                    </div>

                    {user?.username && (
                        <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-card px-3 py-2.5">
                            <LinkrootGlobe className="size-4 shrink-0 text-muted-foreground" />
                            <span className="min-w-0 flex-1 truncate text-sm font-medium">
                                linkroot.space/{user.username}
                            </span>
                            <CopyButton
                                value={publicUrl ?? ""}
                                label="Copy link"
                                className="h-7 rounded-full px-2.5 text-xs"
                            />
                        </div>
                    )}

                    {user?.usernameAutoGenerated && user?.username && !isEditingProfile && (
                        <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/30 p-4">
                            <Sparkles className="mt-0.5 size-5 shrink-0" />
                            <div className="min-w-0 flex-1 space-y-1">
                                <p className="text-sm font-semibold">Your page is ready to share</p>
                                <p className="text-xs leading-relaxed text-muted-foreground">
                                    We created it from your email so you can share it right away. Make it
                                    yours: pick a username, add a bio and upload a photo.
                                </p>
                                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                                    <Button size="sm" className="rounded-full" onClick={startEditing}>
                                        Personalize page
                                    </Button>
                                    <CopyButton
                                        value={publicUrl ?? ""}
                                        label="Copy link"
                                        className="h-7 rounded-full px-2.5 text-xs"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <Card className="overflow-hidden border-border/60 bg-card shadow-none">
                        <CardContent className="pt-6">
                            {!isEditingProfile ? (
                                <div className="flex flex-col items-center gap-6 sm:flex-row">
                                    <div className="group relative">
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleImageUpload}
                                            className="hidden"
                                            accept="image/*"
                                        />
                                        <Avatar
                                            onClick={() => fileInputRef.current?.click()}
                                            className="relative h-24 w-24 cursor-pointer border-2 border-border transition-colors group-hover:border-foreground/40"
                                        >
                                            <AvatarImage src={user?.image} alt={user?.name || "User"} />
                                            <AvatarFallback className="bg-muted text-2xl text-muted-foreground">
                                                {user?.name?.[0] || user?.email?.[0] || "U"}
                                            </AvatarFallback>
                                            {isUploadingImage && (
                                                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60">
                                                    <Loader2 className="size-6 animate-spin text-white" />
                                                </div>
                                            )}
                                        </Avatar>
                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className="absolute -right-1 -bottom-1 cursor-pointer rounded-full border border-border bg-muted p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            <Camera className="size-3.5" />
                                        </div>
                                    </div>
                                    <div className="w-full min-w-0 flex-1 space-y-4">
                                        <div className="space-y-1.5 text-center sm:text-left">
                                            <h3 className="text-lg font-semibold break-words">
                                                {user?.name || "Add your name"}
                                            </h3>
                                            <p className="text-sm break-words text-muted-foreground">
                                                {user?.bio || "No bio yet. Tell the world about yourself!"}
                                            </p>
                                        </div>
                                        <Button
                                            onClick={startEditing}
                                            variant="outline"
                                            size="sm"
                                            className="w-full rounded-full sm:w-auto"
                                        >
                                            Edit profile
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-5">
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <label className="text-xs font-medium text-muted-foreground">
                                                Display name
                                            </label>
                                            <Input
                                                value={editName}
                                                onChange={(e) => setEditName(e.target.value)}
                                                placeholder="e.g. John Doe"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-medium text-muted-foreground">
                                                Username
                                            </label>
                                            <div className="relative">
                                                <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                                                    linkroot.space/
                                                </span>
                                                <Input
                                                    value={editUsername}
                                                    onChange={(e) => setEditUsername(e.target.value)}
                                                    placeholder="username"
                                                    className="pl-[100px]"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-muted-foreground">Bio</label>
                                        <Textarea
                                            value={editBio}
                                            onChange={(e) => setEditBio(e.target.value)}
                                            placeholder="Building weird and useful stuff."
                                            className="min-h-[100px]"
                                        />
                                    </div>
                                    <div className="flex items-center justify-end gap-2 pt-1">
                                        <Button
                                            variant="ghost"
                                            className="rounded-full"
                                            onClick={() => setIsEditingProfile(false)}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            onClick={handleUpdateProfile}
                                            className="rounded-full px-6"
                                        >
                                            Save changes
                                        </Button>
                                    </div>
                                </div>
                            )}

                            <div className="mt-6 flex items-center justify-between gap-4 border-t border-border/60 pt-4">
                                <div className="space-y-0.5">
                                    <p className="text-sm font-medium">Dither profile photo</p>
                                    <p className="text-xs text-muted-foreground">
                                        A print-style dotted look for your avatar on your public page.
                                    </p>
                                </div>
                                <Switch
                                    checked={user?.ditherAvatar !== false}
                                    onCheckedChange={(checked) => {
                                        updateAvatarEffect({ dither: checked })
                                        toast.success(checked ? "Dither effect on" : "Dither effect off")
                                    }}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-semibold tracking-tight">Links</h2>
                            <p className="text-sm text-muted-foreground">
                                Everything people find when they open your page.
                            </p>
                        </div>
                        <Button
                            onClick={() => setIsAddModalOpen(true)}
                            className="rounded-full"
                        >
                            <Plus className="mr-1.5 size-4" /> Add link
                        </Button>
                    </div>

                    <div className="space-y-3">
                        <DragDropContext onDragEnd={onDragEnd}>
                            <Droppable droppableId="links">
                                {(provided) => (
                                    <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2.5">
                                        {localLinks.map((link, index) => (
                                            <Draggable key={link._id} draggableId={link._id} index={index}>
                                                {(provided, snapshot) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        className={cn(snapshot.isDragging && "relative z-50 scale-[1.02] opacity-80 shadow-xl")}
                                                    >
                                                        <Card className="group border-border/60 bg-card shadow-none transition-colors hover:border-border">
                                                            <CardContent className="flex items-center gap-3 p-3.5">
                                                                <div
                                                                    {...provided.dragHandleProps}
                                                                    className="cursor-grab p-1 text-muted-foreground/60 transition-colors hover:text-foreground active:cursor-grabbing"
                                                                >
                                                                    <GripVertical className="size-4" />
                                                                </div>
                                                                <div className="grid size-8 shrink-0 place-items-center rounded-md border border-border/60 bg-muted/40 text-muted-foreground">
                                                                    {getPlatformIcon(link.url)}
                                                                </div>
                                                                <div className="min-w-0 flex-1">
                                                                    <div className="flex items-center gap-1.5">
                                                                        <span className="truncate text-sm font-semibold">{link.title}</span>
                                                                        <Button
                                                                            variant="ghost"
                                                                            size="icon"
                                                                            className="size-6 text-muted-foreground/60 hover:text-foreground"
                                                                            onClick={() => openEditLink(link)}
                                                                        >
                                                                            <Pencil className="size-3" />
                                                                        </Button>
                                                                    </div>
                                                                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                                        <Link2 className="size-3" />
                                                                        <span className="truncate">{link.url}</span>
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <Switch
                                                                        checked={link.isActive}
                                                                        onCheckedChange={(checked) => toggleLinkMutation({ linkId: link._id, isActive: checked })}
                                                                    />
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon"
                                                                        className="size-8 text-muted-foreground/60 transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                                        onClick={() => deleteLinkMutation({ linkId: link._id })}
                                                                    >
                                                                        <Trash2 className="size-4" />
                                                                    </Button>
                                                                </div>
                                                            </CardContent>
                                                        </Card>
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </DragDropContext>

                        {localLinks.length === 0 && (
                            <div className="rounded-xl border border-dashed border-border bg-muted/10 py-12 text-center">
                                <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-muted">
                                    <Link2 className="size-6 text-muted-foreground" />
                                </div>
                                <div className="space-y-1 px-8">
                                    <p className="font-semibold">Show the world what you do</p>
                                    <p className="text-xs leading-relaxed text-muted-foreground">
                                        Add your first link to start building your Linkroot page.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Premium Branding Toggle */}
                        {localLinks.length > 0 && (
                            <Card className="relative mt-8 overflow-hidden border-border/60 bg-card shadow-none">
                                <CardContent className="flex items-center justify-between gap-4 p-5">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-sm font-semibold">Remove Linkroot branding</h3>
                                            <Badge variant="primary" className="h-4 px-1.5 text-[10px] font-bold uppercase tracking-wider">
                                                Pro
                                            </Badge>
                                        </div>
                                        <p className="text-xs font-medium text-muted-foreground">
                                            Keep your page completely clean and white-labeled.
                                        </p>
                                    </div>
                                    {user?.isPro ? (
                                        <Switch
                                            checked={user?.removeBranding || false}
                                            onCheckedChange={(checked) => {
                                                updateBranding({ removeBranding: checked });
                                                toast.success(checked ? "Linkroot branding removed" : "Linkroot branding enabled");
                                            }}
                                        />
                                    ) : (
                                        <Popover>
                                            <PopoverTrigger render={<div className="inline-block focus:outline-none" />} nativeButton={false}>
                                                <Switch className="pointer-events-none" checked={false} />
                                            </PopoverTrigger>
                                            <PopoverContent className="max-w-[300px] space-y-2 border-border bg-popover text-sm text-popover-foreground shadow-2xl" side="top" sideOffset={12}>
                                                <p className="font-medium">Premium plan</p>
                                                <p className="text-muted-foreground">
                                                    Customizing styling and removing Linkroot branding requires an active Pro subscription. Upgrade to claim full control over your page.
                                                </p>
                                                <p className="flex cursor-pointer items-center space-x-2 pt-2 transition-opacity hover:opacity-80" onClick={() => router.push("/pricing")}>
                                                    <Badge variant="destructive" size="sm">Note!</Badge>
                                                    <span className="text-xs text-muted-foreground underline decoration-border underline-offset-2">Go to Pro tab to upgrade</span>
                                                </p>
                                            </PopoverContent>
                                        </Popover>
                                    )}
                                </CardContent>
                            </Card>
                        )}

                        {localLinks.length > 0 && (
                            <Popover>
                                <PopoverTrigger
                                    nativeButton={false}
                                    render={
                                        <Card className="mt-2.5 cursor-pointer border-border/60 bg-card shadow-none transition-colors hover:border-border focus:outline-none">
                                            <CardContent className="flex items-center justify-between gap-4 p-5">
                                                <div className="space-y-1.5">
                                                    <div className="flex items-center gap-2">
                                                        <Palette className="size-4 text-muted-foreground" />
                                                        <h3 className="text-sm font-semibold">Add a custom theme</h3>
                                                    </div>
                                                    <p className="text-xs font-medium text-muted-foreground">
                                                        Choose a beautiful background pattern for your page.
                                                    </p>
                                                </div>
                                                <div className="rounded-full bg-muted p-2 transition-colors group-hover:bg-foreground group-hover:text-background">
                                                    <Plus className="size-4" />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    }
                                />
                                <PopoverContent className="w-[calc(100vw-2rem)] border-border bg-popover p-6 shadow-2xl sm:w-[500px]" side="right" align="end" sideOffset={20}>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h2 className="text-lg font-bold">Select theme</h2>
                                                <p className="text-xs font-medium text-muted-foreground">Patterns and backgrounds</p>
                                            </div>
                                        </div>
                                        <ThemeSelector
                                            selectedThemeId={user?.theme}
                                            isPro={user?.isPro || false}
                                            onSelect={async (themeId) => {
                                                await updateTheme({ theme: themeId });
                                                toast.success("Theme updated!");
                                            }}
                                        />
                                    </div>
                                </PopoverContent>
                            </Popover>
                        )}
                    </div>
                </section>
            </div>

            {/* Preview Column (Mobile Phone Mockup) */}
            <div className="sticky top-24 hidden h-fit flex-1 justify-center pb-12 xl:flex">
                <div className="relative aspect-[9/19] w-[320px] overflow-hidden rounded-[3.5rem] border-[10px] border-zinc-900 bg-zinc-950 p-4 shadow-[0_0_80px_rgba(0,0,0,0.5)] outline outline-1 outline-zinc-800">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 z-20 flex h-7 w-36 -translate-x-1/2 items-end justify-center rounded-b-[1.5rem] bg-zinc-900 pb-1.5">
                        <div className="h-1 w-10 rounded-full bg-zinc-800" />
                    </div>

                    <div className="dark no-scrollbar relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[2.5rem] bg-black p-2 text-white">
                        <Background themeId={user?.theme} />
                        <div className="relative z-10 flex w-full items-center justify-center">
                            <SocialCard
                                dither={user?.ditherAvatar !== false}
                                className="scale-[0.78] border-none bg-transparent text-white shadow-none dark:bg-transparent"
                                image={user?.image || "https://github.com/shadcn.png"}
                                title={`${(isEditingProfile ? editName : user?.name) || "User"}'s Linkroot`}
                                name={(isEditingProfile ? editName : user?.name) || "Your Name"}
                                pitch={(isEditingProfile ? editBio : user?.bio) || "Your bio will appear here."}
                                buttons={localLinks.filter(l => l.isActive).map(link => ({
                                    label: link.title,
                                    icon: getPlatformIcon(link.url),
                                    link: link.url
                                }))}
                            />
                        </div>

                        {/* Preview Branding Badge */}
                        {!(user?.isPro && user?.removeBranding) && (
                            <div className="pointer-events-none absolute right-0 bottom-10 left-0 z-20 flex scale-[0.65] justify-center opacity-80">
                                <Badge
                                    variant="outline"
                                    className={cn(
                                        "gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-medium tracking-widest uppercase backdrop-blur-sm transition-colors",
                                        (PATTERNS.find(p => p.id === user?.theme) || PATTERNS[0]).isLight
                                            ? "border-zinc-200 bg-white/50 text-zinc-900"
                                            : "border-zinc-800 bg-zinc-950/50 text-zinc-500"
                                    )}
                                >
                                    <svg
                                        width="12"
                                        height="12"
                                        viewBox="0 0 200 200"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="opacity-70"
                                    >
                                        <path d="M65.3404 78.6901C62.42 72.6221 61.118 65.9022 61.5607 59.1826C62.0035 52.4629 64.1761 45.9719 67.8675 40.3396C71.5589 34.7073 76.6438 30.1251 82.6286 27.0377C88.6133 23.9503 95.2946 22.4626 102.024 22.7191C108.753 22.9756 115.302 24.9676 121.034 28.5016C126.767 32.0356 131.488 36.9916 134.74 42.8885C137.992 48.7855 139.664 55.423 139.594 62.1569C139.524 68.8907 137.714 75.4921 134.34 81.3201L102.82 136L112.27 152.37L148.55 89.5301C155.711 76.8108 157.566 61.7803 153.712 47.7018C149.858 33.6233 140.606 21.6332 127.966 14.3345C115.325 7.03585 100.315 5.01775 86.1959 8.71837C72.0763 12.419 59.9862 21.5396 52.5504 34.1001C48.6014 40.8482 46.1424 48.3634 45.3387 56.1406C44.5349 63.9178 45.405 71.777 47.8904 79.1901C50.4182 78.8737 52.963 78.7134 55.5104 78.7101L65.3404 78.6901Z" fill="currentColor" />
                                        <path d="M192.49 110.49C188.573 103.613 183.212 97.6655 176.776 93.0581C170.341 88.4506 162.983 85.2922 155.21 83.8001C154.224 86.1582 153.092 88.4527 151.82 90.6701L146.88 99.2201C153.622 99.6343 160.142 101.79 165.802 105.476C171.462 109.162 176.07 114.254 179.174 120.252C182.279 126.251 183.775 132.953 183.517 139.703C183.258 146.452 181.253 153.02 177.698 158.763C174.143 164.507 169.16 169.23 163.234 172.473C157.308 175.715 150.643 177.365 143.889 177.262C137.135 177.159 130.524 175.306 124.7 171.885C118.876 168.463 114.038 163.59 110.66 157.74L79.1904 103.24H60.3004L96.4804 165.92C97.7245 168.059 99.104 170.117 100.61 172.08L100.91 172.47C106.063 179.103 112.673 184.461 120.228 188.13C127.783 191.8 136.082 193.681 144.48 193.63C154.209 193.629 163.767 191.067 172.192 186.202C180.617 181.337 187.613 174.34 192.478 165.915C197.342 157.489 199.903 147.932 199.904 138.203C199.904 128.474 197.344 118.916 192.48 110.49H192.49Z" fill="currentColor" />
                                        <path d="M88.1504 159.66C84.4914 165.231 79.4675 169.772 73.5571 172.852C67.6467 175.931 61.0463 177.447 54.3844 177.255C47.7225 177.062 41.2207 175.168 35.4979 171.752C29.7751 168.336 25.0218 163.512 21.6904 157.74C18.2632 151.802 16.459 145.067 16.4589 138.21C16.4589 131.354 18.263 124.619 21.6901 118.681C25.1173 112.742 30.0466 107.811 35.9832 104.381C41.9197 100.951 48.6543 99.1434 55.5104 99.1401H118.58L128 82.7801H55.5104C48.1693 82.6815 40.8817 84.0423 34.0707 86.7834C27.2598 89.5245 21.0613 93.5914 15.8351 98.7478C10.6089 103.904 6.45917 110.048 3.62681 116.821C0.794458 123.595 -0.664062 130.863 -0.664062 138.205C-0.664062 145.547 0.794458 152.816 3.62681 159.589C6.45917 166.363 10.6089 172.506 15.8351 177.662C21.0613 182.819 27.2598 186.886 34.0707 189.627C40.8817 192.368 48.1693 193.729 55.5104 193.63C63.4508 193.677 71.3064 191.996 78.5327 188.705C85.7591 185.414 92.1834 180.591 97.3604 174.57C95.7428 172.481 94.2662 170.286 92.9404 168L88.1504 159.66Z" fill="currentColor" />
                                    </svg>
                                    Powered by Linkroot
                                </Badge>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Image Crop Dialog */}
            <Dialog open={isCropDialogOpen} onOpenChange={(open) => {
                if (!open) {
                    setIsCropDialogOpen(false)
                    setCropFile(null)
                }
            }}>
                <DialogContent className="border-border bg-popover sm:max-w-md" showCloseButton={false}>
                    <DialogHeader>
                        <DialogTitle className="font-outfit">Crop profile photo</DialogTitle>
                        <DialogDescription className="font-outfit text-muted-foreground">
                            Drag to reposition. Your photo will be cropped to a circle.
                        </DialogDescription>
                    </DialogHeader>
                    {cropFile && (
                        <ImageCrop
                            file={cropFile}
                            aspect={1}
                            circularCrop
                            onCrop={handleCroppedUpload}
                        >
                            <div className="flex justify-center py-2">
                                <ImageCropContent className="max-h-[350px] overflow-hidden rounded-lg" />
                            </div>
                            <DialogFooter className="gap-2 sm:gap-0">
                                <Button
                                    variant="ghost"
                                    onClick={() => {
                                        setIsCropDialogOpen(false)
                                        setCropFile(null)
                                    }}
                                    className="font-outfit rounded-full"
                                >
                                    Cancel
                                </Button>
                                <ImageCropApply asChild>
                                    <Button className="font-outfit rounded-full px-6">
                                        <Crop className="mr-2 size-4" />
                                        Crop & upload
                                    </Button>
                                </ImageCropApply>
                            </DialogFooter>
                        </ImageCrop>
                    )}
                </DialogContent>
            </Dialog>

            <EditLinkModal
                isOpen={isEditModalOpen}
                onClose={() => {
                    setIsEditModalOpen(false)
                    setEditingLink(null)
                }}
                link={editingLink}
                onUpdate={async (linkId, updates) => {
                    await updateLinkMutation({ linkId, ...updates })
                    toast.success("Link updated!")
                }}
            />

            <AddLinkModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={(newLink: { title: string; url: string; platform: string }) => {
                    if (user?._id) {
                        addLink({
                            userId: user._id,
                            title: newLink.title,
                            url: newLink.url,
                            platform: newLink.platform,
                        }).then(() => {
                            toast.success("Link added!")
                        })
                    } else {
                        toast.error("User not initialized. Please try again in a moment.")
                    }
                    setIsAddModalOpen(false)
                }}
            />
        </div>
    )
}
