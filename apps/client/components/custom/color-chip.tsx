import { useState } from "react"
import { cn } from "@/lib/utils"

interface ColorChipProps {
  hex: string
  label?: string
  className?: string
  size?: "sm" | "md" | "lg"
}

export function ColorChip({ hex, label, className, size = "md" }: ColorChipProps) {
  const [copied, setCopied] = useState(false)

  const sizeClasses = {
    sm: "h-12 w-12 text-xs",
    md: "h-16 w-16 text-sm",
    lg: "h-20 w-20 text-base",
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(hex)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (error) {
      console.error("Failed to copy color:", error)
    }
  }

  return (
    <button
      type="button"
      className={cn(
        "group relative flex flex-col items-center justify-center gap-2 rounded-lg border shadow-sm transition-all hover:scale-105 hover:shadow-md active:scale-95",
        sizeClasses[size],
        className
      )}
      style={{ backgroundColor: hex }}
      onClick={handleCopy}
      aria-label={`Copy color ${hex}`}
    >
      <span
        className={cn(
          "max-w-full truncate font-mono font-medium opacity-90 transition-opacity group-hover:opacity-100",
          label ? "text-xs" : ""
        )}
      >
        {label || hex}
      </span>
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center rounded-lg bg-black/60 text-white transition-opacity",
          copied ? "opacity-100" : "opacity-0"
        )}
      >
        <span className="text-sm font-medium">Copied!</span>
      </div>
    </button>
  )
}
