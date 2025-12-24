import { Card, CardContent, CardFooter, CardHeader } from "./UI/Card";
import { formatDate } from "@/utils/helper";
import { AvatarIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { Badge } from "./UI/Badge";
import { roomTypeLabels, statusConfig } from "@/utils/labels";
import { Button } from "./UI/Button";

export default function BookingCard({ booking, onClick }) {
    const statusInfo = statusConfig[booking.status]
    const StatusIcon = statusInfo.icon;

    return (
        <Link href={`/booking-details/${booking.id}`} className="block h-full">
            <Card onClick={onClick} className="h-full items-stretch">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-extrabold m-0 text-2xl">
                                {roomTypeLabels[booking.roomType].name}
                            </h3>
                            <p className="m-0 text-black text-sm">
                                Booked on {formatDate(booking.createdAt)}
                            </p>
                            <p className="mt-2 font-bold text-xl">
                                ${booking.totalPrice} total
                            </p>
                        </div>
                        <Badge
                            variant="outline"
                            className={`${statusInfo.className} flex items-center gap-1 px-3 py-1`}>
                            <StatusIcon className="w-3.5 h-3.5" />
                            {statusInfo.label}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="px-4 py-4">
                    <div className="flex items-stretch justify-between gap-4">
                        <div className="rounded-xl p-4 w-full bg-ghost">
                            <div className="flex items-center gap-3 mb-4">
                                <AvatarIcon />
                                <div>
                                    <p className="m-0 font-bold">Guest Information</p>
                                </div>
                            </div>
                            <p className="m-0 mb-2"><strong>Name:</strong> {booking.guestName}</p>
                            <p className="m-0 mb-2"><strong>Email:</strong> {booking.email}</p>
                            <p className="m-0"><strong>Phone:</strong> {booking.phone}</p>
                        </div>
                        <div className="rounded-xl p-4 w-full bg-ghost">
                            <div className="flex items-center gap-3 mb-4">
                                <AvatarIcon />
                                <div>
                                    <p className="m-0 font-bold">Stay Details</p>
                                </div>
                            </div>
                            <p className="m-0 mb-2"><strong>Check-in:</strong> {formatDate(booking.checkIn)}</p>
                            <p className="m-0 mb-2"><strong>Check-out:</strong> {formatDate(booking.checkOut)}</p>
                            <p className="m-0"><strong>Guests:</strong> {booking.numberOfGuests}</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="mt-auto justify-center">
                    <Button>View details</Button>
                </CardFooter>
            </Card>
        </Link>
    )
}