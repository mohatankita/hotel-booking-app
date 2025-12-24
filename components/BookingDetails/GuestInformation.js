import { formatDate } from "@/utils/helper";
import { AvatarIcon, CalendarIcon } from "@radix-ui/react-icons";

export default function GuestInformation({ booking }) {
    return (
        <section className="p-8 pb-0">
            <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
                        <AvatarIcon color="white" />
                    </div>
                    <h3 className="font-extrabold m-0">Guest Information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-xl p-6 bg-ghost">
                        <p className="font-semibold mb-2 m-0 opacity-70">Full Name</p>
                        <p className="font-bold m-0">{booking.guestName}</p>
                    </div>
                    <div className="rounded-xl p-6 bg-ghost">
                        <p className="font-semibold mb-2 m-0 opacity-70">Email Address</p>
                        <p className="font-bold m-0 break-words">{booking.email}</p>
                    </div>
                    <div className="rounded-xl p-6 bg-ghost">
                        <p className="font-semibold mb-2 m-0 opacity-70">Phone Number</p>
                        <p className="font-bold m-0">{booking.phone}</p>
                    </div>
                </div>
            </div>

            <div className="mb-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)]">
                        <CalendarIcon color="white" />
                    </div>
                    <h3 className="font-extrabold m-0">Stay Schedule</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-xl p-8 border-2 border-[var(--secondary)]">
                        <p className="font-semibold mb-3 m-0">CHECK-IN</p>
                        <p className="font-black m-0 mb-2">{formatDate(booking.checkIn)}</p>
                        <p className="mt-4 m-0 font-semibold">From 3:00 PM</p>
                    </div>
                    <div className="rounded-xl p-8 border-2 border-[var(--primary)]">
                        <p className="font-semibold mb-3 m-0">CHECK-OUT</p>
                        <p className="font-black m-0 mb-2">{formatDate(booking.checkOut)}</p>
                        <p className="mt-4 m-0 font-semibold">Until 11:00 AM</p>
                    </div>
                </div>
            </div>
        </section>
    )
}