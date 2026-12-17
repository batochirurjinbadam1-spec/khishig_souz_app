
   "use client";

import { toast } from "react-toastify";
import { useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowLeft,
  CalendarDays,
  Lock,
  Mail,
  User,
  UserPlus,
} from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [username, setUsername] = useState("");

  async function handleAdd() {
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });
    const responce = await supabase
      .from("members_souz")
      .insert({ names: username })
    if (error) {
      toast.error("Алдаа гарлаа, Дахин оролдонуу!", {
        position: "top-center",
        autoClose: 5000,
      });
    } else {
      toast.success("Operation successful", {
        autoClose: 3000,
        position: toast.POSITION.TOP_RIGHT,
      });
    }
;
  }

  const inputClass =
    "h-12 border-sky-200 bg-white/90 pl-10 focus-visible:ring-sky-300";
  const iconClass =
    "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400";

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-sky-50 to-blue-100">
      {/* Soft glows */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

      {/* Back button */}
      <Button
        type="button"
        variant="ghost"
        onClick={() => router.back()}
        className="absolute left-4 top-4 z-20 gap-2 text-sky-800 hover:bg-sky-100 hover:text-sky-900 md:left-8 md:top-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      {/* Content */}
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-16">
        <Card className="w-full max-w-md border-sky-100 bg-white/80 shadow-xl shadow-sky-200/50 backdrop-blur-md">
          <CardHeader className="items-center space-y-4 text-center">
            <img
              src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
              alt="khishig school logo"
              className="h-20 w-20 rounded-2xl object-contain shadow-md ring-4 ring-sky-100"
            />
            <div className="space-y-1">
              <CardTitle className="text-2xl font-bold text-sky-900">
                Гишүүн нэмэх нь
              </CardTitle>
              <CardDescription className="text-sky-700/70">
                Шинэ гишүүний мэдээллийг оруулна уу
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Account section */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                Account
              </p>

              <div className="relative">
                <Mail className={iconClass} />
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="relative">
                <Lock className={iconClass} />
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-sky-200 to-transparent" />

            {/* Profile section */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                Profile
              </p>

              <div className="relative">
                <User className={iconClass} />
                <Input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="relative">

              </div>
            </div>
          </CardContent>

          <CardFooter>
            <Button
              onClick={handleAdd}
              className="h-12 w-full gap-2 bg-sky-500 text-base font-semibold text-white shadow-md shadow-sky-300/50 transition hover:bg-sky-600 hover:shadow-lg active:scale-[0.98]"
            >
              <UserPlus className="h-4 w-4" />
              Нэмэх
            </Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}