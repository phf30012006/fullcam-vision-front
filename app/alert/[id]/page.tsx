import { Sidebar } from "@/components/sidebar"
import { TopBar } from "@/components/top-bar"
import { AlertBanner } from "@/components/alert-banner"
import { VideoPreview } from "@/components/video-preview"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function AlertDetailPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar breadcrumbs={["Alertas", "Análise"]} title="FullCam Vision" />

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Fire Alert Banner */}
            <AlertBanner
              type="danger"
              title="Alerta de Fogo"
              message="O alerta foi registrado às 2h30 da manhã de domingo, na câmera 32, área norte."
            />

            {/* Video Preview */}
            <VideoPreview
              thumbnailUrl="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FullCam_Vision-kdNX49YSnAhc7ojiGbyMPRWCRQsRvT.png"
              cameraId="32"
              location="Área Norte"
            />

            {/* Justification Form */}
            <div className="bg-card border border-border rounded-lg p-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="justification" className="text-base font-medium">
                  Justificativa
                </Label>
                <Textarea
                  id="justification"
                  placeholder="Fale um pouco sobre seus produtos ou serviços"
                  className="min-h-[120px] bg-background border-border resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  variant="outline"
                  className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                >
                  REJEITADO
                </Button>
                <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">APROVADO</Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
