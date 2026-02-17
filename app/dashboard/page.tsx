"use client"

import { Header } from "@/components/shared/header"
import { BottomNav } from "@/components/shared/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Play,
  Download,
  Video,
  Clock,
  MessageCircle,
  Sparkles,
  BookOpen,
  WifiOff,
  ChevronRight,
} from "lucide-react"

const continueItems = [
  { title: "Algebra Basics", subject: "Mathematics", progress: 65, chapter: "Ch. 3", id: "math-algebra" },
  { title: "Photosynthesis", subject: "Science", progress: 40, chapter: "Ch. 7", id: "sci-photo" },
]

const downloadedLessons = [
  { title: "Fractions & Decimals", subject: "Mathematics", size: "2.1 MB", duration: "25 min" },
  { title: "Our Solar System", subject: "Science", size: "3.5 MB", duration: "30 min" },
  { title: "Hindi Vyakaran", subject: "Hindi", size: "1.8 MB", duration: "20 min" },
]

const upcomingClasses = [
  { title: "Science - Light & Shadows", teacher: "Mrs. Kaur", time: "Today 3:00 PM", live: true },
  { title: "Math - Geometry", teacher: "Mr. Singh", time: "Tomorrow 10:00 AM", live: false },
]

const teacherMessages = [
  { from: "Mrs. Kaur", message: "Great work on the science quiz! Keep it up.", time: "2h ago" },
  { from: "Mr. Singh", message: "Please complete the geometry assignment by Friday.", time: "1d ago" },
]

const recommendedLessons = [
  { title: "Percentage Problems", subject: "Mathematics", reason: "Based on your progress", size: "1.5 MB" },
  { title: "Grammar Basics", subject: "English", reason: "Popular in your class", size: "1.2 MB" },
]

export default function DashboardPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-5">
        {/* Greeting */}
        <div className="mb-5">
          <h1 className="text-xl font-bold text-foreground">Namaste, Student!</h1>
          <p className="text-sm text-muted-foreground">Keep learning, keep growing.</p>
        </div>

        {/* Progress Overview */}
        <Card className="mb-4 border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-foreground">{t("progress")}</span>
              <span className="text-lg font-bold text-primary">72%</span>
            </div>
            <Progress value={72} className="h-2.5" />
            <p className="mt-2 text-xs text-muted-foreground">18 of 25 lessons completed this week</p>
          </CardContent>
        </Card>

        {/* Continue Learning */}
        <section className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-foreground">{t("continueLearning")}</h2>
            <Link href="/courses" className="text-xs text-primary font-medium">View All</Link>
          </div>
          <div className="flex flex-col gap-3">
            {continueItems.map((item) => (
              <Card key={item.id} className="border-border/60">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{item.subject}</Badge>
                        <span className="text-[10px] text-muted-foreground">{item.chapter}</span>
                      </div>
                      <h3 className="text-sm font-medium text-foreground truncate">{item.title}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <Progress value={item.progress} className="h-1.5 flex-1" />
                        <span className="text-[10px] text-muted-foreground font-medium">{item.progress}%</span>
                      </div>
                    </div>
                    <Button size="icon" className="h-10 w-10 shrink-0 rounded-full" asChild>
                      <Link href={`/lesson/${item.id}`}>
                        <Play className="h-4 w-4" />
                        <span className="sr-only">Continue {item.title}</span>
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Downloaded Lessons */}
        <section className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="flex items-center gap-1.5 text-base font-semibold text-foreground">
              <WifiOff className="h-4 w-4 text-muted-foreground" />
              {t("downloadedLessons")}
            </h2>
          </div>
          <div className="flex flex-col gap-2">
            {downloadedLessons.map((lesson) => (
              <Card key={lesson.title} className="border-border/60">
                <CardContent className="flex items-center gap-3 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-success/10">
                    <Download className="h-4 w-4 text-success" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-foreground truncate">{lesson.title}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span>{lesson.subject}</span>
                      <span>{"/"}</span>
                      <span>{lesson.size}</span>
                      <span>{"/"}</span>
                      <span>{lesson.duration}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Upcoming Live Classes */}
        <section className="mb-5">
          <h2 className="flex items-center gap-1.5 text-base font-semibold text-foreground mb-3">
            <Video className="h-4 w-4 text-muted-foreground" />
            {t("upcomingClasses")}
          </h2>
          <div className="flex flex-col gap-2">
            {upcomingClasses.map((cls) => (
              <Card key={cls.title} className="border-border/60">
                <CardContent className="flex items-center gap-3 p-3">
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${cls.live ? 'bg-destructive/10' : 'bg-accent/10'}`}>
                    <Video className={`h-4 w-4 ${cls.live ? 'text-destructive' : 'text-accent'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-foreground truncate">{cls.title}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span>{cls.teacher}</span>
                      <span>{"/"}</span>
                      <Clock className="h-3 w-3" />
                      <span>{cls.time}</span>
                    </div>
                  </div>
                  {cls.live && (
                    <Button size="sm" className="h-8 text-xs" asChild>
                      <Link href="/live-class">Join</Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Teacher Messages */}
        <section className="mb-5">
          <h2 className="flex items-center gap-1.5 text-base font-semibold text-foreground mb-3">
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
            {t("messages")}
          </h2>
          <div className="flex flex-col gap-2">
            {teacherMessages.map((msg) => (
              <Card key={msg.message} className="border-border/60">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-foreground">{msg.from}</span>
                    <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{msg.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Recommended */}
        <section className="mb-5">
          <h2 className="flex items-center gap-1.5 text-base font-semibold text-foreground mb-3">
            <Sparkles className="h-4 w-4 text-accent" />
            {t("recommended")}
          </h2>
          <div className="flex flex-col gap-2">
            {recommendedLessons.map((lesson) => (
              <Card key={lesson.title} className="border-border/60 border-dashed">
                <CardContent className="flex items-center gap-3 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <BookOpen className="h-4 w-4 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-foreground truncate">{lesson.title}</h3>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span>{lesson.subject}</span>
                      <span>{"/"}</span>
                      <span>{lesson.reason}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                    <Download className="h-4 w-4" />
                    <span className="sr-only">Download {lesson.title}</span>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  )
}
