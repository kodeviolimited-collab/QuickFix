import { Separator } from "@/components/ui/separator";
import { Facebook02Icon, InstagramIcon, NewTwitterIcon, PinterestIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Button } from "../ui/button";

export default function Footer() {
    return (
        <footer className="bg-accent">
            <div className="container mx-auto flex flex-col gap-6 px-6 py-6">
                <div className="flex items-start justify-between gap-6">
                    <div className="flex flex-col gap-4">
                        <h2 className="text-3xl font-semibold text-sky-500">QuickFix</h2>
                        <p className="max-w-xs text-muted-foreground">
                            Connecting you with verified local professionals quickly, safely, and transparently.
                        </p>
                    </div>

                    <div className="flex flex-col">
                        <h3 className="px-3 py-2 text-xl font-medium">How It Works</h3>
                        <div className="flex flex-col gap-3 px-3 py-2">
                            <Link href="#">Find a Service</Link>
                            <Link href="#">Book Securely</Link>
                            <Link href="#">FAQs</Link>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <h3 className="px-3 py-2 text-xl font-medium">Support</h3>
                        <div className="flex flex-col gap-3 px-3 py-2">
                            <Link href="#">Help Center</Link>
                            <Link href="#">Contact Support</Link>
                            <Link href="#">Report an Issue</Link>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <h3 className="px-3 py-2 text-xl font-medium">Legal</h3>
                        <div className="flex flex-col gap-3 px-3 py-2">
                            <Link href="#">Privacy Policy</Link>
                            <Link href="#">Terms of Service</Link>
                            <Link href="#">Cancellation & Refund Policy</Link>
                        </div>
                    </div>
                </div>

                <Separator />

                <div className="inline-flex items-center justify-between">
                    <p>© 2026 QuickFix All rights reserved.</p>
                    <div className="flex items-center gap-3">
                        <Button variant="secondary" size="icon-sm" className="rounded-full">
                            <HugeiconsIcon icon={Facebook02Icon} />
                        </Button>
                        <Button variant="secondary" size="icon-sm" className="rounded-full">
                            <HugeiconsIcon icon={NewTwitterIcon} />
                        </Button>
                        <Button variant="secondary" size="icon-sm" className="rounded-full">
                            <HugeiconsIcon icon={InstagramIcon} />
                        </Button>
                        <Button variant="secondary" size="icon-sm" className="rounded-full">
                            <HugeiconsIcon icon={PinterestIcon} />
                        </Button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
