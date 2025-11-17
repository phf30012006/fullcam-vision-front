import { Sidebar } from "@/components/sidebar"
import { TopBar } from "@/components/top-bar"
import { MetricCard } from "@/components/metric-card"
import { AlertBanner } from "@/components/alert-banner"
import { NotificationChart } from "@/components/notification-chart"
import { AlertBarChart } from "@/components/alert-bar-chart"
import { Shield, AlertTriangle, Activity, Flame } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar breadcrumbs={["Dashboards", "Visão geral"]} title="FullCam Vision" />

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              <MetricCard title="Alertas EPI" value="54" trend="+10%" icon={Shield} trendUp={true} />
              <MetricCard title="Atividade não registrada" value="21" trend="+15%" icon={Activity} trendUp={true} />
              <MetricCard title="Atividade suspeita" value="5" trend="-54%" icon={AlertTriangle} trendUp={false} />
              <MetricCard title="Alerta de Fogo" value="2" trend="+48%" icon={Flame} trendUp={true} />
            </div>

            {/* Alert Banner */}
            <AlertBanner
              type="warning"
              title="Mensagem de Alerta"
              message="Alerta de atividade suspeita analisada e não verificada. Assim que possível, verifique o alerta."
            />

            {/* Charts Grid */}
            <div className="grid grid-cols-1 gap-6">
              <NotificationChart />
              <AlertBarChart />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
