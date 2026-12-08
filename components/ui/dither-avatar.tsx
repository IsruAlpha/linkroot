"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ditherImage, resolveColor } from "@/lib/dither";
import { cn } from "@/lib/utils";

type DitherAvatarProps = {
	/** Image URL. Must allow CORS for the dither to run; otherwise the plain image is shown. */
	src: string;
	alt: string;
	className?: string;
	/** Draw the dither. When false the plain photo is shown. */
	dither?: boolean;
	/** Resolution of the dither, in cells across. Higher keeps more detail. */
	cell?: number;
	method?: "atkinson" | "bayer4" | "bayer8" | "blue-noise" | "floyd-steinberg" | "sierra-lite";
};

/**
 * Dithered results are shared between instances: the card swaps between a
 * large and a small avatar on hover, and the incoming one must paint the
 * finished dither before the browser repaints, or the photo flashes.
 */
const ditherCache = new Map<string, ImageData>();

function paint(canvas: HTMLCanvasElement | null, output: ImageData) {
	if (!canvas) return;
	if (canvas.width !== output.width) canvas.width = output.width;
	if (canvas.height !== output.height) canvas.height = output.height;
	canvas.getContext("2d")?.putImageData(output, 0, 0);
}

/**
 * A profile photo redrawn as a dither on the dithercn engine. Falls back to the
 * untouched image while loading, or when the image cannot be read (no CORS).
 */
export function DitherAvatar({ src, alt, className, dither = true, cell = 64, method = "atkinson" }: DitherAvatarProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [failed, setFailed] = useState(false);

	useLayoutEffect(() => {
		let cancelled = false;
		setFailed(false);
		if (!dither) return;

		const key = `${src}|${cell}|${method}`;
		const cached = ditherCache.get(key);
		if (cached) {
			// Synchronous: the dither is on screen before this frame paints.
			paint(canvasRef.current, cached);
			return;
		}

		const image = new window.Image();
		image.crossOrigin = "anonymous";
		image.referrerPolicy = "no-referrer";
		image.decoding = "async";

		image.onload = () => {
			if (cancelled) return;
			try {
				const side = Math.min(image.naturalWidth, image.naturalHeight);
				if (!side) throw new Error("empty image");
				const sx = (image.naturalWidth - side) / 2;
				const sy = (image.naturalHeight - side) / 2;

				const scratch = document.createElement("canvas");
				scratch.width = cell;
				scratch.height = cell;
				const context = scratch.getContext("2d", { willReadFrequently: true });
				if (!context) throw new Error("no 2d context");
				context.imageSmoothingQuality = "high";
				context.drawImage(image, sx, sy, side, side, 0, 0, cell, cell);

				const pixels = context.getImageData(0, 0, cell, cell);
				const source = pixels.data;

				// Normalize luminance so a pale photo and a dark one both dither
				// with the full tonal range instead of collapsing to one tone.
				const tones = new Float32Array(cell * cell);
				let low = 255;
				let high = 0;
				// Average colour, weighted towards saturated pixels so a grey
				// backdrop does not wash out the subject's own hue.
				let red = 0;
				let green = 0;
				let blue = 0;
				let weight = 0;
				for (let index = 0, pixel = 0; index < source.length; index += 4, pixel += 1) {
					const r = source[index] ?? 0;
					const g = source[index + 1] ?? 0;
					const b = source[index + 2] ?? 0;
					const tone = 0.2126 * r + 0.7152 * g + 0.0722 * b;
					tones[pixel] = tone;
					if (tone < low) low = tone;
					if (tone > high) high = tone;
					const max = Math.max(r, g, b);
					const min = Math.min(r, g, b);
					const w = 0.2 + (max > 0 ? (max - min) / max : 0);
					red += r * w;
					green += g * w;
					blue += b * w;
					weight += w;
				}
				const range = Math.max(1, high - low);
				const normalized = new Uint8ClampedArray(source.length);
				for (let pixel = 0; pixel < tones.length; pixel += 1) {
					const value = Math.round((((tones[pixel] ?? 0) - low) / range) * 255);
					const index = pixel * 4;
					normalized[index] = value;
					normalized[index + 1] = value;
					normalized[index + 2] = value;
					normalized[index + 3] = 255;
				}

				// A duotone drawn from the photo's own hue: dark tinted paper, the
				// colour itself in the mids, and a warm-light ink. Neutral photos
				// keep the plain theme greys.
				const [hue, saturation] = rgbToHsl(red / weight / 255, green / weight / 255, blue / weight / 255);
				const colored = saturation > 0.08;
				const sat = Math.min(0.8, Math.max(saturation, 0.3));
				const paper = colored ? hslToRgb(hue, sat * 0.6, 0.12) : resolveColor("--background");
				const mid = colored ? hslToRgb(hue, sat, 0.5) : resolveColor("--muted-foreground");
				const ink = colored ? hslToRgb(hue, sat * 0.65, 0.9) : resolveColor("--foreground");

				const output = ditherImage(
					{ data: normalized, width: cell, height: cell },
					{
						method,
						threshold: 0.5,
						palette: [
							[paper[0], paper[1], paper[2]],
							[mid[0], mid[1], mid[2]],
							[ink[0], ink[1], ink[2]],
						],
					}
				);

				const canvas = canvasRef.current;
				if (!canvas || cancelled) return;
				ditherCache.set(key, output);
				paint(canvas, output);
			} catch {
				if (!cancelled) setFailed(true);
			}
		};
		image.onerror = () => {
			if (!cancelled) setFailed(true);
		};

		image.src = src;

		return () => {
			cancelled = true;
		};
	}, [src, cell, method, dither]);

	return (
		<span className={cn("relative block h-full w-full overflow-hidden", className)}>
			{/* The plain photo shows instantly and stays as the fallback. */}
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img src={src} alt={failed || !dither ? alt : ""} className="h-full w-full object-cover" />
			{dither && !failed && (
				<canvas
					ref={canvasRef}
					role="img"
					aria-label={alt}
					className="absolute inset-0 h-full w-full [image-rendering:pixelated]"
				/>
			)}
		</span>
	);
}

/** RGB in [0, 1] to HSL, hue in turns [0, 1). */
function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const lightness = (max + min) / 2;
	if (max === min) return [0, 0, lightness];
	const delta = max - min;
	const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
	let hue: number;
	if (max === r) hue = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
	else if (max === g) hue = ((b - r) / delta + 2) / 6;
	else hue = ((r - g) / delta + 4) / 6;
	return [hue, saturation, lightness];
}

/** HSL (hue in turns) back to RGB in [0, 1]. */
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
	if (s === 0) return [l, l, l];
	const channel = (p: number, q: number, t: number) => {
		let value = t;
		if (value < 0) value += 1;
		if (value > 1) value -= 1;
		if (value < 1 / 6) return p + (q - p) * 6 * value;
		if (value < 1 / 2) return q;
		if (value < 2 / 3) return p + (q - p) * (2 / 3 - value) * 6;
		return p;
	};
	const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
	const p = 2 * l - q;
	return [channel(p, q, h + 1 / 3), channel(p, q, h), channel(p, q, h - 1 / 3)];
}
