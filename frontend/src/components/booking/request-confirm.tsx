import { Button } from "@/components/ui/button";

export default function RequestConfirm({ onClose }: { onClose: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center space-y-6">
            {/* Green Checkmark */}
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500 shadow-lg shadow-green-500/25">
                <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>

            <div className="space-y-2">
                <h2 className="text-2xl font-bold">Request Confirmed!</h2>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Your cleaning service is scheduled. We&apos;ve sent a confirmation email to your inbox.
                </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
                <Button variant="outline" size="sm" onClick={onClose}>
                    Download Invoice
                </Button>
                <Button variant="outline" size="sm" onClick={onClose}>
                    Go to Booking History
                </Button>
            </div>
        </div>
    );
}
