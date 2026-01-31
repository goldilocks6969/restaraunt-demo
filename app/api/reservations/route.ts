
import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
    console.log('=== API ROUTE CALLED ===');

    try {
        const body = await request.json();
        console.log('Received body:', body);

        console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
        console.log('Supabase Key exists:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

        const insertData = {
            guest_name: body.name,
            guest_email: body.email,
            guest_phone: body.phone,
            reservation_date: body.date,
            reservation_time: body.time,
            party_size: body.partySize,
            special_requests: body.specialRequests,
            status: 'pending'
        };

        console.log('Inserting data:', insertData);

        const { data, error } = await supabase
            .from('reservations')
            .insert([insertData])
            .select();

        console.log('Supabase response:', { data, error });

        if (error) {
            console.error('Supabase error:', error);
            throw error;
        }

        console.log('Success! Reservation saved:', data);
        return NextResponse.json({ success: true, data });

    } catch (error) {
        console.error('=== API ERROR ===', error);
        return NextResponse.json({
            success: false,
            error: error instanceof Error ? error.message : 'Unknown error'
        }, { status: 500 });
    }
}

export async function GET() {
    try {
        const { data, error } = await supabase
            .from('reservations')
            .select('*')
            .order('reservation_date', { ascending: false });

        if (error) throw error;

        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json({ success: false, error }, { status: 500 });
    }
}
