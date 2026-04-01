import { Button } from "@/components/ui/button";

export default function RequestConfirm({ onClose }: { onClose: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center space-y-4">
            <div className="flex size-16 items-center justify-center rounded-full bg-green-500">
                <svg className="size-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </div>

            <div className="space-y-2">
                <h2 className="text-xl font-bold">Request Confirmed!</h2>
                <p className="text-muted-foreground max-w-sm mx-auto">
                    Your cleaning service is scheduled. We&apos;ve sent a confirmation email to your inbox.
                </p>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="secondary" size="sm" onClick={onClose}>
                    Download Invoice
                </Button>
                <Button variant="secondary" size="sm" onClick={onClose}>
                    Go to Booking History
                </Button>
            </div>
        </div>
    );
}
