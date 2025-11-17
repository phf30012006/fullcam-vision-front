import { Search, Bell, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface TopBarProps {
  breadcrumbs: string[]
  title: string
}

export function TopBar({ breadcrumbs, title }: TopBarProps) {
  return (
    <header className="border-b border-border bg-card">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4 flex-1">
          <nav className="text-sm text-muted-foreground">{breadcrumbs.join(" / ")}</nav>
        </div>

        <h2 className="text-lg font-semibold hidden md:block">{title}</h2>

        <div className="flex items-center gap-3 flex-1 justify-end">
          <div className="relative hidden sm:block w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input type="search" placeholder="Buscar..." className="pl-9 bg-background border-border" />
          </div>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
          </Button>
          <Button variant="ghost" size="icon">
            <User className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
