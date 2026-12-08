"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCopyFeedback, type CopyFeedbackState } from "@/hooks/use-copy-feedback";
import { cn } from "@/lib/utils";

export interface CopyButtonProps {
  value: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
  variant?: "outline" | "plain";
  disabled?: boolean;
  onCopied?: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;
const instant = { duration: 0 } as const;
/** Icons settle on a short critically damped spring; nothing overshoots. */
const settle = { type: "spring", stiffness: 420, damping: 32, mass: 0.8 } as const;

const iconMotion = {
  initial: { opacity: 0, scale: 0.7 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.7, transition: { duration: 0.1, ease } },
  transition: { ...settle, opacity: { duration: 0.1, ease } },
};
const iconReduced = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0, transition: instant },
  transition: instant,
};

function CopyIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="12" height="12" rx="2.5" />
      <path d="M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" />
    </svg>
  );
}

/**
 * The glyph a copy control shows: the copy icon at rest; on success it fades and a tick is drawn in its place, on
 * failure a short alert mark. `pulse` redraws the tick when the same value is copied twice.
 */
export function CopyGlyph({
  state,
  pulse = 0,
  size = 16,
  reduced = false,
}: {
  state: CopyFeedbackState;
  pulse?: number;
  size?: number;
  reduced?: boolean;
}) {
  const motionProps = reduced ? iconReduced : iconMotion;
  const key = state === "copied" ? `copied-${pulse}` : state;
  return (
    <span
      className={cn(
        "relative grid flex-none place-items-center text-inherit transition-colors",
        state === "copied" && "text-emerald-400",
        state === "error" && "text-destructive"
      )}
      style={{ width: size, height: size }}
      data-state={state}
      aria-hidden="true"
    >
      <AnimatePresence initial={false}>
        <motion.span key={key} className="grid place-items-center [grid-area:1/1]" {...motionProps}>
          {state === "copied" ? (
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.path
                d="M5 12.5l4.5 4.5L19 7.5"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={reduced ? instant : { duration: 0.26, ease, delay: 0.06 }}
              />
            </svg>
          ) : state === "error" ? (
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5v5" />
              <path d="M12 16.2h.01" />
            </svg>
          ) : (
            <CopyIcon size={size} />
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function CopyButton({
  value,
  label = "Copy",
  className,
  iconOnly = false,
  variant = "outline",
  disabled,
  onCopied,
}: CopyButtonProps) {
  const { state, copy } = useCopyFeedback(1800);
  const reduced = useReducedMotion() ?? false;
  const [pulse, setPulse] = useState(0);
  const text = state === "copied" ? "Copied" : state === "error" ? "Failed" : label;

  async function handleCopy() {
    if (await copy(value)) {
      setPulse((count) => count + 1);
      // Light haptic tick where the platform supports it.
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate?.(8);
      }
      onCopied?.();
    }
  }

  const words = reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0, transition: instant },
        transition: instant,
      }
    : {
        initial: { opacity: 0, y: 3 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -3, transition: { duration: 0.1, ease } },
        transition: { duration: 0.16, ease, delay: 0.04 },
      };

  return (
    <>
      <motion.button
        type="button"
        className={cn(
          "inline-flex h-8 w-max max-w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-background px-3 text-sm font-medium leading-none text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50",
          iconOnly && "w-8 px-0",
          variant === "plain" && "border-transparent bg-transparent text-muted-foreground hover:bg-transparent hover:text-foreground",
          className
        )}
        onClick={() => void handleCopy()}
        aria-label={label}
        data-copy-state={state}
        disabled={disabled}
        whileTap={disabled || reduced ? undefined : { scale: 0.97 }}
        transition={settle}
      >
        <CopyGlyph state={state} pulse={pulse} reduced={reduced} />
        {/* The label keeps the width of its longest word, so the button never resizes and nothing around it moves. */}
        {!iconOnly && (
          <span className="inline-grid min-w-0 items-center justify-items-center whitespace-nowrap" aria-hidden="true">
            {[label, "Copied", "Failed"].map((word) => (
              <span key={word} className="invisible [grid-area:1/1] py-0.5 whitespace-nowrap">
                {word}
              </span>
            ))}
            <AnimatePresence initial={false}>
              <motion.span key={text} className="block [grid-area:1/1] whitespace-nowrap" {...words}>
                {text}
              </motion.span>
            </AnimatePresence>
          </span>
        )}
      </motion.button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "idle" ? "" : state === "error" ? `${label}: Could not copy` : `${label}: Copied`}
      </span>
    </>
  );
}
