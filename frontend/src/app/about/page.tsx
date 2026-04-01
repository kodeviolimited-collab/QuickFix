import SectionHeading from "@/components/main/section-heading";
import { CustomerSupportIcon, StarIcon, TaskDone01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

export default function About() {
    return (
        <section className="container mx-auto px-6 py-16">
            <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <SectionHeading className="text-left" eyebrow="About Us" title="About QuickFix" />

                    <p className="text-muted-foreground">
                        QuickFix connects you with verified local professionals in Switzerland quickly, safely, and at transparent prices.
                        We make it easy to find and book trusted service providers in your area.
                    </p>

                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="relative size-10 overflow-hidden rounded-full border-2 border-white bg-muted">
                                    <Image src={`/avatars/avatar-${i}.jpg`} alt="Customer" fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                        <div>
                            <p className="font-semibold">Trusted by 10k+ Customers</p>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <HugeiconsIcon key={i} icon={StarIcon} size={14} className="text-[#FF7A00]" />
                                ))}
                                <span className="ml-1 text-sm text-muted-foreground">5.0 Star Rating</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                        <Image
                            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
                            alt="Professional at work"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-lg bg-primary p-4 text-center text-white">
                            <HugeiconsIcon icon={TaskDone01Icon} size={28} className="mx-auto" />
                            <p className="mt-2 text-3xl font-bold">99%</p>
                            <p className="text-sm text-white/80">Satisfaction</p>
                        </div>
                        <div className="rounded-lg bg-primary p-4 text-center text-white">
                            <HugeiconsIcon icon={CustomerSupportIcon} size={28} className="mx-auto" />
                            <p className="mt-2 text-3xl font-bold">9+</p>
                            <p className="text-sm text-white/80">Team Members</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
