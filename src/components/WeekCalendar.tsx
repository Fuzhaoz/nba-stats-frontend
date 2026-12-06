import { useState, useRef, useEffect } from "react";
import { CalendarDays } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { enUS } from "react-day-picker/locale";
import { getTodayDate, addDays } from "../utils/dateUtils";

import "react-day-picker/style.css";

interface WeekCalendarProps {
    selectedDate: string;
    onDateChange: (date: string) => void;
}

export default function WeekCalendar({
    selectedDate,
    onDateChange
}: WeekCalendarProps) {

    // Store the displayed week
    const [weekStart, setWeekStart] = useState(
        getStartOfWeek(selectedDate)
    );

    // Control calendar visibility
    const [calendarOpen, setCalendarOpen] = useState(false);

    // Reference to the calendar container
    const calendarRef = useRef<HTMLDivElement>(null);

    // Generate seven days for the displayed week
    const days = Array.from({ length: 7 }, (_, index) =>
        addDays(weekStart, index)
    );

    // Close the calendar when clicking outside
    useEffect(() => {
        if (!calendarOpen) return;

        function handleClickOutside(event: MouseEvent) {
            if (
                calendarRef.current &&
                !calendarRef.current.contains(event.target as Node)
            ) {
                setCalendarOpen(false);
            }
        }

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setCalendarOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [calendarOpen]);

    // Navigate to the selected date
    function handleDateSelect(date: string) {
        if (!date) return;

        setWeekStart(getStartOfWeek(date));
        onDateChange(date);
        setCalendarOpen(false);
    }

    return (
        <div className="rounded-xl bg-slate-900 p-3 sm:p-5">

            {/* Calendar navigation */}
            <div className="mb-5 flex items-center justify-between gap-2">

                {/* Previous week */}
                <button
                    type="button"
                    aria-label="Previous week"
                    onClick={() => setWeekStart(addDays(weekStart, -7))}
                    className="cursor-pointer transition-colors hover:text-orange-400"
                >
                    ←
                </button>

                {/* Month heading and calendar */}
                <div
                    ref={calendarRef}
                    className="relative flex items-center gap-2 sm:gap-3"
                >
                    <h2 className="text-sm font-semibold text-white sm:text-lg">
                        {formatMonth(addDays(weekStart, 3))}
                    </h2>

                    <button
                        type="button"
                        aria-label="Select a date"
                        aria-expanded={calendarOpen}
                        onClick={() => setCalendarOpen(prev => !prev)}
                        className={`cursor-pointer transition-colors hover:text-orange-400 ${calendarOpen
                                ? "text-orange-500"
                                : "text-slate-400"
                            }`}
                    >
                        <CalendarDays size={20} />
                    </button>

                    {/* Calendar popup */}
                    {calendarOpen && (
                        <div className="absolute left-1/2 top-full z-50 mt-3 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-2xl">

                            <DayPicker
                                mode="single"
                                locale={enUS}
                                selected={new Date(`${selectedDate}T12:00:00`)}
                                defaultMonth={new Date(`${weekStart}T12:00:00`)}
                                captionLayout="dropdown"
                                startMonth={new Date(1946, 0)}
                                endMonth={new Date(new Date().getFullYear() + 1, 11)}
                                showOutsideDays
                                onSelect={date => {
                                    if (date) {
                                        handleDateSelect(formatLocalDate(date));
                                    }
                                }}
                                className="courtside-calendar"
                            />

                            {/* Calendar footer */}
                            <div className="mt-3 flex items-center justify-between border-t border-slate-700 pt-3">

                                <span className="text-xs text-slate-400">
                                    Select game date
                                </span>

                                <button
                                    type="button"
                                    onClick={() => handleDateSelect(getTodayDate())}
                                    className="cursor-pointer text-sm font-semibold text-orange-400 hover:text-orange-300"
                                >
                                    Today
                                </button>

                            </div>
                        </div>
                    )}
                </div>

                {/* Today and next week */}
                <div className="flex items-center gap-3">

                    <button
                        type="button"
                        onClick={() => handleDateSelect(getTodayDate())}
                        className="cursor-pointer rounded-lg bg-orange-500 px-3 py-1 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                    >
                        Today
                    </button>

                    <button
                        type="button"
                        aria-label="Next week"
                        onClick={() => setWeekStart(addDays(weekStart, 7))}
                        className="cursor-pointer transition-colors hover:text-orange-400"
                    >
                        →
                    </button>

                </div>
            </div>

            {/* Weekly date selection */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2">

                {days.map(date => (
                    <button
                        key={date}
                        type="button"
                        onClick={() => onDateChange(date)}
                        className={`cursor-pointer rounded-lg px-1 py-3
                            text-center transition-colors sm:p-3 ${date === selectedDate
                                ? "bg-orange-500 text-white"
                                : "text-slate-300 hover:bg-slate-800"
                            }`}
                    >
                        <div className="text-xs sm:text-sm">
                            {formatWeekday(date)}
                        </div>

                        <div className="mt-2 text-base font-bold sm:text-lg">
                            {Number(date.slice(8))}
                        </div>

                    </button>
                ))}

            </div>
        </div>
    );
}

// Convert a local Date object to YYYY-MM-DD
function formatLocalDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Get the first day of the week
function getStartOfWeek(date: string): string {
    const day = new Date(`${date}T12:00:00Z`).getUTCDay();
    return addDays(date, -day);
}

// Format the month and year
function formatMonth(date: string): string {
    return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });
}

// Format the weekday name
function formatWeekday(date: string): string {
    return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
        weekday: "short",
        timeZone: "UTC"
    });
}

// Format game time using the local timezone
export function formatGameTime(datetime: string): string {
    return new Date(datetime).toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit"
    });
}