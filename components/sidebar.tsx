"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Bell,
  Users,
  FileBarChart,
  Shield,
  User,
  Database,
  FileStack,
  Megaphone,
  Building2,
  List,
} from "lucide-react"

const navigation = [
  {
    title: "Dashboards",
    items: [
      { name: "Visão geral", href: "/", icon: LayoutDashboard },
      { name: "Relatórios", href: "/relatorios", icon: FileText },
    ],
  },
  {
    title: "Alertas",
    items: [
      { name: "Lista de Avisos", href: "/alerts", icon: List },
      { name: "Análise", href: "/alert/1", icon: Bell },
      { name: "Cadastro", href: "/cadastro", icon: Users },
      { name: "Relatórios", href: "/alertas-relatorios", icon: FileBarChart },
      { name: "Área Fiscal", href: "/area-fiscal", icon: Shield },
    ],
  },
  {
    title: "Páginas",
    items: [
      { name: "Perfil de Usuário", href: "/perfil", icon: User },
      { name: "Dados Pessoais", href: "/dados", icon: Database },
      { name: "Documentos", href: "/documentos", icon: FileStack },
      { name: "Campanhas", href: "/campanhas", icon: Megaphone },
    ],
  },
  {
    title: "",
    items: [{ name: "Corporativo", href: "/corporativo", icon: Building2 }],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-primary flex-shrink-0 overflow-y-auto">
      <div className="p-6">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold text-white">
            FullCam
            <br />
            Vision
          </h1>
        </Link>
      </div>

      <nav className="px-3 pb-6 space-y-6">
        {navigation.map((section, idx) => (
          <div key={idx}>
            {section.title && (
              <h2 className="px-3 mb-2 text-xs font-semibold text-white/60 uppercase tracking-wider">
                {section.title}
              </h2>
            )}
            <ul className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                        isActive ? "bg-white text-primary" : "text-white hover:bg-white/10",
                      )}
                    >
                      <item.icon className="w-4 h-4 flex-shrink-0" />
                      <span className="text-balance">{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
