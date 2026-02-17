"use client"

import { useState } from "react"
import { Header } from "@/components/shared/header"
import { BottomNav } from "@/components/shared/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import {
  Search,
  Download,
  Clock,
  HardDrive,
  BookOpen,
  ChevronRight,
} from "lucide-react"

const allCourses = [
  { id: "math-6", title: "Mathematics Class 6", subject: "mathematics", classLevel: "6", lessons: 24, progress: 65, size: "45 MB", duration: "8h", offline: true },
  { id: "math-7", title: "Mathematics Class 7", subject: "mathematics", classLevel: "7", lessons: 28, progress: 30, size: "52 MB", duration: "10h", offline: true },
  { id: "sci-6", title: "Science Class 6", subject: "science", classLevel: "6", lessons: 20, progress: 80, size: "60 MB", duration: "9h", offline: true },
  { id: "sci-7", title: "Science Class 7", subject: "science", classLevel: "7", lessons: 22, progress: 0, size: "55 MB", duration: "9h", offline: false },
  { id: "eng-6", title: "English Class 6", subject: "english", classLevel: "6", lessons: 18, progress: 45, size: "30 MB", duration: "7h", offline: true },
  { id: "hindi-6", title: "Hindi Class 6", subject: "hindi", classLevel: "6", lessons: 16, progress: 90, size: "25 MB", duration: "6h", offline: false },
  { id: "pun-6", title: "Punjabi Class 6", subject: "punjabi", classLevel: "6", lessons: 15, progress: 20, size: "22 MB", duration: "5h", offline: false },
  { id: "ss-7", title: "Social Studies Class 7", subject: "socialStudies", classLevel: "7", lessons: 20, progress: 10, size: "48 MB", duration: "8h", offline: true },
  { id: "math-8", title: "Mathematics Class 8", subject: "mathematics", classLevel: "8", lessons: 30, progress: 0, size: "58 MB", duration: "12h", offline: false },
  { id: "sci-8", title: "Science Class 8", subject: "science", classLevel: "8", lessons: 26, progress: 0, size: "65 MB", duration: "11h", offline: false },
]

const subjects = [
  { value: "all", label: "allSubjects" },
  { value: "mathematics", label: "mathematics" },
  { value: "science", label: "science" },
  { value: "english", label: "english" },
  { value: "hindi", label: "hindi" },
  { value: "punjabi", label: "punjabi" },
  { value: "socialStudies", label: "socialStudies" },
]

const classLevels = [
  { value: "all", label: "All Classes" },
  { value: "6", label: "Class 6" },
  { value: "7", label: "Class 7" },
  { value: "8", label: "Class 8" },
]

export default function CoursesPage() {
  const { t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("all")
  const [selectedClass, setSelectedClass] = useState("all")

  const filteredCourses = allCourses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSubject = selectedSubject === "all" || course.subject === selectedSubject
    const matchesClass = selectedClass === "all" || course.classLevel === selectedClass
    return matchesSearch && matchesSubject && matchesClass
  })

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header showBack backHref="/dashboard" />
      <main className="mx-auto max-w-5xl px-4 py-5">
        <h1 className="text-xl font-bold text-foreground mb-4">{t("courses")}</h1>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("search") + "..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 pl-9 text-base"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-5">
          <Select value={selectedSubject} onValueChange={setSelectedSubject}>
            <SelectTrigger className="h-9 flex-1 text-xs">
              <SelectValue placeholder={t("filterBySubject")} />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((s) => (
                <SelectItem key={s.value} value={s.value} className="text-sm">
                  {t(s.label)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="h-9 flex-1 text-xs">
              <SelectValue placeholder={t("filterByClass")} />
            </SelectTrigger>
            <SelectContent>
              {classLevels.map((c) => (
                <SelectItem key={c.value} value={c.value} className="text-sm">
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Results count */}
        <p className="text-xs text-muted-foreground mb-3">
          {filteredCourses.length} courses found
        </p>

        {/* Course List */}
        <div className="flex flex-col gap-3">
          {filteredCourses.map((course) => (
            <Link key={course.id} href={`/lesson/${course.id}`}>
              <Card className="border-border/60 hover:border-primary/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                          {t(course.subject)}
                        </Badge>
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                          Class {course.classLevel}
                        </Badge>
                        {course.offline && (
                          <Badge className="gap-0.5 text-[10px] px-1.5 py-0 bg-success/15 text-success border-success/20" variant="secondary">
                            <Download className="h-2.5 w-2.5" />
                            {t("offline")}
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-sm font-medium text-foreground">{course.title}</h3>
                      <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
                        <span className="flex items-center gap-0.5">
                          <BookOpen className="h-3 w-3" />
                          {course.lessons} lessons
                        </span>
                        <span className="flex items-center gap-0.5">
                          <HardDrive className="h-3 w-3" />
                          {course.size}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <Clock className="h-3 w-3" />
                          {course.duration}
                        </span>
                      </div>
                      {course.progress > 0 && (
                        <div className="flex items-center gap-2 mt-2">
                          <Progress value={course.progress} className="h-1.5 flex-1" />
                          <span className="text-[10px] text-muted-foreground font-medium">{course.progress}%</span>
                        </div>
                      )}
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0 mt-2" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="py-12 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-muted-foreground/40 mb-3" />
            <p className="text-sm text-muted-foreground">No courses found. Try adjusting your filters.</p>
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  )
}
