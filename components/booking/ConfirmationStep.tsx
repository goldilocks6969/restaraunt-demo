"use client";

import { useState } from "react";

interface ConfirmationStepProps {
    bookingData: {
        date: Date | null;
        time: string | null;
        partySize: number | null;
        name: string;
        email: string;
        phone: string;
        specialRequests: string;
    };
    onConfirm: () => void;
    onEdit: () => void;
    onBack?: () => void; // Keeping onBack for compatibility if needed, though onEdit essentially does the same
}

export function ConfirmationStep({ bookingData, onConfirm, onEdit }: ConfirmationStepProps) {
    const [isConfirmed, setIsConfirmed] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleConfirm = async () => {
        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('/api/reservations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: bookingData.name,
                    email: bookingData.email,
                    phone: bookingData.phone,
                    date: bookingData.date?.toISOString().split('T')[0],
                    time: bookingData.time,
                    partySize: bookingData.partySize,
                    specialRequests: bookingData.specialRequests
                })
            });

            const result = await response.json();

            if (result.success) {
                setIsConfirmed(true);
                onConfirm();
            } else {
                setError('Failed to save reservation. Please try again.');
            }
        } catch (err) {
            setError('Network error. Please check your connection.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isConfirmed) {
        // Success state after confirming
        return (
            <div className="max-w-2xl mx-auto p-4 md:p-8 text-center animate-in zoom-in-95 duration-500">
                <div className="mb-6">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-display text-stone-800 mb-2">Reservation Confirmed!</h2>
                    <p className="text-stone-600">Thank you for choosing Hadiqa</p>
                </div>

                <div className="bg-white rounded-2xl p-6 mb-6 text-left border border-stone-100 shadow-sm max-w-md mx-auto">
                    <h3 className="font-semibold text-lg mb-4 text-stone-800 border-b pb-2">Your Reservation Details</h3>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-stone-500">Date</span>
                            <span className="font-medium text-stone-800">{bookingData.date?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-stone-500">Time</span>
                            <span className="font-medium text-stone-800">{bookingData.time}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-stone-500">Party Size</span>
                            <span className="font-medium text-stone-800">{bookingData.partySize} guests</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-stone-500">Name</span>
                            <span className="font-medium text-stone-800">{bookingData.name}</span>
                        </div>
                    </div>
                </div>

                <a
                    href="/"
                    className="inline-block bg-terracotta text-white px-8 py-3 rounded-xl font-medium hover:bg-terracotta/90 transition-colors shadow-lg shadow-terracotta/20"
                >
                    Back to Home
                </a>
            </div>
        );
    }

    // Review state before confirming
    return (
        <div className="max-w-2xl mx-auto p-0 md:p-4 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {error && (
                <div className="bg-red-100 text-red-700 p-4 rounded-lg">
                    {error}
                </div>
            )}
            <div className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm space-y-6">
                <h3 className="text-xl font-display text-stone-800 border-b pb-4">Review Your Details</h3>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">Reservation</h4>

                        <div>
                            <p className="text-sm text-stone-500">Date</p>
                            <p className="font-medium text-stone-800 text-lg">
                                {bookingData.date?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-stone-500">Time</p>
                            <p className="font-medium text-stone-800 text-lg">{bookingData.time}</p>
                        </div>
                        <div>
                            <p className="text-sm text-stone-500">Party Size</p>
                            <p className="font-medium text-stone-800 text-lg">{bookingData.partySize} People</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">Guest Information</h4>

                        <div>
                            <p className="text-sm text-stone-500">Name</p>
                            <p className="font-medium text-stone-800">{bookingData.name}</p>
                        </div>
                        <div>
                            <p className="text-sm text-stone-500">Email</p>
                            <p className="font-medium text-stone-800">{bookingData.email}</p>
                        </div>
                        <div>
                            <p className="text-sm text-stone-500">Phone</p>
                            <p className="font-medium text-stone-800">{bookingData.phone}</p>
                        </div>

                        {bookingData.specialRequests && (
                            <div>
                                <p className="text-sm text-stone-500">Special Requests</p>
                                <p className="font-medium text-stone-800 italic">"{bookingData.specialRequests}"</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={onEdit}
                    className="w-1/3 px-6 py-4 rounded-xl font-medium text-stone-600 bg-stone-100 hover:bg-stone-200 transition-colors"
                >
                    Edit Details
                </button>
                <button
                    onClick={handleConfirm}
                    disabled={isLoading}
                    className="flex-1 bg-terracotta text-white py-4 rounded-xl font-medium text-lg shadow-lg shadow-terracotta/20 hover:bg-terracotta/90 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                    {isLoading ? 'Saving...' : 'Confirm Reservation'}
                </button>
            </div>
        </div>
    );
}
