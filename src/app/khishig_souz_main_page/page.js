"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { CalendarDays, ClipboardList, FileText, User, Users, Sparkles, Target, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

const LOGO =
  "https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"

const menu = [
  { label: "Хуанли", icon: CalendarDays, href: "/calendar" },
  { label: "Төлөвлөгөө", icon: ClipboardList, href: "/plan" },
  { label: "Тайлан", icon: FileText, href: "/document" },
  { label: "Гишүүд", icon: Users, href: "/members" },
  { label: "Санал өгөх нь", icon: Users, href: "/vote_on_members" },
  { label: "Хэрэглэгч", icon: User, href: "/user" },
]

const pillars = [
  { title: "Итгэл", text: "Believe in the goal", icon: Sparkles },
  { title: "Зүтгэл", text: "Work for it every day", icon: Target },
  { title: "Амжилт", text: "Celebrate the result", icon: Trophy },
]

export default function KhishigSouzMainPage() {
  const router = useRouter()
  const [active, setActive] = useState("Calendar")

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-100/60">
      <style>{`
        @keyframes shine {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; }
        }
      `}</style>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="logo-pastel-blue" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.576
                    0 0 0 0 0.773
                    0 0 0 0 0.992
                    -0.53 -1.79 -0.18 0 2.3"
          />
        </filter>
      </svg>

      {/* Soft ambient blobs */}
      <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full bg-sky-200/50 blur-3xl" />

      {/* Top bar */}
      <header className="z-20 flex h-16 items-center justify-between border-b border-blue-100/80 bg-white/70 px-4 backdrop-blur-xl md:px-6">
        <div className="flex items-center gap-3">
          <Avatar className="size-10 ring-2 ring-blue-200 ring-offset-2 ring-offset-white">
            <AvatarImage src={LOGO} alt="khishig souz logo" />
            <AvatarFallback>СӨУЗ</AvatarFallback>
          </Avatar>
          <div className="leading-tight">
            <h1 className="text-xl font-bold tracking-wide text-blue-900">СӨУЗ</h1>
            <p className="hidden text-xs text-slate-500 sm:block">Student Council</p>
          </div>
        </div>

        <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          {active}
        </span>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left bar */}
        <aside className="z-20 flex w-16 flex-col gap-1.5 border-r border-blue-100/80 bg-white/70 p-2 backdrop-blur-xl md:w-60 md:p-4">
          <p className="mb-2 hidden px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 md:block">
            Menu
          </p>
          {menu.map(({ label, icon: Icon, href }) => {
            const isActive = active === label
            return (
              <Button
                key={label}
                variant="ghost"
                onClick={() => {
                  setActive(label)
                  router.push(href)
                }}
                aria-current={isActive ? "page" : undefined}
                className={`group relative h-11 justify-center gap-3 rounded-xl transition-all duration-200 md:justify-start ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500 to-sky-500 text-white shadow-md shadow-blue-300/50 hover:from-blue-500 hover:to-sky-500 hover:text-white"
                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                <Icon
                  className={`size-5 transition-transform duration-200 ${
                    isActive ? "" : "group-hover:scale-110"
                  }`}
                />
                <span className="hidden md:inline">{label}</span>
              </Button>
            )
          })}
        </aside>

        {/* Main section */}
        <main className="relative flex flex-1 flex-col items-center justify-center gap-10 overflow-hidden px-4">
          {/* Background logo: circle only, pastel blue */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full sm:size-[38rem] lg:size-[46rem]"
            style={{ animation: "float 7s ease-in-out infinite" }}
          >
            <img
              src={LOGO}
              alt=""
              className="size-full object-cover opacity-50"
              style={{ filter: "url(#logo-pastel-blue)" }}
            />
          </div>

          {/* Shining motto */}
          <div
            className="relative z-10 text-center"
            style={{ animation: "fade-up 0.8s ease-out both" }}
          >
            <h2
              className="bg-[linear-gradient(110deg,#1e3a8a_35%,#ffffff_50%,#1e3a8a_65%)] bg-[length:200%_100%] bg-clip-text px-4 text-4xl font-extrabold tracking-wide text-transparent drop-shadow-sm sm:text-6xl"
              style={{ animation: "shine 4s linear infinite" }}
            >
              Итгэл, Зүтгэл, Амжилт
            </h2>
            <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-blue-400 to-sky-300" />
          </div>

          {/* Pillar cards */}
          <div className="relative z-10 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {pillars.map(({ title, text, icon: Icon }, i) => (
              <div
                key={title}
                className="group rounded-2xl border border-white/70 bg-white/60 p-5 text-center shadow-sm shadow-blue-200/40 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-lg hover:shadow-blue-200/60"
                style={{ animation: `fade-up 0.8s ease-out ${0.2 + i * 0.15}s both` }}
              >
                <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-semibold text-blue-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}