import { roomTypeLabels } from "@/utils/labels";
import { HomeIcon } from "@radix-ui/react-icons";

export default function RoomBookingDetails({ booking }) {
    return (
        <section className="p-8 pb-0">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
                    <HomeIcon color="white" />
                </div>
                <h3 className="font-extrabold m-0">Room Details</h3>
            </div>
            <div className="p-4">
                <div className="flex flex-col mb-6 rounded-xl bg-ghost p-4">
                    <div className="flex justify-between">
                        <div>
                            <p className="font-black m-0 mb-2">
                                {roomTypeLabels[booking.roomType].name}
                            </p>
                            <p className="m-0 opacity-70">
                                {roomTypeLabels[booking.roomType].id} accommodation
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold m-0">Guests</p>
                            <p className="m-0 text-2xl font-bold text-[var(--primary)]">
                                {booking.numberOfGuests}
                            </p>
                        </div>
                    </div>
                    <div>
                        <div className="border-t-1 pt-6 mt-6">
                            <div className="flex justify-between items-center mb-3">
                                <p className="m-0">
                                    ${roomTypeLabels[booking.roomType].price} × {booking.nights} {booking.nights === 1 ? 'night' : 'nights'}
                                </p>
                                <p className="m-0">${booking.totalPrice}</p>
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t-1">
                                <p className="m-0 font-extrabold">Total Price</p>
                                <p className="m-0 text-2xl font-bold text-[var(--primary)]">${booking.totalPrice}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}