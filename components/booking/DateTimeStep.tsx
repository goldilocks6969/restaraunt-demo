"use client";

import { useEffect } from "react";
import { format, addDays, startOfToday, isSameDay } from "date-fns";
import { Calendar as CalendarIcon, Clock, Users } from "lucide-react";
import { cn } from "@/lib/utils";

// Generate next 14 days for date selection
const getAvailableDates = () => {
    const today = startOfToday();
    const dates = [];
    for (let i = 0; i < 14; i++) {
        dates.push(addDays(today, i));
    }
    return dates;
};

// Generate time slots (5:00 PM - 10:30 PM)
const timeSlots = [
    "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
    "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
    "9:00 PM", "9:30 PM", "10:00 PM", "10:30 PM"
];

const partySizes = [2, 3, 4, 5, 6, 7, 8];

interface DateTimeStepProps {
    selectedDate: Date | null;
    setSelectedDate: (date: Date) => void;
    selectedTime: string | null;
    setSelectedTime: (time: string) => void;
    partySize: number | null;
    setPartySize: (size: number) => void;
    onNext: () => void;
}

export function DateTimeStep({
    selectedDate, setSelectedDate,
    selectedTime, setSelectedTime,
    partySize, setPartySize,
    onNext
}: DateTimeStepProps) {
    const dates = getAvailableDates();

    const handleNext = () => {
        console.log("Next Clicked with state:", { selectedDate, selectedTime, partySize });
        if (selectedDate && selectedTime && partySize) {
            console.log("Step 1 Valid to proceed");
            onNext();
        } else {
            console.log("Step 1 Missing Selections");
            alert("Please select a date, time, and party size to continue.");
        }
    };

    // Set default guests if not set
    useEffect(() => {
        if (!partySize) {
            setPartySize(2);
            console.log("Setting default party size to 2");
        }
    }, []);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Section: Date Selection */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-terracotta mb-2">
                    <CalendarIcon className="w-5 h-5" />
                    <h3 className="text-xl font-display text-stone-800">Select Date</h3>
                </div>

                {/* Horizontal Date Scroller */}
                <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
                    {dates.map((date) => {
                        const isSelected = selectedDate && isSameDay(date, selectedDate);
                        return (
                            <button
                                key={date.toISOString()}
                                type="button"
                                onClick={() => {
                                    console.log("Date clicked:", date);
                                    setSelectedDate(date);
                                }}
                                className={cn(
                                    "flex-shrink-0 flex flex-col items-center justify-center w-16 h-20 rounded-xl border transition-all duration-300",
                                    isSelected
                                        ? "bg-terracotta border-terracotta text-white shadow-lg scale-105"
                                        : "bg-white border-stone-200 text-stone-600 hover:border-terracotta/50 hover:bg-orange-50"
                                )}
                            >
                                <span className={cn("text-xs font-medium uppercase", isSelected ? "text-white/80" : "text-stone-400")}>{format(date, "EEE")}</span>
                                <span className="text-xl font-bold">{format(date, "d")}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Section: Time Selection */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-terracotta mb-2">
                    <Clock className="w-5 h-5" />
                    <h3 className="text-xl font-display text-stone-800">Select Time</h3>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {timeSlots.map((time) => {
                        const isSelected = selectedTime === time;
                        return (
                            <button
                                key={time}
                                type="button"
                                onClick={() => {
                                    console.log("Time clicked:", time);
                                    setSelectedTime(time);
                                }}
                                className={cn(
                                    "py-2 px-1 rounded-lg border text-sm font-medium transition-all duration-200",
                                    isSelected
                                        ? "bg-terracotta border-terracotta text-white shadow-md"
                                        : "bg-white border-stone-200 text-stone-600 hover:border-terracotta/50 hover:bg-orange-50"
                                )}
                            >
                                {time}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Section: Party Size */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-terracotta mb-2">
                    <Users className="w-5 h-5" />
                    <h3 className="text-xl font-display text-stone-800">Party Size</h3>
                </div>

                <div className="flex flex-wrap gap-3">
                    {partySizes.map((size) => {
                        const isSelected = partySize === size;
                        return (
                            <button
                                key={size}
                                type="button"
                                onClick={() => {
                                    console.log("Party Size clicked:", size);
                                    setPartySize(size);
                                }}
                                className={cn(
                                    "w-12 h-12 rounded-full border flex items-center justify-center text-lg font-medium transition-all duration-200",
                                    isSelected
                                        ? "bg-terracotta border-terracotta text-white shadow-md"
                                        : "bg-white border-stone-200 text-stone-600 hover:border-terracotta/50 hover:bg-orange-50"
                                )}
                            >
                                {size}
                            </button>
                        );
                    })}
                    <button
                        type="button"
                        onClick={() => {
                            console.log("Party Size 8+ clicked");
                            setPartySize(21);
                        }}
                        className={cn(
                            "h-12 px-4 rounded-full border flex items-center justify-center text-sm font-medium transition-all duration-200 bg-white border-stone-200 text-stone-600 hover:border-terracotta/50 hover:bg-orange-50"
                        )}
                        title="For larger parties, please contact us."
                    >
                        8+
                    </button>
                </div>
                {partySize && partySize > 20 && (
                    <div className="p-4 bg-orange-50 border border-orange-100 rounded-lg text-stone-700 text-sm">
                        For parties larger than 8, please contact us directly at (555) 123-4567 to arrange your booking.
                    </div>
                )}
            </div>

            <div className="pt-6">
                <button
                    type="button"
                    onClick={handleNext}
                    className="w-full bg-terracotta text-white py-4 rounded-xl font-medium text-lg shadow-lg shadow-terracotta/20 hover:bg-terracotta/90 transition-all active:scale-[0.98]"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}
