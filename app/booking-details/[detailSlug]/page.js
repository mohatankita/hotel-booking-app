'use client';

import { useEffect } from "react";
import { useBookingStore } from "@/store/store";
import { useRouter } from "next/navigation";
import BackToBooking from "@/components/BackToBooking";
import RoomBookingDetails from "@/components/BookingDetails/RoomInformation";
import GuestInformation from "@/components/BookingDetails/GuestInformation";
import SpecialRequest from "@/components/BookingDetails/SpecialRequest";
import ReservationDetails from "@/components/BookingDetails/ReservationDetails";
import ActionBlock from "@/components/BookingDetails/ActionBlock";

export default function BookingDetails() {
    const booking = useBookingStore((state) => state.getSelectedBooking());
    const router = useRouter();

    useEffect(() => {
        if (!booking) {
            router.push('/booking-details');
        }
    }, [booking, router]);

    if (!booking) return null;

    return (
        <div className="py-24 px-8 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <BackToBooking />
                <div className="w-full mt-8 bg-white rounded-2xl shadow-2xl border-2 border-white overflow-hidden">
                    <ReservationDetails booking={booking} />                    
                    <GuestInformation booking={booking} />
                    <RoomBookingDetails booking={booking} />
                    {booking.specialRequests && (
                        <SpecialRequest booking={booking} />
                    )}
                    <ActionBlock />
                </div>
            </div>
        </div>
    )
}