import Link from "next/link";
import { Button } from "./UI/Button";
import { ArrowLeftIcon } from "@radix-ui/react-icons";

export default function BackToBooking() {
    return (
        <Link href="/booking-details">
            <Button variant="outlined" className="flex items-center gap-2 px-6 py-3">
                <ArrowLeftIcon />
                Back to My Booking
            </Button>
        </Link>
    )
}