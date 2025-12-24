'use client';
import BookingCard from "@/components/BookingCard";
import { useBookingStore } from "@/store/store"

export default function BookingList() {
    const { bookings, selectBooking } = useBookingStore();

    return (
        <section className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 p-4 auto-rows-fr">
            {bookings.map((booking) => {
                return (
                    <BookingCard
                        booking={booking}
                        key={booking.id}
                        onClick={() => selectBooking(booking.id)}
                    />
                )
            })}
        </section>
    )
}