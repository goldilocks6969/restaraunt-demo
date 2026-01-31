"use client";

import { useFormContext } from "react-hook-form";
import { BookingFormData } from "@/lib/types";
import { cn } from "@/lib/utils";
import { User, Mail, Phone, MessageSquare } from "lucide-react";

export function GuestDetailsStep({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
    const { register, formState: { errors }, trigger } = useFormContext<BookingFormData>();

    const handleNext = async () => {
        const isValid = await trigger(["name", "email", "phone", "specialRequests"]);
        if (isValid) {
            onNext();
        }
    };

    // Helper for input styling
    const inputClasses = (error: boolean) => cn(
        "w-full px-4 py-3 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20 transition-all",
        error
            ? "border-red-300 focus:border-red-500"
            : "border-stone-200 focus:border-terracotta"
    );

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-4">
                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-600">
                        <User className="w-4 h-4 text-terracotta" />
                        Full Name
                    </label>
                    <input
                        {...register("name")}
                        className={inputClasses(!!errors.name)}
                        placeholder="e.g. Jane Doe"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm">{errors.name.message}</p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-stone-600">
                            <Mail className="w-4 h-4 text-terracotta" />
                            Email Address
                        </label>
                        <input
                            {...register("email")}
                            className={inputClasses(!!errors.email)}
                            placeholder="jane@example.com"
                            type="email"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm">{errors.email.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-medium text-stone-600">
                            <Phone className="w-4 h-4 text-terracotta" />
                            Phone Number
                        </label>
                        <input
                            {...register("phone")}
                            className={inputClasses(!!errors.phone)}
                            placeholder="(555) 123-4567"
                            type="tel"
                        />
                        {errors.phone && (
                            <p className="text-red-500 text-sm">{errors.phone.message}</p>
                        )}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-stone-600">
                        <MessageSquare className="w-4 h-4 text-terracotta" />
                        Special Requests (Optional)
                    </label>
                    <textarea
                        {...register("specialRequests")}
                        className={cn(inputClasses(false), "min-h-[100px] resize-none")}
                        placeholder="Dietary restrictions, special occasion, seating preference..."
                    />
                </div>
            </div>

            <div className="flex gap-4 pt-6">
                <button
                    type="button"
                    onClick={onBack}
                    className="w-1/3 px-6 py-4 rounded-xl font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors"
                >
                    Back
                </button>
                <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 bg-terracotta text-white py-4 rounded-xl font-medium text-lg shadow-lg shadow-terracotta/20 hover:bg-terracotta/90 transition-all active:scale-[0.98]"
                >
                    Review Booking
                </button>
            </div>
        </div>
    );
}
