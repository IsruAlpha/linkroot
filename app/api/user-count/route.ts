import { NextResponse } from "next/server";
import { WorkOS } from "@workos-inc/node";

/**
 * Total accounts, straight from WorkOS (the source of truth for sign-ups).
 * Paginated because the API returns pages, then cached in memory so the
 * landing page doesn't hit WorkOS on every visit.
 */
const TTL_MS = 10 * 60 * 1000;
let cache: { count: number; at: number } | null = null;

export async function GET() {
	if (cache && Date.now() - cache.at < TTL_MS) {
		return NextResponse.json({ count: cache.count });
	}

	const apiKey = process.env.WORKOS_API_KEY;
	if (!apiKey) {
		return NextResponse.json({ count: null });
	}

	try {
		const workos = new WorkOS(apiKey);
		let after: string | null | undefined = undefined;
		let count = 0;

		do {
			const page = await workos.userManagement.listUsers({ limit: 100, after });
			count += page.data.length;
			after = page.listMetadata.after;
		} while (after);

		cache = { count, at: Date.now() };
		return NextResponse.json({ count });
	} catch {
		return NextResponse.json({ count: null });
	}
}
