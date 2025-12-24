import { FileTextIcon } from "@radix-ui/react-icons";

export default function SpecialRequest({ booking }) {
    return (
        <section className="p-8 pb-0">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl">
                    <FileTextIcon />
                </div>
                <h3 className="font-extrabold m-0">Special Requests</h3>
            </div>
            <div className="rounded-xl p-8 border-l-4">
                <p className="italic m-0 leading-relaxed">"{booking.specialRequests}"</p>
            </div>
        </section>

    )
}