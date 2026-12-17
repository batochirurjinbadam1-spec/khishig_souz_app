"use client"
import { motion } from "framer-motion";
import { LogIn, MessageSquare, Mic, Sprout, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

const goals = [
  {
    no: "№1",
    icon: Mic,
    title: "Сурагчдын дуу хоолой, оролцоог институцийн түвшинд бэхжүүлэх",
    text: "Сургуулийн удирдлага болон сурагчдын хоорондох эргэх холбоог албажуулж, бодлого шийдвэр гаргах түвшинд сурагчдын санал санаачилгыг бодитоор тусгах тогтолцоог бүрдүүлэх.",
  },
  {
    no: "№2",
    icon: Sprout,
    title: "Сурагчдын хувь хүний хөгжил, манлайллын чадавхыг дээшлүүлэх",
    text: "Суралцагчдын чөлөөт цагийг үр бүтээлтэй өнгөрүүлэх, нийгмийн идэвх оролцоог нэмэгдүүлэх чиглэлээр олон талт клуб, сургалт, хөтөлбөрүүдийг системтэйгээр хэрэгжүүлж, тэдний багаар ажиллах болон манлайлах ур чадварыг хөгжүүлэх.",
  },
  {
    no: "№3",
    icon: ShieldCheck,
    title: "Эерэг, хүртээмжтэй, аюулгүй суралцах орчныг төлөвшүүлэх",
    text: "Сургуулийн дотоод соёл, ёс зүйн хэм хэмжээг сахиулах, үе тэнгийнхний дунд эерэг харилцаа, харилцан хүндлэлийг бий болгох замаар сурагч бүрийн сурч хөгжих тэгш боломжийг хангах.",
  },
];

export default function Home() {
  const router = useRouter()
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3">
            <img
              src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
              alt="Хишиг сургуулийн лого"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-blue-100"
            />
            <span className="text-lg font-semibold tracking-tight text-blue-700">Хишиг СӨУЗ</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden text-blue-700 hover:bg-blue-50 sm:inline-flex" onClick={()=>router.push("/")}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Санал хүсэлт илгээх
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => router.push("/login_page")}>
              <LogIn className="mr-2 h-4 w-4" />
              Нэвтрэх
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-sky-100 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mx-auto flex max-w-4xl flex-col items-center px-5 py-20 text-center sm:py-28"
        >
          <img
            src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
            alt="Хишиг сургуулийн лого"
            className="mb-6 h-24 w-24 rounded-full object-cover shadow-lg ring-4 ring-white"
          />
          <Badge variant="secondary" className="mb-4 bg-blue-50 text-blue-700 hover:bg-blue-50">
            Сурагчдын өөрөө удирдлагын зөвлөл
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Хишиг <span className="text-blue-600">СӨУЗ</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
            Сурагчдын санал, санаачилгыг сургуулийн шийдвэр болгон хөгжүүлдэг нэгдсэн дуу хоолой.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700" onClick={() => router.push("/login_page")}>
              <LogIn className="mr-2 h-4 w-4" />
              Нэвтрэх
            </Button>
            <Button size="lg" variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50" onClick={()=>router.push("/vote")}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Санал хүсэлт илгээх
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Goals */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">Бидний зорилго</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {goals.map(({ no, icon: Icon, title, text }) => (
            <Card
              key={no}
              className="border-slate-200 transition-shadow hover:shadow-lg hover:shadow-blue-100"
            >
              <CardHeader>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold text-blue-600">{no}</span>
                </div>
                <CardTitle className="text-lg leading-snug">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed text-slate-600">{text}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Members */}
      <section className="border-t border-slate-200 bg-blue-50/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-14 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
            <Users className="h-6 w-6" />
          </span>
          <h2 className="text-2xl font-semibold tracking-tight">Гишүүд</h2>
        </div>
      </section>
    </main>
  );
}