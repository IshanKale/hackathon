"use client"

import { Header } from "@/components/shared/header"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import {
  BookOpen,
  Video,
  Download,
  Globe,
  WifiOff,
  Smartphone,
  GraduationCap,
  Users,
} from "lucide-react"

function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 260" className="mx-auto w-full max-w-sm" aria-hidden="true">
      <rect x="40" y="50" width="320" height="180" rx="16" className="fill-primary/10" />
      <rect x="70" y="75" width="120" height="12" rx="6" className="fill-primary/30" />
      <rect x="70" y="95" width="180" height="8" rx="4" className="fill-primary/20" />
      <rect x="70" y="111" width="160" height="8" rx="4" className="fill-primary/20" />
      <rect x="70" y="127" width="140" height="8" rx="4" className="fill-primary/15" />
      <circle cx="310" cy="110" r="40" className="fill-primary/20" />
      <path d="M298 100 L325 113 L298 126 Z" className="fill-primary" />
      <rect x="70" y="155" width="100" height="36" rx="8" className="fill-primary" />
      <text x="120" y="178" textAnchor="middle" className="fill-primary-foreground text-[11px] font-semibold">Learn</text>
      <rect x="185" y="155" width="100" height="36" rx="8" className="fill-accent/30" />
      <circle cx="50" cy="40" r="6" className="fill-accent/40" />
      <circle cx="360" cy="45" r="4" className="fill-primary/30" />
      <circle cx="380" cy="235" r="5" className="fill-accent/25" />
    </svg>
  )
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType
  title: string
  description: string
}) {
  return (
    <Card className="border-border/60 bg-card">
      <CardContent className="flex gap-4 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function StatsBar() {
  const stats = [
    { value: "10K+", label: "Students" },
    { value: "500+", label: "Lessons" },
    { value: "50+", label: "Teachers" },
    { value: "95%", label: "Offline" },
  ]

  return (
    <div className="grid grid-cols-4 gap-2 rounded-xl bg-primary/5 p-4">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <div className="text-lg font-bold text-primary">{stat.value}</div>
          <div className="text-[10px] text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

export default function LandingPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-5xl px-4 pb-12">
        {/* Hero */}
        <section className="py-8 text-center">
          <HeroIllustration />
          <h1 className="mt-6 text-2xl font-bold leading-tight text-foreground text-balance md:text-4xl">
            {t("heroTitle")}
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
            {t("heroSubtitle")}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="h-12 gap-2 text-base" asChild>
              <Link href="/dashboard">
                <GraduationCap className="h-5 w-5" />
                {t("startLearning")}
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 gap-2 text-base" asChild>
              <Link href="/live-class">
                <Video className="h-5 w-5" />
                {t("joinLiveClass")}
              </Link>
            </Button>
            <Button size="lg" variant="secondary" className="h-12 gap-2 text-base" asChild>
              <Link href="/courses">
                <Download className="h-5 w-5" />
                {t("downloadOffline")}
              </Link>
            </Button>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-8">
          <StatsBar />
        </section>

        {/* Features */}
        <section className="grid gap-3 sm:grid-cols-2">
          <FeatureCard icon={WifiOff} title={t("offlineFirst")} description={t("offlineDesc")} />
          <FeatureCard icon={Video} title={t("liveClasses")} description={t("liveDesc")} />
          <FeatureCard icon={Globe} title={t("multiLanguage")} description={t("multiLangDesc")} />
          <FeatureCard
            icon={Smartphone}
            title="Low-Data Mode"
            description="Optimized for 2G/3G networks. Audio-only mode for classes. Compressed downloads."
          />
        </section>

        {/* CTA */}
        <section className="mt-10 rounded-xl bg-primary/5 p-6 text-center">
          <div className="flex justify-center gap-2 mb-3">
            <Users className="h-6 w-6 text-primary" />
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-lg font-bold text-foreground">For Students and Teachers</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Students can learn offline. Teachers can track progress and identify at-risk students.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href="/login">Student Login</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/teacher">Teacher Portal</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
