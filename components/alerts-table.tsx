"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, CheckCircle } from "lucide-react"

type AlertStatus = "Aberto" | "Avaliado" | "Rejeitado"

interface Alert {
  id: string
  nome: string
  lugar: string
  categoria: string
  horario: string
  status: AlertStatus
}

const mockAlerts: Alert[] = [
  {
    id: "1",
    nome: "Alerta de Fogo",
    lugar: "Câmera 32 - Área Norte",
    categoria: "Incêndio",
    horario: "2h30 - 10/01/2025",
    status: "Aberto",
  },
  {
    id: "2",
    nome: "Atividade Suspeita",
    lugar: "Câmera 15 - Entrada Principal",
    categoria: "Segurança",
    horario: "23h45 - 09/01/2025",
    status: "Aberto",
  },
  {
    id: "3",
    nome: "Falta de EPI",
    lugar: "Câmera 08 - Setor de Produção",
    categoria: "Segurança do Trabalho",
    horario: "14h20 - 09/01/2025",
    status: "Avaliado",
  },
  {
    id: "4",
    nome: "Atividade não registrada",
    lugar: "Câmera 22 - Depósito",
    categoria: "Operacional",
    horario: "18h10 - 09/01/2025",
    status: "Aberto",
  },
  {
    id: "5",
    nome: "Acesso não autorizado",
    lugar: "Câmera 05 - Área Restrita",
    categoria: "Segurança",
    horario: "03h15 - 09/01/2025",
    status: "Rejeitado",
  },
  {
    id: "6",
    nome: "Falta de EPI",
    lugar: "Câmera 12 - Linha de Montagem",
    categoria: "Segurança do Trabalho",
    horario: "09h30 - 08/01/2025",
    status: "Avaliado",
  },
  {
    id: "7",
    nome: "Comportamento Anormal",
    lugar: "Câmera 19 - Estacionamento",
    categoria: "Segurança",
    horario: "22h05 - 08/01/2025",
    status: "Aberto",
  },
  {
    id: "8",
    nome: "Obstrução de Saída",
    lugar: "Câmera 28 - Corredor B",
    categoria: "Segurança",
    horario: "16h40 - 08/01/2025",
    status: "Avaliado",
  },
]

const getStatusColor = (status: AlertStatus) => {
  switch (status) {
    case "Aberto":
      return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
    case "Avaliado":
      return "bg-green-500/10 text-green-500 border-green-500/20"
    case "Rejeitado":
      return "bg-red-500/10 text-red-500 border-red-500/20"
  }
}

export function AlertsTable() {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Nome
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Lugar
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Categoria
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Horário
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockAlerts.map((alert) => (
              <tr key={alert.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">{alert.nome}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-muted-foreground">{alert.lugar}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-muted-foreground">{alert.categoria}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-muted-foreground">{alert.horario}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant="outline" className={getStatusColor(alert.status)}>
                    {alert.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button asChild variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Link href={`/alert/${alert.id}`}>
                        <Eye className="w-4 h-4" />
                        Ver
                      </Link>
                    </Button>
                    {alert.status === "Aberto" && (
                      <Button asChild variant="outline" size="sm" className="gap-2 bg-transparent hover:bg-primary">
                        <Link href={`/alert/${alert.id}`}>
                          <CheckCircle className="w-4 h-4" />
                          Avaliar
                        </Link>
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
