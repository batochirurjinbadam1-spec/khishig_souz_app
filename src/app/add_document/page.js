"use client"
import { useEffect, useState} from "react"
import { CheckCircle2, AlertCircle, FileText, Heading, Loader2 } from "lucide-react"
import { supabase } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const LOGO =
  "https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"



export default function AddDocument() {
  const [subject, setSubject] = useState("")
  const [report, setReport] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)
  const [currentUserid, setCurrentUserid] = useState("")

  useEffect(() => {
    async function getCurrentUserid() {
      const { data } = await supabase.auth.getUser()
      setCurrentUserid(data.user?.id ?? null)
    }
    getCurrentUserid()
  }, [])

  const canSubmit =
    !loading && !!subject.trim() && !!report.trim() && !!currentUserid

  async function handleAddDocument(e) {
    e.preventDefault()
    if (!canSubmit) return

    setLoading(true)
    setStatus(null)

    const { error } = await supabase.from("document").insert({
      document: report.trim(),
      user_id: currentUserid,
      subject_name: subject.trim(),
    })

    setLoading(false)

    if (error) {
      console.error(error)
      setStatus("error")
      return
    }

    setStatus("success")
    setSubject("")
    setReport("")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-lg shadow-sm">
        <CardHeader className="items-center space-y-3 text-center">
          <Avatar className="size-16 ring-2 ring-blue-100 ring-offset-2">
            <AvatarImage src={LOGO} alt="khishig school logo" />
            <AvatarFallback>СӨУЗ</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <CardTitle className="text-2xl text-slate-900">Тайлан нэмэх</CardTitle>
            <CardDescription>
              Гарчиг болон тайлангаа доор бичээд хадгална уу.
            </CardDescription>
          </div>
        </CardHeader>

        <form onSubmit={handleAddDocument}>
          <CardContent className="space-y-5">
            {/* Subject */}
            <div className="space-y-2">
              <Label htmlFor="subject">Гарчиг</Label>
              <div className="relative">
                <Heading className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value)
                    if (status) setStatus(null)
                  }}
                  placeholder="Гарчиг"
                  className="pl-9"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Report */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="report" className="flex items-center gap-1.5">
                  <FileText className="size-4 text-slate-400" />
                  Тайлан
                </Label>
                <span className="text-xs text-slate-400">{report.length} тэмдэгт</span>
              </div>
              <Textarea
                id="report"
                value={report}
                onChange={(e) => {
                  setReport(e.target.value)
                  if (status) setStatus(null)
                }}
                placeholder="Тайлангаа энд бичнэ үү..."
                className="min-h-40 resize-y"
                disabled={loading}
              />
            </div>

            {status === "success" && (
              <Alert className="border-blue-200 bg-blue-50 text-blue-900">
                <CheckCircle2 className="size-4 text-blue-600" />
                <AlertDescription>Тайлан амжилттай нэмэгдлээ.</AlertDescription>
              </Alert>
            )}

            {status === "error" && (
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertDescription>Алдаа гарлаа. Дахин оролдоно уу.</AlertDescription>
              </Alert>
            )}
          </CardContent>

          <CardFooter>
            <Button
              type="submit"
              disabled={!canSubmit}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Нэмж байна...
                </>
              ) : (
                "Нэмэх"
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}