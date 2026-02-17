"use client"

import { useState } from "react"
import { Header } from "@/components/shared/header"
import { useLanguage } from "@/lib/language-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Phone, UserCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const { t } = useLanguage()
  const [otpSent, setOtpSent] = useState(false)
  const [phone, setPhone] = useState("")

  return (
    <div className="min-h-screen bg-background">
      <Header showBack backHref="/" />
      <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-md flex-col items-center justify-center px-4 py-8">
        <Card className="w-full">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Phone className="h-7 w-7 text-primary" />
            </div>
            <CardTitle className="text-xl">{t("login")}</CardTitle>
            <CardDescription className="text-sm">
              Use your phone number to sign in
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="login">{t("login")}</TabsTrigger>
                <TabsTrigger value="register">{t("register")}</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                {!otpSent ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone-login" className="text-sm font-medium">
                        {t("phoneNumber")}
                      </Label>
                      <div className="flex gap-2">
                        <div className="flex h-10 items-center rounded-md border border-input bg-muted px-3 text-sm text-muted-foreground">
                          +91
                        </div>
                        <Input
                          id="phone-login"
                          type="tel"
                          placeholder="98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="h-10 text-base"
                        />
                      </div>
                    </div>
                    <Button
                      className="h-12 w-full gap-2 text-base"
                      onClick={() => setOtpSent(true)}
                    >
                      {t("sendOTP")}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-center text-sm text-muted-foreground">
                      OTP sent to +91 {phone}
                    </p>
                    <div className="flex justify-center">
                      <InputOTP maxLength={6}>
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                    <Button className="h-12 w-full text-base" asChild>
                      <Link href="/dashboard">{t("verifyOTP")}</Link>
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full text-sm"
                      onClick={() => setOtpSent(false)}
                    >
                      Change phone number
                    </Button>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="register" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name-register" className="text-sm font-medium">
                    {t("name")}
                  </Label>
                  <Input id="name-register" placeholder="Enter your full name" className="h-10 text-base" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone-register" className="text-sm font-medium">
                    {t("phoneNumber")}
                  </Label>
                  <div className="flex gap-2">
                    <div className="flex h-10 items-center rounded-md border border-input bg-muted px-3 text-sm text-muted-foreground">
                      +91
                    </div>
                    <Input id="phone-register" type="tel" placeholder="98765 43210" className="h-10 text-base" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="class-register" className="text-sm font-medium">
                    Class / Grade
                  </Label>
                  <Input id="class-register" placeholder="e.g. Class 8" className="h-10 text-base" />
                </div>
                <Button className="h-12 w-full gap-2 text-base">
                  {t("sendOTP")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </TabsContent>
            </Tabs>

            <div className="mt-6 border-t border-border pt-4">
              <Button variant="outline" className="h-12 w-full gap-2 text-base" asChild>
                <Link href="/dashboard">
                  <UserCircle className="h-5 w-5" />
                  {t("guestAccess")}
                </Link>
              </Button>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Guest mode allows offline access to downloaded content
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
