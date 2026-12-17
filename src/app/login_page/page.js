"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { sup } from "framer-motion/client"
import { supabase } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"



export default function login_page() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function handleLogin() {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) {
            toast.error("Таны нэвтрэх email юм уу таны password буруу байна!", {
  position: "top-center",
  autoClose: 5000,
});
        } else {
            router.push("/khishig_souz_main_page")
        }
        
    }
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-white via-blue-50 to-blue-100">
            {/* soft blue glows */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 right-1/3 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />

            {/* big rotating pastel-blue star, half cut off by the LEFT screen edge */}
            <img
                src="/star.png"
                alt="star"
                draggable={false}
                className="pointer-events-none absolute top-1/2 -left-[450px] h-[900px] w-[900px] max-w-none -translate-y-1/2 animate-[spin_40s_linear_infinite] select-none"
            />
             <button onClick={()=>router.back()}> Back</button>
            {/* login card (moved to the right so it doesn't cover the star) */}
            <div className="relative z-10 flex min-h-screen items-center justify-center px-4 lg:justify-end lg:pr-[12%]">
                <Card className="w-full max-w-md rounded-3xl border-white/60 bg-white/70 shadow-2xl shadow-blue-500/10 backdrop-blur-xl">
                    <CardContent className="flex flex-col gap-6 p-8">
                        <div className="flex flex-col items-center gap-4">
                            <img
                                src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
                                alt="khishg school logo"
                                className="h-20 w-20 rounded-2xl object-contain shadow-md ring-4 ring-blue-100"
                            />
                            <div className="text-center">
                                <h1 className="text-3xl font-bold tracking-tight text-blue-700">
                                    Нэвтрэх
                                </h1>
                                <p className="mt-1 text-sm text-slate-500">Khishig School</p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="email" className="text-slate-700">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Email"
                                    className="h-11 rounded-xl border-blue-100 bg-white/80 focus-visible:ring-blue-500"
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="password" className="text-slate-700">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Password"
                                    className="h-11 rounded-xl border-blue-100 bg-white/80 focus-visible:ring-blue-500"
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <Button className="h-11 w-full rounded-xl bg-blue-600 text-base font-semibold shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700" onClick={handleLogin}
                           > Нэвтрэх
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}