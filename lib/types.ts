import { z } from "zod";

// Step 1: Date & Time Schema
export const dateTimeSchema = z.object({
    date: z.date({
        message: "Please select a date.",
    }),
    time: z.string({
        message: "Please select a time.",
    }),
    guests: z.number().min(1, "At least 1 guest required").max(20, "For parties larger than 20, please contact us directly."),
});

// Step 2: Guest Details Schema
export const guestDetailsSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    email: z.string().email("Please enter a valid email address."),
    phone: z.string().min(10, "Phone number must be at least 10 digits."),
    specialRequests: z.string().optional(),
});

// Combined Booking Schema
export const bookingSchema = dateTimeSchema.merge(guestDetailsSchema);

export type DateTimeFormData = z.infer<typeof dateTimeSchema>;
export type GuestDetailsFormData = z.infer<typeof guestDetailsSchema>;
export type BookingFormData = z.infer<typeof bookingSchema>;

export type BookingStep = 1 | 2 | 3;
