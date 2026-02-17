"use client"

import { useState } from "react"
import { Header } from "@/components/shared/header"
import { BottomNav } from "@/components/shared/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Hand,
  Send,
  Download,
  Users,
  Wifi,
  Volume2,
} from "lucide-react"

const chatMessages = [
  { sender: "Mrs. Kaur", message: "Welcome everyone! Today we'll learn about Light and Shadows.", time: "3:00 PM", isTeacher: true },
  { sender: "Priya", message: "Good afternoon teacher!", time: "3:01 PM", isTeacher: false },
  { sender: "Rohit", message: "Namaste Mrs. Kaur", time: "3:01 PM", isTeacher: false },
  { sender: "Mrs. Kaur", message: "Let's start with understanding what light is. Can anyone tell me?", time: "3:02 PM", isTeacher: true },
  { sender: "Amit", message: "Light is a form of energy", time: "3:03 PM", isTeacher: false },
  { sender: "Mrs. Kaur", message: "Excellent, Amit! Light is indeed a form of energy that helps us see things.", time: "3:03 PM", isTeacher: true },
]

export default function LiveClassPage() {
  const { t } = useLanguage()
  const [isVideoMode, setIsVideoMode] = useState(true)
  const [handRaised, setHandRaised] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState(chatMessages)

  const handleSend = () => {
    if (!message.trim()) return
    setMessages([
      ...messages,
      { sender: "You", message: message.trim(), time: "3:05 PM", isTeacher: false },
    ])
    setMessage("")
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header showBack backHref="/dashboard" />
      <main className="mx-auto max-w-5xl px-4 py-5">
        {/* Class Info */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-lg font-bold text-foreground">Science - Light & Shadows</h1>
            <p className="text-xs text-muted-foreground">Mrs. Kaur - Class 6</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="destructive" className="gap-1 text-[10px] animate-pulse">
              <span className="h-1.5 w-1.5 rounded-full bg-destructive-foreground" />
              LIVE
            </Badge>
          </div>
        </div>

        {/* Video/Audio Area */}
        <Card className="mb-4 overflow-hidden">
          {isVideoMode ? (
            <div className="relative aspect-video bg-foreground/5 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-3 h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">MK</span>
                </div>
                <p className="text-sm font-medium text-foreground">Mrs. Kaur is presenting</p>
                <p className="text-xs text-muted-foreground mt-1">Adaptive video quality</p>
              </div>
              {/* Connection indicator */}
              <div className="absolute top-3 right-3 flex items-center gap-1">
                <Wifi className="h-3.5 w-3.5 text-success" />
                <span className="text-[10px] text-success font-medium">Good</span>
              </div>
              {/* Attendees count */}
              <div className="absolute top-3 left-3 flex items-center gap-1 bg-foreground/60 text-background rounded-full px-2 py-0.5">
                <Users className="h-3 w-3" />
                <span className="text-[10px] font-medium">24</span>
              </div>
            </div>
          ) : (
            <div className="p-6 bg-primary/5 flex flex-col items-center justify-center">
              <div className="mb-3 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Volume2 className="h-8 w-8 text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground">{t("audioOnly")}</p>
              <p className="text-xs text-muted-foreground mt-1">Saves data - best for slow connections</p>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`w-1 rounded-full ${i <= 3 ? 'bg-success' : 'bg-muted'}`} style={{ height: `${8 + i * 4}px` }} />
                  ))}
                </div>
                <span className="text-[10px] text-success font-medium">Audio streaming</span>
              </div>
            </div>
          )}
        </Card>

        {/* Controls */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Button
            variant={isVideoMode ? "default" : "outline"}
            size="sm"
            className="h-9 gap-1.5 text-xs"
            onClick={() => setIsVideoMode(true)}
          >
            <Video className="h-3.5 w-3.5" />
            {t("videoMode")}
          </Button>
          <Button
            variant={!isVideoMode ? "default" : "outline"}
            size="sm"
            className="h-9 gap-1.5 text-xs"
            onClick={() => setIsVideoMode(false)}
          >
            <Volume2 className="h-3.5 w-3.5" />
            {t("audioOnly")}
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Button
            variant={isMuted ? "outline" : "default"}
            size="icon"
            className="h-9 w-9"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            <span className="sr-only">{isMuted ? "Unmute" : "Mute"}</span>
          </Button>
          <Button
            variant={handRaised ? "default" : "outline"}
            size="icon"
            className={`h-9 w-9 ${handRaised ? 'bg-accent text-accent-foreground' : ''}`}
            onClick={() => setHandRaised(!handRaised)}
          >
            <Hand className="h-4 w-4" />
            <span className="sr-only">{t("raiseHand")}</span>
          </Button>
        </div>

        {handRaised && (
          <div className="mb-4 rounded-lg bg-accent/10 p-2 text-center text-xs text-accent font-medium">
            Your hand is raised. The teacher will see it.
          </div>
        )}

        {/* Chat */}
        <Card className="border-border/60">
          <div className="flex items-center justify-between p-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">{t("chat")}</h2>
            <Badge variant="secondary" className="text-[10px]">
              <Users className="h-3 w-3 mr-1" />
              {t("attendees")}: 24
            </Badge>
          </div>
          <ScrollArea className="h-56 p-3">
            <div className="flex flex-col gap-2">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex flex-col ${msg.sender === "You" ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] rounded-lg px-3 py-2 ${
                    msg.isTeacher
                      ? 'bg-primary/10 border border-primary/20'
                      : msg.sender === "You"
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                  }`}>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className={`text-[10px] font-semibold ${
                        msg.isTeacher ? 'text-primary' : msg.sender === "You" ? 'text-primary-foreground' : 'text-foreground'
                      }`}>
                        {msg.sender}
                        {msg.isTeacher && " (Teacher)"}
                      </span>
                      <span className={`text-[9px] ${msg.sender === "You" ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                        {msg.time}
                      </span>
                    </div>
                    <p className={`text-xs leading-relaxed ${msg.sender === "You" ? 'text-primary-foreground' : 'text-foreground'}`}>
                      {msg.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="flex items-center gap-2 p-3 border-t border-border">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="h-9 text-sm"
            />
            <Button size="icon" className="h-9 w-9 shrink-0" onClick={handleSend}>
              <Send className="h-4 w-4" />
              <span className="sr-only">{t("sendMessage")}</span>
            </Button>
          </div>
        </Card>

        {/* Download Recording */}
        <Button variant="outline" className="w-full mt-4 h-10 gap-2 text-sm">
          <Download className="h-4 w-4" />
          {t("downloadRecording")}
        </Button>
      </main>
      <BottomNav />
    </div>
  )
}
