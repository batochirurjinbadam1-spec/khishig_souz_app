"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Send } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Vote() {
  const router = useRouter()
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-sky-50 to-blue-100">
      <button onClick={()=>router.back()}> Back</button>
      {/* Pastel-blue star: half cut off by the left edge, rotating a full 360° */}
      <div className="pointer-events-none absolute -left-[350px] top-1/2 -translate-y-1/2 md:-left-[250px]">
        <img
          src="/star (1).png"
          alt="star"
          className="w-[600px] max-w-none select-none animate-[spin_40s_linear_infinite] opacity-90 md:w-[700px]"
        />
        
      </div>

      {/* Soft glows */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

      {/* Content */}
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 md:justify-end md:pr-[10%]">
        <Card className="w-full max-w-md border-sky-100 bg-white/80 shadow-xl shadow-sky-200/50 backdrop-blur-md">
          <CardHeader className="items-center space-y-4 text-center">
            <img
              src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
              alt="khishig school logo"
              className="h-20 w-20 rounded-full object-cover shadow-md ring-4 ring-sky-100"
            />
            <div className="space-y-1">
              <CardTitle className="text-2xl font-bold text-sky-900">
                Санал хүсэлт өгөх нь
              </CardTitle>
              <CardDescription className="text-sky-700/70">
                Таны санал бидэнд чухал
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <Input
              placeholder="Санал хүсэлт өгөх хэсэг"
              className="h-12 border-sky-200 bg-white/90 focus-visible:ring-sky-300"
            />
            <Button className="h-12 w-full gap-2 bg-sky-500 text-base font-semibold text-white shadow-md shadow-sky-300/50 transition hover:bg-sky-600 hover:shadow-lg active:scale-[0.98]">
              <Send className="h-4 w-4" />
              Илгээх
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}