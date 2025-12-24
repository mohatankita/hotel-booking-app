'use client';

import { TrashIcon } from "@radix-ui/react-icons";
import { Button } from "../UI/Button";
import { useBookingStore } from "@/store/store";
import { useRouter } from "next/navigation";
import { useToast } from "../UI/Toast";

export default function ActionBlock() {
    const booking = useBookingStore((state) => state.getSelectedBooking());
    const { deleteBooking, updateBooking } = useBookingStore();
    const router = useRouter();
    const { showToast } = useToast();

    const handleDelete = () => {
        if (!booking) return;
        deleteBooking(booking.id);
        showToast({ title: 'Booking deleted', description: `ID: ${booking.id}` });
        router.push("/booking-details");
    };

    const handleStatusChange = (newStatus) => {
        if (!booking) return;
        updateBooking(booking.id, { status: newStatus });
        if (newStatus === 'cancelled') {
            showToast({ title: 'Booking cancelled', description: `ID: ${booking.id}` });
        } else if (newStatus === 'confirmed') {
            showToast({ title: 'Booking restored', description: `ID: ${booking.id}` });
        }
    };

    return (
        <section className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t-2 border-ghost">
                {booking.status === 'confirmed' && (
                    <Button
                        variant="outline"
                        onClick={() => handleStatusChange('cancelled')}
                    >
                        Cancel Booking
                    </Button>
                )}

                {booking.status === 'cancelled' && (
                    <Button
                        variant="outline"
                        onClick={() => handleStatusChange('confirmed')}
                    >
                        Restore Booking
                    </Button>
                )}

                <Button
                    variant="danger"
                    onClick={() => handleDelete()}
                >
                    <TrashIcon className="w-4 h-4 mr-2" />
                    Delete Booking
                </Button>
            </div>
        </section>
    )
}