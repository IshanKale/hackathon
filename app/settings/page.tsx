"use client"

import { useState } from "react"
import { Header } from "@/components/shared/header"
import { BottomNav } from "@/components/shared/bottom-nav"
import { useLanguage, type Language } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "next-themes"
import {
  Globe,
  Wifi,
  Video,
  HardDrive,
  Moon,
  Sun,
  Trash2,
  Info,
} from "lucide-react"

export default function SettingsPage() {
  const { t, language, setLanguage } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [dataSaver, setDataSaver] = useState(true)
  const [videoQuality, setVideoQuality] = useState("144p")

  const storageUsed = 156 // MB
  const storageTotal = 500 // MB
  const storagePercent = Math.round((storageUsed / storageTotal) * 100)

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header showBack backHref="/dashboard" />
      <main className="mx-auto max-w-5xl px-4 py-5">
        <h1 className="text-xl font-bold text-foreground mb-5">{t("settings")}</h1>

        {/* Language Selection */}
        <Card className="mb-4 border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Globe className="h-4 w-4 text-primary" />
              {t("language")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <RadioGroup value={language} onValueChange={(v) => setLanguage(v as Language)}>
              <div className="flex items-center gap-3 py-2">
                <RadioGroupItem value="en" id="lang-en" />
                <Label htmlFor="lang-en" className="flex-1 text-sm cursor-pointer">English</Label>
              </div>
              <Separator />
              <div className="flex items-center gap-3 py-2">
                <RadioGroupItem value="hi" id="lang-hi" />
                <Label htmlFor="lang-hi" className="flex-1 text-sm cursor-pointer">
                  हिंदी <span className="text-muted-foreground">(Hindi)</span>
                </Label>
              </div>
              <Separator />
              <div className="flex items-center gap-3 py-2">
                <RadioGroupItem value="pa" id="lang-pa" />
                <Label htmlFor="lang-pa" className="flex-1 text-sm cursor-pointer">
                  ਪੰਜਾਬੀ <span className="text-muted-foreground">(Punjabi)</span>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Data Saver */}
        <Card className="mb-4 border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10">
                  <Wifi className="h-4 w-4 text-success" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t("dataSaver")}</p>
                  <p className="text-[10px] text-muted-foreground">Reduces data usage by up to 70%</p>
                </div>
              </div>
              <Switch checked={dataSaver} onCheckedChange={setDataSaver} />
            </div>
            {dataSaver && (
              <div className="mt-3 rounded-md bg-success/5 border border-success/10 p-2">
                <p className="text-[10px] text-success flex items-center gap-1">
                  <Info className="h-3 w-3" />
                  Data saver active: Images compressed, videos default to lowest quality
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Video Quality */}
        <Card className="mb-4 border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Video className="h-4 w-4 text-primary" />
              {t("videoQuality")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <RadioGroup value={videoQuality} onValueChange={setVideoQuality}>
              <div className="flex items-center gap-3 py-2">
                <RadioGroupItem value="audio" id="vq-audio" />
                <Label htmlFor="vq-audio" className="flex-1 cursor-pointer">
                  <span className="text-sm text-foreground">Audio Only</span>
                  <span className="block text-[10px] text-muted-foreground">Lowest data usage - best for 2G</span>
                </Label>
              </div>
              <Separator />
              <div className="flex items-center gap-3 py-2">
                <RadioGroupItem value="144p" id="vq-144" />
                <Label htmlFor="vq-144" className="flex-1 cursor-pointer">
                  <span className="text-sm text-foreground">144p - Very Low</span>
                  <span className="block text-[10px] text-muted-foreground">Good for slow connections</span>
                </Label>
              </div>
              <Separator />
              <div className="flex items-center gap-3 py-2">
                <RadioGroupItem value="360p" id="vq-360" />
                <Label htmlFor="vq-360" className="flex-1 cursor-pointer">
                  <span className="text-sm text-foreground">360p - Low</span>
                  <span className="block text-[10px] text-muted-foreground">Balanced quality and data</span>
                </Label>
              </div>
              <Separator />
              <div className="flex items-center gap-3 py-2">
                <RadioGroupItem value="720p" id="vq-720" />
                <Label htmlFor="vq-720" className="flex-1 cursor-pointer">
                  <span className="text-sm text-foreground">720p - Medium</span>
                  <span className="block text-[10px] text-muted-foreground">Requires stable connection</span>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Offline Storage */}
        <Card className="mb-4 border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <HardDrive className="h-4 w-4 text-primary" />
              {t("offlineStorage")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{storageUsed} MB used</span>
              <span className="text-xs text-muted-foreground">{storageTotal} MB total</span>
            </div>
            <Progress value={storagePercent} className="h-2.5 mb-3" />
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Lessons</span>
                <span className="text-foreground font-medium">98 MB (6 lessons)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Class recordings</span>
                <span className="text-foreground font-medium">45 MB (2 recordings)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Assignment drafts</span>
                <span className="text-foreground font-medium">13 MB (3 drafts)</span>
              </div>
            </div>
            <Separator className="my-3" />
            <Button variant="outline" size="sm" className="w-full h-9 gap-1.5 text-xs text-destructive hover:text-destructive">
              <Trash2 className="h-3.5 w-3.5" />
              Clear All Offline Data
            </Button>
          </CardContent>
        </Card>

        {/* Dark Mode */}
        <Card className="mb-4 border-border/60">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
                  {theme === "dark" ? (
                    <Moon className="h-4 w-4 text-accent" />
                  ) : (
                    <Sun className="h-4 w-4 text-accent" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t("darkMode")}</p>
                  <p className="text-[10px] text-muted-foreground">Saves battery on AMOLED screens</p>
                </div>
              </div>
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <div className="text-center py-4">
          <p className="text-xs text-muted-foreground">GramShiksha v1.0.0</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            Built for rural education in India
          </p>
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
