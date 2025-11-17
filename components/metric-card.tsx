import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string
  trend: string
  icon: LucideIcon
  trendUp: boolean
}

export function MetricCard({ title, value, trend, icon: Icon, trendUp }: MetricCardProps) {
  return (
    <Card className="border-border" style={{ height: "150px", backgroundColor: "#E7E7E7" }}>
      <CardContent >
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
          </div>
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-1">
          <span className={cn("text-sm font-medium", trendUp ? "text-green-500" : "text-red-500")}>{trend}</span>
          <span className="text-xs text-muted-foreground">vs. semana anterior</span>
        </div>
      </CardContent>
    </Card>
  )
}
