import { RoomCard } from "@/components/RoomCard";
import { roomTypeLabels } from "@/utils/labels";

export default function Rooms() {
    return (
        <div className="py-24 px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold m-0 mb-6">
                        Our Rooms & Suites
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto m-0">
                        Choose from our collection of meticulously designed rooms and suites
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.keys(roomTypeLabels).map((room) => (
                        <RoomCard key={roomTypeLabels[room].id} room={room} {...roomTypeLabels[room]} />
                    ))}
                </div>
            </div>
        </div>
    )
}