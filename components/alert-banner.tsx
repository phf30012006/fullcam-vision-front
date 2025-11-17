import { AlertCircle, Flame } from "lucide-react"
import { cn } from "@/lib/utils"

interface AlertBannerProps {
  type: "warning" | "danger"
  title: string
  message: string
}

export function AlertBanner({ type, title, message }: AlertBannerProps) {
  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        type === "warning" && "bg-amber-500/10 border-amber-500/50",
        type === "danger" && "bg-red-500/10 border-red-500/50",
      )}
    >
      <div className="flex gap-3">
        <div
          className={cn(
            "flex-shrink-0 mt-0.5",
            type === "warning" && "text-amber-500",
            type === "danger" && "text-red-500",
          )}
        >
          {type === "warning" ? <AlertCircle className="w-5 h-5" /> : <Flame className="w-5 h-5" />}
        </div>
        <div className="flex-1 space-y-1">
          <h3
            className={cn("font-semibold", type === "warning" && "text-amber-500", type === "danger" && "text-red-500")}
          >
            {title}
          </h3>
          <p className="text-sm text-foreground/90">{message}</p>
        </div>
      </div>
    </div>
  )
}
