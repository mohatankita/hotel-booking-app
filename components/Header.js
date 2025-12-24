import Image from "next/image";
import Link from "next/link";

export default function Header() {
    return (
        <header className="p-4 bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white  sticky top-0 z-50 shadow-lg">
            <nav className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                        <Image
                            src="/hotel.png"
                            alt="Hotel Booking"
                            height={90}
                            width={90}
                            loading="lazy"
                            className="image-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl lg:text-3xl font-bold ">
                            Grand Hotel
                        </h1>
                        <p className="text-muted-foreground text-sm">
                            Experience Comfort & Elegance
                        </p>
                    </div>
                </Link>
                <navbar>
                    <ul className="flex flex-column gap-8">
                        <li>
                            <Link href="/" className="text-white hover:bg-white/10 px-4 py-2 rounded-md hover:shadow-xl transition-all duration-200 font-bold">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/rooms" className="text-white hover:bg-white/10 px-4 py-2 rounded-md hover:shadow-xl transition-all duration-200 font-bold">
                                Rooms
                            </Link>
                        </li>
                        <li>
                            <Link href="/booking-form" className="text-white hover:bg-white/10 px-4 py-2 rounded-md hover:shadow-xl transition-all duration-200 font-bold">
                                Book now
                            </Link>
                        </li>
                        <li>
                            <Link href="/booking-details" className="text-white hover:bg-white/10 px-4 py-2 rounded-md hover:shadow-xl transition-all duration-200 font-bold">
                                My Bookings
                            </Link>
                        </li>
                    </ul>
                </navbar>
            </nav>
        </header>
    )
}