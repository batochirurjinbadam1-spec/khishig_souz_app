"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "cn";

// Monday as the first day of the week
function startOfWeek(date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - diff);
  return d;
}

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

// Local "YYYY-MM-DD" key for a Date
function dayKey(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

// Parse "YYYY-MM-DD" (all-day events) as a local date
function parseDateOnly(str) {
  const [y, m, d] = str.split("-").map(Number);
  return new Date(y, m - 1, d);
}

const timeFmt = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

// Turn Google events into { "YYYY-MM-DD": [event, ...] }
function groupByDay(items) {
  const map = {};
  const push = (key, ev) => {
    (map[key] ||= []).push(ev);
  };

  for (const item of items) {
    const title = item.summary || "(No title)";
    const base = { id: item.id, title, location: item.location, link: item.htmlLink };

    if (item.start?.date) {
      // All-day event; Google's end date is exclusive
      const end = parseDateOnly(item.end.date);
      for (let d = parseDateOnly(item.start.date); d < end; d = addDays(d, 1)) {
        push(dayKey(d), { ...base, allDay: true, sort: 0 });
      }
    } else if (item.start?.dateTime) {
      const start = new Date(item.start.dateTime);
      const end = new Date(item.end.dateTime);
      push(dayKey(start), {
        ...base,
        allDay: false,
        sort: start.getTime(),
        time: `${timeFmt.format(start)} – ${timeFmt.format(end)}`,
      });
    }
  }

  for (const key in map) map[key].sort((a, b) => a.sort - b.sort);
  return map;
}

export default function CalendarPage() {
  const today = new Date();
  const [weekStart, setWeekStart] = useState(() => startOfWeek(today));
  const [selected, setSelected] = useState(today);
  const [events, setEvents] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );
  const weekEnd = days[6];

  // Load events for the visible week
  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      timeMin: weekStart.toISOString(),
      timeMax: addDays(weekStart, 7).toISOString(),
    });
    const url = `/api/calendar?${params}`;

    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load events.");
        return data;
      })
      .then((data) => setEvents(groupByDay(data.items || [])))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [weekStart]);

  const rangeLabel = useMemo(() => {
    const sameMonth = weekStart.getMonth() === weekEnd.getMonth();
    const startFmt = new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
    }).format(weekStart);
    const endFmt = new Intl.DateTimeFormat("en-US", {
      month: sameMonth ? undefined : "long",
      day: "numeric",
      year: "numeric",
    }).format(weekEnd);
    return `${startFmt} – ${endFmt}`;
  }, [weekStart, weekEnd]);

  const selectedLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(selected);

  const selectedEvents = events[dayKey(selected)] || [];

  const goToday = () => {
    setWeekStart(startOfWeek(new Date()));
    setSelected(new Date());
  };

  return (
    <div className="mx-auto w-full max-w-4xl p-4 sm:p-6">
      <div className="mb-6 flex items-center gap-3">
        <img
          src="https://academy.zangia.mn/l/f/5/VD-VPIJ6PY-8GKJNUJ-VS5BYDU-EH.jpg"
          alt="khisig school logo"
          className="h-12 w-12 rounded-full object-cover"
        />
        <h1 className="text-2xl font-semibold text-blue-900">Calendar</h1>
      </div>

      <Card className="border-blue-100">
        <CardContent className="p-4 sm:p-6">
          {/* Week header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-medium text-blue-900">{rangeLabel}</h2>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 text-blue-700 hover:bg-blue-50"
                onClick={goToday}
              >
                Today
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 border-blue-200 text-blue-700 hover:bg-blue-50"
                aria-label="Previous week"
                onClick={() => setWeekStart((w) => addDays(w, -7))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 border-blue-200 text-blue-700 hover:bg-blue-50"
                aria-label="Next week"
                onClick={() => setWeekStart((w) => addDays(w, 7))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Week days */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {days.map((day) => {
              const isToday = isSameDay(day, today);
              const isSelected = isSameDay(day, selected);
              const isWeekend = day.getDay() === 0 || day.getDay() === 6;
              const count = (events[dayKey(day)] || []).length;

              return (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => setSelected(day)}
                  aria-pressed={isSelected}
                  aria-current={isToday ? "date" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-lg border px-1 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:py-4",
                    isSelected
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-transparent hover:bg-blue-50",
                    !isSelected && isWeekend && "text-slate-400"
                  )}
                >
                  <span className="text-xs font-medium sm:text-sm">
                    {new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(day)}
                  </span>
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full text-base font-semibold sm:h-9 sm:w-9 sm:text-lg",
                      isToday &&
                        !isSelected &&
                        "bg-blue-100 text-blue-700 ring-1 ring-blue-300"
                    )}
                  >
                    {day.getDate()}
                  </span>
                  {/* Event dots (max 3) */}
                  <span className="flex h-1.5 gap-0.5">
                    {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                      <span
                        key={i}
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          isSelected ? "bg-white" : "bg-blue-500"
                        )}
                      />
                    ))}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected day events */}
          <div className="mt-6 rounded-lg border border-blue-100 bg-blue-50/50 p-4">
            <h3 className="font-medium text-blue-900">{selectedLabel}</h3>

            {error ? (
              <p className="mt-2 text-sm text-red-600">{error}</p>
            ) : loading ? (
              <p className="mt-2 text-sm text-slate-500">Loading events…</p>
            ) : selectedEvents.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">No events for this day.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {selectedEvents.map((ev, i) => (
                  <li
                    key={`${ev.id}-${i}`}
                    className="rounded-md border border-blue-100 border-l-4 border-l-blue-600 bg-white p-3"
                  >
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-blue-900 hover:underline"
                    >
                      {ev.title}
                    </a>
                    <p className="text-sm text-slate-500">
                      {ev.allDay ? "All day" : ev.time}
                    </p>
                    {ev.location && (
                      <p className="text-sm text-slate-500">{ev.location}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}