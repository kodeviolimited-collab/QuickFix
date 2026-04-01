import { Button } from "../ui/button";

type BookingFormData = {
    service: string;
    bedrooms: string;
    bathrooms: string;
    cleaningType: string;
    extras: string[];
    pets: string;
    frequency: string;
    startTime: string;
    flexibleSchedule: boolean;
    date: string;
    time: string;
    address: string;
    message: string;
};

function SummaryItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-medium">{value || "—"}</p>
        </div>
    );
}

export default function BookingSummary({
    data,
    onBack,
    onSubmit,
    onClose,
}: {
    data: BookingFormData;
    onBack: () => void;
    onSubmit: () => void;
    onClose: () => void;
}) {
    return (
        <div className="flex flex-col h-full max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between border-b px-6 py-4 shrink-0">
                <div className="flex items-center gap-3">
                    <button type="button" onClick={onBack} className="rounded-full p-1 hover:bg-gray-100 transition">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <h2 className="text-lg font-bold">Booking Summary</h2>
                </div>
                <button type="button" onClick={onClose} className="rounded-full p-1 hover:bg-gray-100 transition">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                {/* Service Details */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-sm">Service Details</h3>
                    <div className="rounded-lg border p-4 space-y-4">
                        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                            <SummaryItem label="Services" value={data.service} />
                            <SummaryItem label="How many bedrooms are there?" value={data.bedrooms} />
                            <SummaryItem label="How many bathrooms?" value={data.bathrooms} />
                            <SummaryItem label="What kind of cleaning do you need?" value={data.cleaningType} />
                            <SummaryItem label="Is there anything else you need? (Optional)" value={data.extras.join(", ") || "None"} />
                            <SummaryItem label="Any pets in the house?" value={data.pets} />
                            <SummaryItem label="How often do you want the house cleaned?" value={data.frequency} />
                            <SummaryItem label="When do you need this job to start?" value={data.startTime} />
                            <SummaryItem label="Date" value={data.date} />
                            <SummaryItem label="Time" value={data.time} />
                        </div>

                        <div className="border-t pt-3">
                            <SummaryItem label="Address" value={data.address} />
                        </div>
                    </div>
                </div>

                {/* Message */}
                {data.message && (
                    <div className="space-y-2">
                        <h3 className="font-semibold text-sm">Message</h3>
                        <div className="rounded-lg border p-4">
                            <p className="text-sm text-muted-foreground leading-relaxed">{data.message}</p>
                        </div>
                    </div>
                )}

                {/* Payment Summary */}
                <div className="space-y-3">
                    <h3 className="font-semibold text-sm">Payment Summary</h3>
                    <div className="rounded-lg border p-4 space-y-3">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Base Cleaning Fee</span>
                            <span className="font-medium">CHF 50.00</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Service Fee</span>
                            <span className="font-medium">CHF 10.02</span>
                        </div>
                        <div className="border-t pt-3 flex items-center justify-between text-sm">
                            <span className="font-semibold">Total Amount</span>
                            <span className="font-bold text-primary">CHF 60.02</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-4 shrink-0">
                <Button className="w-full" onClick={onSubmit}>
                    Send Request
                </Button>
            </div>
        </div>
    );
}
