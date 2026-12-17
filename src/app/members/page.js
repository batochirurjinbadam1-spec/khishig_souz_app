"use client";

import { supabase } from "@/lib/supabase/client";
import { ArrowLeft, UserPlus, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Members() {
  const [users, setUsers] = useState([]);
  const router = useRouter();

  async function fetchUsers() {
    const { data, error } = await supabase.from("members_souz").select("*");
    setUsers(data ?? []);
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-sky-50 to-blue-100">
      {/* Soft glows */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col px-4 py-8 md:py-12">
        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={() => router.back()}
            className="gap-2 text-sky-800 hover:bg-sky-100 hover:text-sky-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <Button
            onClick={() => router.push("/add_members")}
            className="gap-2 bg-sky-500 font-semibold text-white shadow-md shadow-sky-300/50 transition hover:bg-sky-600 hover:shadow-lg active:scale-[0.98]"
          >
            <UserPlus className="h-4 w-4" />
            Гишүүн нэмэх
          </Button>
        </div>

        <Card className="border-sky-100 bg-white/80 shadow-xl shadow-sky-200/50 backdrop-blur-md">
          <CardHeader className="items-center space-y-4 text-center">
            <img
              src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
              alt="khishig school logo"
              className="h-20 w-20 rounded-2xl object-contain shadow-md ring-4 ring-sky-100"
            />
            <div className="space-y-1">
              <CardTitle className="text-2xl font-bold text-sky-900">
                Гишүүд
              </CardTitle>
              <CardDescription className="text-sky-700/70">
                Нийт гишүүд: {users.length}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            {users.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-sky-200 bg-sky-50/50 py-12 text-center">
                <Users className="h-10 w-10 text-sky-300" />
                <p className="text-sm text-sky-700/70">
                  Одоогоор гишүүн байхгүй байна
                </p>
              </div>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {users.map((user, index) => (
                  <li
                    key={user.id ?? index}
                    className="flex items-center gap-3 rounded-xl border border-sky-100 bg-white/90 p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-500 text-lg font-semibold text-white shadow-md shadow-sky-300/50">
                      {user.names?.charAt(0)?.toUpperCase()}
                    </div>
                    <h2 className="truncate font-medium text-sky-900">
                      {user.names}
                    </h2>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}