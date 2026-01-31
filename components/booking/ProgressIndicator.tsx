"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
    currentStep: number;
}

const steps = [
    { id: 1, label: "Date & Time" },
    { id: 2, label: "Details" },
    { id: 3, label: "Confirm" },
];

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
    return (
        <div className="w-full max-w-md mx-auto mb-10">
            <div className="relative flex justify-between">
                {/* Background Line */}
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-stone-200 -translate-y-1/2 z-0" />

                {/* Active Line (Animated) */}
                <motion.div
                    className="absolute top-1/2 left-0 h-[2px] bg-terracotta -translate-y-1/2 z-0"
                    initial={{ width: "0%" }}
                    animate={{
                        width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
                    }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                />

                {steps.map((step) => {
                    const isCompleted = currentStep > step.id;
                    const isActive = currentStep === step.id;

                    return (
                        <div key={step.id} className="relative z-10 flex flex-col items-center">
                            <motion.div
                                className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors duration-300 bg-cream",
                                    isActive
                                        ? "border-terracotta text-terracotta"
                                        : isCompleted
                                            ? "border-terracotta bg-terracotta text-white"
                                            : "border-stone-300 text-stone-400"
                                )}
                                initial={false}
                                animate={{
                                    scale: isActive ? 1.1 : 1,
                                }}
                            >
                                {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                            </motion.div>
                            <span
                                className={cn(
                                    "mt-2 text-xs font-medium uppercase tracking-wider transition-colors duration-300",
                                    isActive || isCompleted ? "text-terracotta" : "text-stone-400"
                                )}
                            >
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
