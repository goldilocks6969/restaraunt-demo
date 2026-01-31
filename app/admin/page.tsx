'use client';

import { useEffect, useState } from 'react';

export default function AdminDashboard() {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReservations();
    }, []);

    const fetchReservations = async () => {
        try {
            const response = await fetch('/api/reservations');
            const result = await response.json();

            if (result.success) {
                setReservations(result.data);
            }
        } catch (error) {
            console.error('Failed to fetch reservations:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-cream">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-8 py-6">
                <h1 className="text-4xl font-playfair text-charcoal">Reservations Dashboard</h1>
                <p className="text-gray-600 mt-2">Manage your restaurant bookings</p>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto p-8">
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-xl text-gray-600">Loading reservations...</p>
                    </div>
                ) : reservations.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                        <p className="text-xl text-gray-600">No reservations yet</p>
                        <p className="text-gray-500 mt-2">New bookings will appear here</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {reservations.map((reservation: any) => (
                            <div key={reservation.id} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                                {/* Header: Name and Status */}
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-semibold text-charcoal mb-1">
                                            {reservation.guest_name}
                                        </h3>
                                        <p className="text-gray-700">{reservation.guest_email}</p>
                                        <p className="text-gray-700">{reservation.guest_phone}</p>
                                    </div>

                                    {/* Status Badge - Better styling */}
                                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${reservation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                        reservation.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                            reservation.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                'bg-gray-100 text-gray-800'
                                        }`}>
                                        {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                                    </span>
                                </div>

                                {/* Reservation Details Grid */}
                                <div className="grid grid-cols-3 gap-6 py-4 border-t border-gray-200">
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 mb-1">Date</p>
                                        <p className="text-lg font-semibold text-charcoal">
                                            {new Date(reservation.reservation_date).toLocaleDateString('en-US', {
                                                weekday: 'short',
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium text-gray-500 mb-1">Time</p>
                                        <p className="text-lg font-semibold text-charcoal">
                                            {reservation.reservation_time}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium text-gray-500 mb-1">Party Size</p>
                                        <p className="text-lg font-semibold text-charcoal">
                                            {reservation.party_size} {reservation.party_size === 1 ? 'guest' : 'guests'}
                                        </p>
                                    </div>
                                </div>

                                {/* Special Requests (if any) */}
                                {reservation.special_requests && (
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <p className="text-sm font-medium text-gray-500 mb-1">Special Requests</p>
                                        <p className="text-gray-700">{reservation.special_requests}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
