export default function FormLayout({ children }) {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="text-center m-8">
                <h2 className="font-black m-0 mb-4 text-3xl">Complete Your Reservation</h2>
                <p className="m-0">Fill in your details to secure your perfect stay</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-2xl mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Booking</h2>
                {children}
            </div>
        </div>
    )
}