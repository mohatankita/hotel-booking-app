import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "./UI/Card"

export function RoomCard({ room, name, price, icon, features }) {
    return (
        <Card>
            <CardHeader className="bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white">
                <div className="h-50 flex flex-col items-center justify-center text-5xl">
                    {icon}
                    <span className="p-6 text-3xl">
                        {price}/night
                    </span>
                </div>
            </CardHeader>
            <CardContent>
                <div className="p-8">
                    <h3 className="text-2xl font-bold mb-4">{name}</h3>
                    <ul className="space-y-2 mb-6">
                        {features.map((f) => (
                            <li key={f} className="flex gap-2">
                                <span className="text-primary">✓</span> {f}
                            </li>
                        ))}
                    </ul>
                </div>
            </CardContent>
            <CardFooter>
                <Link href={`/booking-form?roomType=${room}`} className="w-full">
                    <span className="w-full block text-center rounded-full py-3 font-bold bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white">Select This Room</span>
                </Link>
            </CardFooter>
        </Card>
    );
}
