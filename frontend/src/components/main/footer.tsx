import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="dark bg-black text-white flex flex-col gap-12 p-12">
            {/* Top */}
            <div className="flex items-start justify-between gap-6">
                {/* Brand */}
                <div className="flex flex-col gap-6">
                    <Image src="/logo-2.png" alt="Logo" width={202} height={32} />
                    <p className="text-muted-foreground">The definitive platform for cinematic asset discovery and production design.</p>
                </div>

                {/* Platform */}
                <div className="flex flex-col">
                    <h3 className="p-3 text-xl font-medium">Platform</h3>
                    <div className="flex flex-col gap-4 px-3 py-2">
                        <Link href="#">Catalog</Link>
                        <Link href="#">Custom Backings</Link>
                        <Link href="#">Photography</Link>
                        <Link href="#">Production Design</Link>
                    </div>
                </div>

                {/* Company */}
                <div className="flex flex-col">
                    <h3 className="p-3 text-xl font-medium">Company</h3>
                    <div className="flex flex-col gap-4 px-3 py-2">
                        <Link href="#">About</Link>
                        <Link href="#">Process</Link>
                        <Link href="#">Legacy</Link>
                        <Link href="#">Contact</Link>
                    </div>
                </div>

                {/* Support */}
                <div className="flex flex-col">
                    <h3 className="p-3 text-xl font-medium">Support</h3>
                    <div className="flex flex-col gap-4 px-3 py-2">
                        <Link href="#">Shipping</Link>
                        <Link href="#">Privacy Policy</Link>
                        <Link href="#">FAQ</Link>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="inline-flex items-center justify-between">
                <p>© 2026 OmniSearch. All rights reserved.</p>
                <div className="flex items-center gap-6">
                    <Link href="#">Terms</Link>
                    <Link href="#">Privacy</Link>
                    <Link href="#">Cookies</Link>
                </div>
            </div>
        </footer>
    );
}
