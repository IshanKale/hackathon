"use client"

import { WifiOff, Download } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"

export function OfflineBadge() {
  const { t } = useLanguage()
  return (
    <Badge variant="secondary" className="gap-1 text-xs bg-success/15 text-success border-success/20">
      <Download className="h-3 w-3" />
      {t("offlineAvailable")}
    </Badge>
  )
}

export function OfflineIndicator() {
  return (
    <Badge variant="outline" className="gap-1 text-xs">
      <WifiOff className="h-3 w-3" />
      Offline Ready
    </Badge>
  )
}
