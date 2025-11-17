import { Sidebar } from "@/components/sidebar"
import { TopBar } from "@/components/top-bar"
import { AlertsTable } from "@/components/alerts-table"

export default function AlertsListPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar breadcrumbs={["Alertas", "Lista de Avisos"]} title="FullCam Vision" />

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Lista de Avisos</h2>
                <p className="text-sm text-muted-foreground mt-1">Gerencie e avalie todos os alertas do sistema</p>
              </div>
            </div>

            <AlertsTable />
          </div>
        </main>
      </div>
    </div>
  )
}
