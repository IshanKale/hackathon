"use client"

import { useState } from "react"
import { Header } from "@/components/shared/header"
import { BottomNav } from "@/components/shared/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Play,
  Pause,
  Download,
  Volume2,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Circle,
} from "lucide-react"

const lessonContent = {
  title: "Algebra Basics - Linear Equations",
  subject: "Mathematics",
  chapter: "Chapter 3",
  duration: "25 min",
  size: "2.1 MB",
  sections: [
    {
      title: "Introduction to Variables",
      content: "A variable is a symbol (usually a letter) that represents a number. In algebra, we use variables to write expressions and equations. For example, if we say 'x + 5 = 10', the variable x represents the number 5.\n\nVariables help us solve problems where we don't know a value yet. Think of a variable like an empty box - we need to figure out what number goes inside.",
      completed: true,
    },
    {
      title: "What are Linear Equations?",
      content: "A linear equation is an equation where the highest power of the variable is 1. This means the variable is not squared, cubed, or raised to any other power.\n\nExamples of linear equations:\n- 2x + 3 = 7\n- y - 4 = 10\n- 3a = 15\n\nThese are NOT linear equations:\n- x^2 + 1 = 5 (x is squared)\n- y^3 = 27 (y is cubed)",
      completed: true,
    },
    {
      title: "Solving Simple Equations",
      content: "To solve a linear equation, we need to find the value of the variable that makes the equation true.\n\nStep 1: Look at the equation\nStep 2: Do the same operation on both sides\nStep 3: Get the variable alone on one side\n\nExample: Solve 2x + 3 = 7\n- Subtract 3 from both sides: 2x = 4\n- Divide both sides by 2: x = 2\n- Check: 2(2) + 3 = 4 + 3 = 7 (correct!)",
      completed: false,
    },
  ],
  quiz: [
    {
      question: "What is a variable in algebra?",
      options: ["A fixed number", "A symbol representing an unknown number", "A type of equation", "A mathematical operation"],
      correct: 1,
    },
    {
      question: "Which of these is a linear equation?",
      options: ["x^2 = 4", "3x + 1 = 7", "y^3 = 8", "2x^2 + x = 0"],
      correct: 1,
    },
    {
      question: "Solve: x + 5 = 12",
      options: ["x = 5", "x = 12", "x = 7", "x = 17"],
      correct: 2,
    },
  ],
}

export default function LessonPage() {
  const { t } = useLanguage()
  const [isPlaying, setIsPlaying] = useState(false)
  const [mediaMode, setMediaMode] = useState<"audio" | "video">("audio")
  const [expandedSection, setExpandedSection] = useState(2)
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({})
  const [showQuiz, setShowQuiz] = useState(false)

  const completedSections = lessonContent.sections.filter((s) => s.completed).length
  const totalSections = lessonContent.sections.length
  const progressPercent = Math.round((completedSections / totalSections) * 100)

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header showBack backHref="/courses" />
      <main className="mx-auto max-w-5xl px-4 py-5">
        {/* Lesson Header */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="secondary" className="text-[10px]">{lessonContent.subject}</Badge>
            <span className="text-[10px] text-muted-foreground">{lessonContent.chapter}</span>
          </div>
          <h1 className="text-lg font-bold text-foreground text-balance">{lessonContent.title}</h1>
          <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
            <span>{lessonContent.duration}</span>
            <span>{lessonContent.size}</span>
            <span>{completedSections}/{totalSections} sections</span>
          </div>
          <Progress value={progressPercent} className="h-1.5 mt-2" />
        </div>

        {/* Media Player */}
        <Card className="mb-4 overflow-hidden">
          {mediaMode === "video" ? (
            <div className="relative aspect-video bg-foreground/5 flex items-center justify-center">
              <div className="text-center">
                <Play className="mx-auto h-12 w-12 text-primary/60 mb-2" />
                <p className="text-xs text-muted-foreground">Low quality video (144p)</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 p-4 bg-primary/5">
              <Button
                size="icon"
                variant="outline"
                className="h-12 w-12 rounded-full shrink-0"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                <span className="sr-only">{isPlaying ? "Pause" : "Play"}</span>
              </Button>
              <div className="flex-1">
                <Progress value={35} className="h-1.5 mb-1" />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>8:45</span>
                  <span>25:00</span>
                </div>
              </div>
              <Volume2 className="h-4 w-4 text-muted-foreground shrink-0" />
            </div>
          )}
          <div className="flex border-t border-border">
            <Button
              variant={mediaMode === "audio" ? "default" : "ghost"}
              className="flex-1 rounded-none h-9 text-xs"
              onClick={() => setMediaMode("audio")}
            >
              {t("audioOnly")}
            </Button>
            <Button
              variant={mediaMode === "video" ? "default" : "ghost"}
              className="flex-1 rounded-none h-9 text-xs"
              onClick={() => setMediaMode("video")}
            >
              {t("lowRes")}
            </Button>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-5">
          <Button variant="outline" className="flex-1 h-10 gap-1.5 text-xs">
            <Download className="h-4 w-4" />
            {t("downloadLesson")}
          </Button>
          <Button variant="outline" className="flex-1 h-10 gap-1.5 text-xs">
            <MessageCircle className="h-4 w-4" />
            {t("askTeacher")}
          </Button>
        </div>

        {/* Text Content Sections */}
        <section className="mb-5">
          <div className="flex flex-col gap-2">
            {lessonContent.sections.map((section, idx) => (
              <Card key={section.title} className="border-border/60">
                <button
                  className="flex w-full items-center gap-3 p-3 text-left"
                  onClick={() => setExpandedSection(expandedSection === idx ? -1 : idx)}
                >
                  {section.completed ? (
                    <CheckCircle className="h-5 w-5 text-success shrink-0" />
                  ) : (
                    <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                  <span className="flex-1 text-sm font-medium text-foreground">{section.title}</span>
                  {expandedSection === idx ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground shrink-0" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                  )}
                </button>
                {expandedSection === idx && (
                  <CardContent className="px-3 pb-3 pt-0 pl-11">
                    <p className="text-sm leading-relaxed text-foreground whitespace-pre-line">
                      {section.content}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-5" />

        {/* Quiz Section */}
        <section>
          <Button
            variant="outline"
            className="w-full h-11 mb-4 gap-2 text-sm font-semibold"
            onClick={() => setShowQuiz(!showQuiz)}
          >
            {t("quiz")} ({lessonContent.quiz.length} questions)
            {showQuiz ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>

          {showQuiz && (
            <div className="flex flex-col gap-4">
              {lessonContent.quiz.map((q, qIdx) => (
                <Card key={q.question} className="border-border/60">
                  <CardHeader className="p-4 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {qIdx + 1}. {q.question}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-2">
                    <RadioGroup
                      value={quizAnswers[qIdx] || ""}
                      onValueChange={(v) => setQuizAnswers({ ...quizAnswers, [qIdx]: v })}
                    >
                      {q.options.map((opt, oIdx) => (
                        <div key={opt} className="flex items-center gap-2 py-1.5">
                          <RadioGroupItem value={String(oIdx)} id={`q${qIdx}-o${oIdx}`} />
                          <Label htmlFor={`q${qIdx}-o${oIdx}`} className="text-sm text-foreground cursor-pointer">
                            {opt}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                    {quizAnswers[qIdx] !== undefined && (
                      <p className={`mt-2 text-xs font-medium ${Number(quizAnswers[qIdx]) === q.correct ? 'text-success' : 'text-destructive'}`}>
                        {Number(quizAnswers[qIdx]) === q.correct ? "Correct!" : "Try again"}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
      <BottomNav />
    </div>
  )
}
