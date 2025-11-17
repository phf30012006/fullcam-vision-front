"use client"

import { Play } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface VideoPreviewProps {
  thumbnailUrl: string
  cameraId: string
  location: string
}

export function VideoPreview({ thumbnailUrl, cameraId, location }: VideoPreviewProps) {
  return (
    <Card className="bg-card border-border overflow-hidden">
      <CardContent className="p-0">
        <div className="relative aspect-video bg-black group cursor-pointer">
          <img src={thumbnailUrl || "/placeholder.svg"} alt="Video preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white ml-1" fill="white" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 bg-black/80 px-3 py-1.5 rounded text-sm">
            <span className="text-white font-medium">Câmera {cameraId}</span>
            <span className="text-white/70 ml-2">• {location}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
