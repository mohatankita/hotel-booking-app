import { formatDate } from "@/utils/helper";
import { roomTypeLabels } from "@/utils/labels";

export default function ReservationDetails({ booking }) {
    return (
        <section className="p-4 bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white">
            <div className="flex justify-between items-start">
                <div>
                    <div className="inline-block bg-white/20 backdrop-blur-lg rounded-full p-4 mb-8">
                        <span className="text-white">RESERVATION CONFIRMED</span>
                    </div>
                    <h2 className="text-white font-black m-0 mb-3 text-3xl">
                        {roomTypeLabels[booking.roomType].name}
                    </h2>
                    <p className="text-white opacity-90 m-0">
                        Booking ID: {booking.id}
                    </p>
                    <p className="text-white opacity-75 m-0 mt-2">
                        Booked on {formatDate(booking.createdAt)}
                    </p>
                </div>
                <div className="text-right">
                    <div className="bg-white/20 bg-opacity-25 backdrop-blur-lg px-6 py-3 rounded-2xl text-center">
                        <p className="text-white text-xl font-bold m-0">
                            {booking.nights}
                        </p>
                        <p className="text-white m-0">
                            {booking.nights === 1 ? 'Night' : 'Nights'}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}