"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, CartesianGrid } from "recharts"

const data = [
  { name: "Alerta de Fogo", value: 2, color: "#1f2937" },
  { name: "Atividade Suspeita", value: 7, color: "#6b7280" },
  { name: "Item em local inadequado", value: 8, color: "#1f2937" },
  { name: "Fumaça", value: 10, color: "#6b7280" },
  { name: "Atividade não registrada", value: 12, color: "#9ca3af" },
  { name: "EPI", value: 15, color: "#d7261e" },
]

export function AlertBarChart() {
  return (
    <Card className="bg-white border-gray-200">
      <CardHeader>
        <CardTitle className="text-base font-semibold text-gray-900">Alertas Mais Comuns</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[176px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -30, bottom: -30 }}>

              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />

              <XAxis
                dataKey="name"
                angle={0}
                textAnchor="middle"
                height={80}
                tick={{ fontSize: 11, fill: "#6b7280" }}
                axisLine={{ stroke: "#e5e7eb" }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 15]}
                ticks={[0, 5, 10, 15]}
                tick={{ fontSize: 11, fill: "#6b7280" }}
                axisLine={false}
                tickLine={false}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={16}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
