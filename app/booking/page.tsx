"use client";

import { useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingFormData } from "@/lib/types";
import { ProgressIndicator } from "@/components/booking/ProgressIndicator";
import { DateTimeStep } from "@/components/booking/DateTimeStep";
import { GuestDetailsStep } from "@/components/booking/GuestDetailsStep";
import { ConfirmationStep } from "@/components/booking/ConfirmationStep";
import Layout from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(1);

    // Explicit state for Step 1
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [partySize, setPartySize] = useState<number | null>(null);

    const methods = useForm<BookingFormData>({
        resolver: zodResolver(bookingSchema),
        mode: "onBlur",
        defaultValues: {
            guests: 2,
        },
    });

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 3));
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

    // Update form data when state changes (syncing manual state with RHF for later steps/submission)
    // This is optional but good if we want to keep using methods.handleSubmit later
    // For now, focusing on the interactivity request.

    return (
        <FormProvider {...methods}>
            <Layout>
                <div className="pt-32 pb-20 px-4 sm:px-6">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12 space-y-4">
                            <h1 className="text-4xl md:text-5xl font-display text-stone-800">
                                Reserve Your Table
                            </h1>
                            <p className="text-stone-600 max-w-lg mx-auto">
                                Join us for an unforgettable dining experience.
                                Select your preferred time and let us take care of the rest.
                            </p>
                        </div>

                        <ProgressIndicator currentStep={currentStep} />

                        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 md:p-10 shadow-xl shadow-stone-200/50 border border-white">
                            <AnimatePresence mode="wait">
                                {currentStep === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <DateTimeStep
                                            selectedDate={selectedDate}
                                            setSelectedDate={setSelectedDate}
                                            selectedTime={selectedTime}
                                            setSelectedTime={setSelectedTime}
                                            partySize={partySize}
                                            setPartySize={setPartySize}
                                            onNext={nextStep}
                                        />
                                    </motion.div>
                                )}
                                {currentStep === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <GuestDetailsStep onBack={prevStep} onNext={nextStep} />
                                    </motion.div>
                                )}
                                {currentStep === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <ConfirmationStep
                                            bookingData={{
                                                ...methods.watch(),
                                                date: selectedDate,
                                                time: selectedTime,
                                                partySize: partySize,
                                                specialRequests: methods.watch("specialRequests") || ""
                                            }}
                                            onBack={prevStep}
                                            onConfirm={() => console.log("Confirmed!")}
                                            onEdit={prevStep}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </Layout>
        </FormProvider>
    );
}
