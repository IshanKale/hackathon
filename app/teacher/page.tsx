"use client"

import { useState } from "react"
import { Header } from "@/components/shared/header"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import {
  Users,
  AlertTriangle,
  TrendingUp,
  Calendar,
  Upload,
  BarChart3,
  BookOpen,
  ChevronRight,
  Clock,
  Video,
} from "lucide-react"

const students = [
  { name: "Priya Kaur", class: "6A", progress: 85, attendance: 92, risk: "low" },
  { name: "Rohit Kumar", class: "6A", progress: 72, attendance: 88, risk: "low" },
  { name: "Amit Singh", class: "6A", progress: 45, attendance: 65, risk: "high" },
  { name: "Neha Sharma", class: "6A", progress: 38, attendance: 58, risk: "high" },
  { name: "Gurpreet Kaur", class: "6A", progress: 90, attendance: 95, risk: "low" },
  { name: "Deepak", class: "6A", progress: 55, attendance: 72, risk: "medium" },
  { name: "Simran", class: "6A", progress: 68, attendance: 80, risk: "low" },
  { name: "Ravi", class: "6A", progress: 42, attendance: 60, risk: "high" },
]

const atRiskStudents = students.filter((s) => s.risk === "high")

const riskColors = {
  low: "bg-success/15 text-success border-success/20",
  medium: "bg-warning/15 text-warning border-warning/20",
  high: "bg-destructive/15 text-destructive border-destructive/20",
}

export default function TeacherDashboard() {
  const { t } = useLanguage()
  const [showScheduleForm, setShowScheduleForm] = useState(false)

  const avgProgress = Math.round(students.reduce((a, s) => a + s.progress, 0) / students.length)
  const avgAttendance = Math.round(students.reduce((a, s) => a + s.attendance, 0) / students.length)

  return (
    <div className="min-h-screen bg-background pb-8">
      <Header showBack backHref="/" />
      <main className="mx-auto max-w-5xl px-4 py-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-foreground">{t("teacherDashboard")}</h1>
            <p className="text-xs text-muted-foreground">Welcome back, Mrs. Kaur</p>
          </div>
          <Button size="sm" variant="outline" className="h-8 gap-1.5 text-xs" asChild>
            <Link href="/analytics">
              <BarChart3 className="h-3.5 w-3.5" />
              {t("analytics")}
            </Link>
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 mb-5 sm:grid-cols-4">
          <Card className="border-border/60">
            <CardContent className="p-3 text-center">
              <Users className="mx-auto h-5 w-5 text-primary mb-1" />
              <div className="text-lg font-bold text-foreground">{students.length}</div>
              <div className="text-[10px] text-muted-foreground">Total Students</div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-3 text-center">
              <TrendingUp className="mx-auto h-5 w-5 text-success mb-1" />
              <div className="text-lg font-bold text-foreground">{avgProgress}%</div>
              <div className="text-[10px] text-muted-foreground">Avg Progress</div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-3 text-center">
              <Calendar className="mx-auto h-5 w-5 text-accent mb-1" />
              <div className="text-lg font-bold text-foreground">{avgAttendance}%</div>
              <div className="text-[10px] text-muted-foreground">Attendance</div>
            </CardContent>
          </Card>
          <Card className="border-destructive/20 bg-destructive/5">
            <CardContent className="p-3 text-center">
              <AlertTriangle className="mx-auto h-5 w-5 text-destructive mb-1" />
              <div className="text-lg font-bold text-foreground">{atRiskStudents.length}</div>
              <div className="text-[10px] text-muted-foreground">At-Risk</div>
            </CardContent>
          </Card>
        </div>

        {/* At-Risk Alert */}
        {atRiskStudents.length > 0 && (
          <Card className="mb-5 border-destructive/20 bg-destructive/5">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                {t("atRiskStudents")}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <div className="flex flex-col gap-2">
                {atRiskStudents.map((student) => (
                  <div key={student.name} className="flex items-center justify-between rounded-lg bg-card p-2.5">
                    <div>
                      <p className="text-sm font-medium text-foreground">{student.name}</p>
                      <p className="text-[10px] text-muted-foreground">
                        Progress: {student.progress}% | Attendance: {student.attendance}%
                      </p>
                    </div>
                    <Badge variant="secondary" className={`text-[10px] ${riskColors.high}`}>High Risk</Badge>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-muted-foreground">
                Recommended: Send motivational messages and schedule one-on-one sessions
              </p>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="students" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="students" className="text-xs">{t("studentProgress")}</TabsTrigger>
            <TabsTrigger value="schedule" className="text-xs">{t("scheduleClass")}</TabsTrigger>
            <TabsTrigger value="content" className="text-xs">{t("uploadContent")}</TabsTrigger>
          </TabsList>

          {/* Student Progress Tab */}
          <TabsContent value="students" className="space-y-2">
            {students.map((student) => (
              <Card key={student.name} className="border-border/60">
                <CardContent className="flex items-center gap-3 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <span className="text-xs font-bold text-primary">
                      {student.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-foreground truncate">{student.name}</span>
                      <Badge variant="secondary" className={`text-[9px] px-1 py-0 ${riskColors[student.risk as keyof typeof riskColors]}`}>
                        {student.risk}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={student.progress} className="h-1.5 flex-1" />
                      <span className="text-[10px] text-muted-foreground w-8 text-right">{student.progress}%</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      Attendance: {student.attendance}%
                    </p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Schedule Class Tab */}
          <TabsContent value="schedule" className="space-y-4">
            <Card className="border-border/60">
              <CardContent className="p-4 space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm">Class Title</Label>
                  <Input placeholder="e.g. Science - Light & Shadows" className="h-10 text-base" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-sm">Date</Label>
                    <Input type="date" className="h-10" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">Time</Label>
                    <Input type="time" className="h-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Class</Label>
                  <Select>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6a">Class 6A</SelectItem>
                      <SelectItem value="6b">Class 6B</SelectItem>
                      <SelectItem value="7a">Class 7A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="w-full h-10 gap-2">
                  <Video className="h-4 w-4" />
                  {t("scheduleClass")}
                </Button>
              </CardContent>
            </Card>
            {/* Upcoming scheduled */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-2">Upcoming Classes</h3>
              <Card className="border-border/60">
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Video className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">Math - Geometry</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Tomorrow 10:00 AM - Class 6A
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Upload Content Tab */}
          <TabsContent value="content" className="space-y-4">
            <Card className="border-border/60">
              <CardContent className="p-4 space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm">Lesson Title</Label>
                  <Input placeholder="e.g. Introduction to Fractions" className="h-10 text-base" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-sm">Subject</Label>
                    <Select>
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="math">Mathematics</SelectItem>
                        <SelectItem value="science">Science</SelectItem>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="hindi">Hindi</SelectItem>
                        <SelectItem value="punjabi">Punjabi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">Language</Label>
                    <Select>
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="hi">Hindi</SelectItem>
                        <SelectItem value="pa">Punjabi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="rounded-lg border border-dashed border-border p-6 text-center">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground/60 mb-2" />
                  <p className="text-xs text-muted-foreground">
                    Upload lesson content (PDF, video, audio)
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Files will be compressed for low-bandwidth delivery
                  </p>
                  <Button variant="outline" size="sm" className="mt-3 h-8 text-xs gap-1.5">
                    <Upload className="h-3.5 w-3.5" />
                    Choose Files
                  </Button>
                </div>
                <Button className="w-full h-10 gap-2">
                  <BookOpen className="h-4 w-4" />
                  {t("uploadContent")}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
