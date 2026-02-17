"use client"

import { Header } from "@/components/shared/header"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Users,
  BookOpen,
  Target,
  Lightbulb,
} from "lucide-react"

const attendanceData = [
  { day: "Mon", attendance: 88 },
  { day: "Tue", attendance: 92 },
  { day: "Wed", attendance: 85 },
  { day: "Thu", attendance: 78 },
  { day: "Fri", attendance: 90 },
  { day: "Sat", attendance: 65 },
]

const performanceData = [
  { week: "W1", math: 72, science: 68, english: 75 },
  { week: "W2", math: 75, science: 70, english: 78 },
  { week: "W3", math: 78, science: 74, english: 76 },
  { week: "W4", math: 80, science: 78, english: 80 },
  { week: "W5", math: 82, science: 80, english: 82 },
  { week: "W6", math: 85, science: 82, english: 85 },
]

const atRiskStudents = [
  { name: "Amit Singh", issue: "Low attendance (65%)", trend: "declining", severity: "high" },
  { name: "Neha Sharma", issue: "Falling behind in Math (38%)", trend: "declining", severity: "high" },
  { name: "Ravi", issue: "Missing assignments (3 pending)", trend: "stable", severity: "high" },
  { name: "Deepak", issue: "Declining performance", trend: "declining", severity: "medium" },
]

const interventions = [
  {
    student: "Amit Singh",
    suggestion: "Schedule home visit. Student may have connectivity issues. Consider providing offline materials.",
    priority: "high",
  },
  {
    student: "Neha Sharma",
    suggestion: "Assign peer tutor for Mathematics. Recommend extra practice worksheets for Chapter 3.",
    priority: "high",
  },
  {
    student: "Ravi",
    suggestion: "Send reminder via SMS. Check if student has access to device. Allow photo submissions for pending work.",
    priority: "high",
  },
  {
    student: "Deepak",
    suggestion: "Monitor for 1 more week. Provide motivational feedback on recent submissions.",
    priority: "medium",
  },
]

const attendanceHeatmap = [
  { class: "6A", mon: 90, tue: 92, wed: 88, thu: 80, fri: 92, sat: 68 },
  { class: "6B", mon: 85, tue: 88, wed: 82, thu: 78, fri: 88, sat: 60 },
  { class: "7A", mon: 92, tue: 95, wed: 90, thu: 85, fri: 94, sat: 72 },
]

function HeatmapCell({ value }: { value: number }) {
  const bg =
    value >= 90
      ? "bg-success/30 text-success"
      : value >= 80
        ? "bg-success/15 text-success"
        : value >= 70
          ? "bg-warning/20 text-warning"
          : "bg-destructive/20 text-destructive"

  return (
    <div className={`flex h-8 w-full items-center justify-center rounded text-[10px] font-medium ${bg}`}>
      {value}%
    </div>
  )
}

export default function AnalyticsPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background pb-8">
      <Header showBack backHref="/teacher" />
      <main className="mx-auto max-w-5xl px-4 py-5">
        <h1 className="text-xl font-bold text-foreground mb-2">{t("analytics")}</h1>
        <p className="text-xs text-muted-foreground mb-5">Insights for teachers and admins</p>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-3 mb-5 sm:grid-cols-4">
          <Card className="border-border/60">
            <CardContent className="p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-success mb-1">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div className="text-lg font-bold text-foreground">85%</div>
              <div className="text-[10px] text-muted-foreground">Avg Attendance</div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-primary mb-1">
                <Target className="h-4 w-4" />
              </div>
              <div className="text-lg font-bold text-foreground">76%</div>
              <div className="text-[10px] text-muted-foreground">Avg Performance</div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-destructive mb-1">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="text-lg font-bold text-foreground">4</div>
              <div className="text-[10px] text-muted-foreground">At-Risk</div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-accent mb-1">
                <Users className="h-4 w-4" />
              </div>
              <div className="text-lg font-bold text-foreground">24</div>
              <div className="text-[10px] text-muted-foreground">Active Students</div>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Trends Chart */}
        <Card className="mb-5 border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">{t("attendanceTrends")}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 11 }} domain={[50, 100]} className="fill-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="attendance" fill="oklch(0.55 0.16 145)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Analytics Chart */}
        <Card className="mb-5 border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">{t("performanceAnalytics")}</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} className="fill-muted-foreground" />
                <YAxis tick={{ fontSize: 11 }} domain={[60, 90]} className="fill-muted-foreground" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Line type="monotone" dataKey="math" stroke="oklch(0.55 0.16 145)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="science" stroke="oklch(0.72 0.14 55)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="english" stroke="oklch(0.50 0.12 250)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: "oklch(0.55 0.16 145)" }} />
                <span className="text-[10px] text-muted-foreground">Math</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: "oklch(0.72 0.14 55)" }} />
                <span className="text-[10px] text-muted-foreground">Science</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: "oklch(0.50 0.12 250)" }} />
                <span className="text-[10px] text-muted-foreground">English</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Heatmap */}
        <Card className="mb-5 border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-semibold">Attendance Heatmap</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left text-[10px] text-muted-foreground font-medium pb-2 pr-2">Class</th>
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                      <th key={day} className="text-center text-[10px] text-muted-foreground font-medium pb-2 px-1">{day}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {attendanceHeatmap.map((row) => (
                    <tr key={row.class}>
                      <td className="text-xs font-medium text-foreground pr-2 py-1">{row.class}</td>
                      <td className="px-1 py-1"><HeatmapCell value={row.mon} /></td>
                      <td className="px-1 py-1"><HeatmapCell value={row.tue} /></td>
                      <td className="px-1 py-1"><HeatmapCell value={row.wed} /></td>
                      <td className="px-1 py-1"><HeatmapCell value={row.thu} /></td>
                      <td className="px-1 py-1"><HeatmapCell value={row.fri} /></td>
                      <td className="px-1 py-1"><HeatmapCell value={row.sat} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* At-Risk Students */}
        <Card className="mb-5 border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              {t("atRiskStudents")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2 space-y-2">
            {atRiskStudents.map((student) => (
              <div key={student.name} className="flex items-center gap-3 rounded-lg bg-muted/50 p-2.5">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-foreground">{student.name}</span>
                    <Badge
                      variant="secondary"
                      className={`text-[9px] px-1 py-0 ${
                        student.severity === "high"
                          ? "bg-destructive/15 text-destructive border-destructive/20"
                          : "bg-warning/15 text-warning border-warning/20"
                      }`}
                    >
                      {student.severity}
                    </Badge>
                  </div>
                  <p className="text-[10px] text-muted-foreground">{student.issue}</p>
                </div>
                {student.trend === "declining" ? (
                  <TrendingDown className="h-4 w-4 text-destructive shrink-0" />
                ) : (
                  <TrendingUp className="h-4 w-4 text-warning shrink-0" />
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Interventions */}
        <Card className="border-border/60">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <Lightbulb className="h-4 w-4 text-accent" />
              {t("interventions")}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-2 space-y-3">
            {interventions.map((item) => (
              <div key={item.student} className="rounded-lg border border-border p-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-foreground">{item.student}</span>
                  <Badge
                    variant="secondary"
                    className={`text-[9px] px-1 py-0 ${
                      item.priority === "high"
                        ? "bg-destructive/15 text-destructive"
                        : "bg-warning/15 text-warning"
                    }`}
                  >
                    {item.priority}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.suggestion}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
