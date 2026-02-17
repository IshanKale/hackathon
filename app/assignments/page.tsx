"use client"

import { useState } from "react"
import { Header } from "@/components/shared/header"
import { BottomNav } from "@/components/shared/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Camera,
  Upload,
  Clock,
  CheckCircle,
  AlertCircle,
  WifiOff,
  Image as ImageIcon,
  FileText,
  ChevronRight,
  Star,
} from "lucide-react"

const pendingAssignments = [
  {
    id: 1,
    title: "Solve Linear Equations Worksheet",
    subject: "Mathematics",
    teacher: "Mr. Singh",
    dueDate: "Feb 20, 2026",
    description: "Complete problems 1-15 from Chapter 3",
  },
  {
    id: 2,
    title: "Draw the Solar System",
    subject: "Science",
    teacher: "Mrs. Kaur",
    dueDate: "Feb 22, 2026",
    description: "Draw and label all planets with their distances from the Sun",
  },
]

const submittedAssignments = [
  {
    id: 3,
    title: "Hindi Essay - My Village",
    subject: "Hindi",
    teacher: "Mrs. Sharma",
    submittedDate: "Feb 15, 2026",
    status: "graded" as const,
    grade: "A",
    feedback: "Excellent writing! Very descriptive.",
  },
  {
    id: 4,
    title: "Fractions Practice Set",
    subject: "Mathematics",
    teacher: "Mr. Singh",
    submittedDate: "Feb 14, 2026",
    status: "graded" as const,
    grade: "B+",
    feedback: "Good work. Review question 8.",
  },
  {
    id: 5,
    title: "Science Lab Drawing",
    subject: "Science",
    teacher: "Mrs. Kaur",
    submittedDate: "Feb 16, 2026",
    status: "submitted" as const,
  },
]

const offlineQueue = [
  {
    id: 6,
    title: "English Grammar Exercise",
    subject: "English",
    photo: true,
    queuedAt: "2 hours ago",
  },
]

export default function AssignmentsPage() {
  const { t } = useLanguage()
  const [uploadingId, setUploadingId] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header showBack backHref="/dashboard" />
      <main className="mx-auto max-w-5xl px-4 py-5">
        <h1 className="text-xl font-bold text-foreground mb-4">{t("assignments")}</h1>

        {/* Offline Queue Alert */}
        {offlineQueue.length > 0 && (
          <Card className="mb-4 border-warning/30 bg-warning/5">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 mb-2">
                <WifiOff className="h-4 w-4 text-warning" />
                <span className="text-sm font-semibold text-foreground">{t("submissionQueue")}</span>
                <Badge variant="secondary" className="text-[10px] bg-warning/15 text-warning">{offlineQueue.length}</Badge>
              </div>
              {offlineQueue.map((item) => (
                <div key={item.id} className="flex items-center gap-3 py-1.5">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{item.title}</p>
                    <p className="text-[10px] text-muted-foreground">Queued {item.queuedAt} - Will upload when online</p>
                  </div>
                  <Clock className="h-3.5 w-3.5 text-warning animate-pulse" />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="pending" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="pending" className="gap-1">
              <AlertCircle className="h-3.5 w-3.5" />
              {t("pending")} ({pendingAssignments.length})
            </TabsTrigger>
            <TabsTrigger value="submitted" className="gap-1">
              <CheckCircle className="h-3.5 w-3.5" />
              {t("submitted")} ({submittedAssignments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-3">
            {pendingAssignments.map((assignment) => (
              <Card key={assignment.id} className="border-border/60">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <Badge variant="secondary" className="text-[10px] mb-1.5">{assignment.subject}</Badge>
                      <h3 className="text-sm font-medium text-foreground">{assignment.title}</h3>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{assignment.description}</p>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground mb-3">
                    <span>{assignment.teacher}</span>
                    <span>/</span>
                    <Clock className="h-3 w-3" />
                    <span>Due: {assignment.dueDate}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 h-10 gap-1.5 text-xs"
                      onClick={() => setUploadingId(assignment.id)}
                    >
                      <Camera className="h-4 w-4" />
                      {t("uploadPhoto")}
                    </Button>
                    <Button variant="outline" size="sm" className="h-10 gap-1.5 text-xs">
                      <Upload className="h-4 w-4" />
                      File
                    </Button>
                  </div>
                  {uploadingId === assignment.id && (
                    <div className="mt-3 rounded-lg border border-dashed border-primary/30 bg-primary/5 p-4 text-center">
                      <Camera className="mx-auto h-8 w-8 text-primary/60 mb-2" />
                      <p className="text-xs text-muted-foreground mb-2">
                        Take a photo of your notebook or tap to choose from gallery
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        Images will be auto-compressed to save data
                      </p>
                      <div className="flex gap-2 mt-3 justify-center">
                        <Button size="sm" className="h-8 text-xs gap-1">
                          <Camera className="h-3.5 w-3.5" />
                          Camera
                        </Button>
                        <Button variant="outline" size="sm" className="h-8 text-xs gap-1">
                          <ImageIcon className="h-3.5 w-3.5" />
                          Gallery
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="submitted" className="space-y-3">
            {submittedAssignments.map((assignment) => (
              <Card key={assignment.id} className="border-border/60">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <Badge variant="secondary" className="text-[10px]">{assignment.subject}</Badge>
                        {assignment.status === "graded" ? (
                          <Badge className="text-[10px] bg-success/15 text-success border-success/20" variant="secondary">
                            <Star className="h-2.5 w-2.5 mr-0.5" />
                            {assignment.grade}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-[10px]">
                            <Clock className="h-2.5 w-2.5 mr-0.5" />
                            Reviewing
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-sm font-medium text-foreground">{assignment.title}</h3>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1" />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span>{assignment.teacher}</span>
                    <span>/</span>
                    <span>Submitted: {assignment.submittedDate}</span>
                  </div>
                  {assignment.feedback && (
                    <div className="mt-2 rounded-md bg-success/5 border border-success/10 p-2">
                      <p className="text-[10px] font-medium text-success mb-0.5">Feedback:</p>
                      <p className="text-xs text-foreground">{assignment.feedback}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
      <BottomNav />
    </div>
  )
}
