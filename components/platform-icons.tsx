"use client"

import { useSyncExternalStore, useState } from "react"
import { Globe } from "lucide-react"
import { XDark } from "@/components/ui/svgs/xDark"
import { GithubDark } from "@/components/ui/svgs/githubDark"
import { Linkedin } from "@/components/ui/svgs/linkedin"
import { InstagramIcon } from "@/components/ui/svgs/instagramIcon"
import { Youtube } from "@/components/ui/svgs/youtube"
import { Telegram } from "@/components/ui/svgs/telegram"
import { FacebookIcon } from "@/components/ui/svgs/facebookIcon"
import { WhatsappIcon } from "@/components/ui/svgs/whatsappIcon"
import { TiktokIconDark } from "@/components/ui/svgs/tiktokIconDark"
import { Discord } from "@/components/ui/svgs/discord"
import { Spotify } from "@/components/ui/svgs/spotify"
import { Pinterest } from "@/components/ui/svgs/pinterest"
import { Reddit } from "@/components/ui/svgs/reddit"
import { Twitch } from "@/components/ui/svgs/twitch"
import { Snapchat } from "@/components/ui/svgs/snapchat"

const iconProps = {
    className: "size-4",
    "aria-hidden": true,
} as const

function hostOf(url: string) {
    try {
        const host = new URL(url.startsWith("http") ? url : `https://${url}`).hostname
        // Only real hostnames get a favicon request.
        return /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(host) ? host : undefined
    } catch {
        return undefined
    }
}

/**
 * For links that aren't a known platform: show the site's own favicon, so a
 * portfolio or product link looks like itself. Falls back to a favicon
 * service and finally to the globe.
 */
function FaviconIcon({ url }: { url: string }) {
    const host = hostOf(url)
    const [attempt, setAttempt] = useState(0)
    // The favicon is requested after hydration, so the server and first client
    // render agree (both show the globe) and a fast image error can't cause a
    // hydration mismatch. useSyncExternalStore is React's blessed "is this
    // hydrated yet" check and avoids a setState-in-effect cascade.
    const mounted = useSyncExternalStore(
        () => () => {},
        () => true,
        () => false
    )

    if (!host || !mounted || attempt >= 2) return <Globe className="size-4" />

    const sources = [
        `https://${host}/favicon.ico`,
        `https://www.google.com/s2/favicons?sz=64&domain=${host}`,
    ]

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            key={attempt}
            src={sources[attempt]}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="size-4 rounded-[3px] object-contain"
            onError={() => setAttempt((current) => current + 1)}
        />
    )
}

export function getPlatformIcon(url: string = "") {
    const lowerUrl = url.toLowerCase()

    if (lowerUrl.includes("x.com") || lowerUrl.includes("twitter.com")) return <XDark {...iconProps} />
    if (lowerUrl.includes("github.com")) return <GithubDark {...iconProps} />
    if (lowerUrl.includes("linkedin.com")) return <Linkedin {...iconProps} />
    if (lowerUrl.includes("instagram.com")) return <InstagramIcon {...iconProps} />
    if (lowerUrl.includes("youtube.com") || lowerUrl.includes("youtu.be")) return <Youtube {...iconProps} />
    if (lowerUrl.includes("t.me") || lowerUrl.includes("telegram")) return <Telegram {...iconProps} />
    if (lowerUrl.includes("facebook.com")) return <FacebookIcon {...iconProps} />
    if (lowerUrl.includes("whats.app") || lowerUrl.includes("whatsapp")) return <WhatsappIcon {...iconProps} />
    if (lowerUrl.includes("tiktok.com")) return <TiktokIconDark {...iconProps} />
    if (lowerUrl.includes("discord")) return <Discord {...iconProps} />
    if (lowerUrl.includes("spotify.com")) return <Spotify {...iconProps} />
    if (lowerUrl.includes("pinterest.com")) return <Pinterest {...iconProps} />
    if (lowerUrl.includes("reddit.com")) return <Reddit {...iconProps} />
    if (lowerUrl.includes("twitch.tv")) return <Twitch {...iconProps} />
    if (lowerUrl.includes("snapchat.com")) return <Snapchat {...iconProps} fill="currentColor" />

    return <FaviconIcon url={url} />
}

export function detectPlatform(url: string = ""): string {
    const lowerUrl = url.toLowerCase()
    if (lowerUrl.includes("x.com") || lowerUrl.includes("twitter.com")) return "x"
    if (lowerUrl.includes("github.com")) return "github"
    if (lowerUrl.includes("linkedin.com")) return "linkedin"
    if (lowerUrl.includes("instagram.com")) return "instagram"
    if (lowerUrl.includes("youtube.com")) return "youtube"
    if (lowerUrl.includes("t.me") || lowerUrl.includes("telegram")) return "telegram"
    if (lowerUrl.includes("tiktok.com")) return "tiktok"
    return "website"
}
