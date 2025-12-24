import Link from "next/link";
import { Button } from "./UI/Button";

export function Hero() {
    return (
        <section className="relative overflow-hidden min-h-[calc(100vh-88px)] flex items-center justify-center bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white px-8">
            <div className="text-center max-w-4xl">
                <span className="inline-block mb-6 px-6 py-2 rounded-full bg-white/20">
                    ✨ WELCOME TO PARADISE
                </span>
                <h2 className="text-6xl font-black mb-6">
                    Your Perfect Stay Awaits
                </h2>
                <p className="text-xl mb-10">
                    Discover luxury accommodations in the heart of the city
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                    <Link href={"/booking-details"}>
                        <Button className="bg-white text-foreground border-0 cursor-pointer shadow-2xl transition-all duration-300 hover:shadow-3xl hover:opacity-90">
                            View Bookings
                        </Button>
                    </Link>
                    <Link href={"/booking-form"}>
                        <Button variant="outline" className="backdrop-blur-lg border-white text-white  cursor-pointer transition-all duration-300 hover:bg-opacity-50">
                            Book your stay
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
