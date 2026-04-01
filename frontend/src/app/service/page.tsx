// app/services/page.tsx
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    ArrowLeft01Icon,
    ArrowRight01Icon,
    Clock01Icon,
    Invoice03Icon,
    Location01Icon,
    Rocket01Icon,
    Shield01Icon,
    StarIcon,
    TaskDone01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import { ButtonGroup } from "../../components/ui/button-group";
import { Input } from "../../components/ui/input";

const featuredCleaners = [
    {
        name: "All House Cleaners",
        price: "CHF 50",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 24,
        location: "Johannesburg, SA",
        responseTime: "1 hr",
        slug: "all-house-cleaners-1",
    },
    {
        name: "All House Cleaners",
        price: "CHF 50",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        reviews: 18,
        location: "Johannesburg, SA",
        responseTime: "2 hrs",
        slug: "all-house-cleaners-2",
    },
    {
        name: "All House Cleaners",
        price: "CHF 90",
        image: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 32,
        location: "Johannesburg, SA",
        responseTime: "30 min",
        slug: "all-house-cleaners-3",
    },
];

const listedCleaners = [
    {
        name: "All House Cleaners",
        price: "CHF 50",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
        rating: 4.8,
        reviews: 24,
        location: "Advanced Cleaners",
        responseTime: "1 hr",
        verified: true,
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
        slug: "all-house-cleaners-1",
    },
    {
        name: "All House Cleaners",
        price: "CHF 50",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
        rating: 4.5,
        reviews: 18,
        location: "Advanced Cleaners",
        responseTime: "2 hrs",
        verified: true,
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
        slug: "all-house-cleaners-2",
    },
    {
        name: "All House Cleaners",
        price: "CHF 50",
        image: "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=800&q=80",
        rating: 4.9,
        reviews: 32,
        location: "Advanced Cleaners",
        responseTime: "30 min",
        verified: true,
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
        slug: "all-house-cleaners-3",
    },
    {
        name: "All House Cleaners",
        price: "CHF 90",
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
        rating: 4.7,
        reviews: 20,
        location: "Advanced Cleaners",
        responseTime: "45 min",
        verified: true,
        description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
        slug: "all-house-cleaners-4",
    },
];

const whyChooseUs = [
    {
        title: "Hassle-Free Process",
        description: "Quick and easy booking in just a few steps.",
        icon: TaskDone01Icon,
    },
    {
        title: "No Hidden Costs",
        description: "Transparent pricing with no surprises.",
        icon: Invoice03Icon,
    },
    {
        title: "Fast Responses",
        description: "Get matched with providers quickly.",
        icon: Rocket01Icon,
    },
    {
        title: "Secure & Reliable",
        description: "Vetted professionals you can trust.",
        icon: Shield01Icon,
    },
];

// --- Components ---

function SectionHeading({ className, eyebrow, title }: { className?: string; eyebrow?: string; title: string }) {
    return (
        <div className={cn("text-center space-y-2", className)}>
            {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
            <h2 className="text-3xl font-bold">{title}</h2>
        </div>
    );
}

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
    return (
        <div className="flex items-center gap-0.5 text-[#FF7A00]">
            {Array.from({ length: 5 }).map((_, i) => (
                <HugeiconsIcon
                    key={i}
                    icon={StarIcon}
                    size={size}
                    className={i < Math.floor(rating) ? "text-[#FF7A00]" : "text-gray-300"}
                />
            ))}
        </div>
    );
}

function FeaturedCard({ cleaner }: { cleaner: (typeof featuredCleaners)[0] }) {
    return (
        <div className="rounded-lg border hover:shadow-md transition overflow-hidden">
            <div className="relative h-48 w-full">
                <Image src={cleaner.image} alt={cleaner.name} fill className="object-cover" />
            </div>
            <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{cleaner.name}</h3>
                    <span className="font-bold text-primary">{cleaner.price}</span>
                </div>

                <div className="flex items-center gap-1">
                    <StarRating rating={cleaner.rating} />
                    <span className="text-sm text-muted-foreground ml-1">{cleaner.rating}</span>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <HugeiconsIcon icon={Location01Icon} size={14} />
                        {cleaner.location}
                    </span>
                    <span className="flex items-center gap-1">
                        <HugeiconsIcon icon={Clock01Icon} size={14} />
                        Response: {cleaner.responseTime}
                    </span>
                </div>

                <Link href="/booking">
                    <Button size="sm" className="w-full mt-1">
                        View Profile
                    </Button>
                </Link>
            </div>
        </div>
    );
}

function ListCard({ cleaner }: { cleaner: (typeof listedCleaners)[0] }) {
    return (
        <div className="rounded-lg border hover:shadow-md transition p-4">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative h-48 md:h-auto md:w-64 shrink-0 rounded-md overflow-hidden">
                    <Image src={cleaner.image} alt={cleaner.name} fill className="object-cover" />
                </div>

                <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-semibold">{cleaner.name}</h3>
                            <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <HugeiconsIcon icon={Location01Icon} size={14} />
                                    {cleaner.location}
                                </span>
                                <span className="flex items-center gap-1">
                                    <StarRating rating={cleaner.rating} size={12} />
                                    <span>{cleaner.rating}</span>
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-lg font-bold text-primary">{cleaner.price}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <HugeiconsIcon icon={Shield01Icon} size={14} />
                            Verified
                        </span>
                        <span className="flex items-center gap-1">
                            <HugeiconsIcon icon={Clock01Icon} size={14} />
                            Response: {cleaner.responseTime}
                        </span>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">{cleaner.description}</p>

                    <div className="flex items-center gap-3 pt-1">
                        <Link href="/booking">
                            <Button size="sm">View Profile</Button>
                        </Link>
                        <Button variant="outline" size="sm">
                            Request Quote
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Page ---

export default function ServicesPage() {
    return (
        <>
            {/* Header / Search Bar */}
            <section className="container mx-auto px-6 py-16">
                <ButtonGroup className="w-full rounded-md">
                    <Input placeholder="Search your services" />
                    <Button variant="outline">
                        <HugeiconsIcon icon={Location01Icon} size={18} />
                        Location
                    </Button>
                    <Button>Search</Button>
                </ButtonGroup>
            </section>

            {/* Matching Section Title */}
            <section className="container mx-auto px-6 pb-16">
                <SectionHeading title="Matching house cleaners" />

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {featuredCleaners.map((cleaner, index) => (
                        <FeaturedCard key={index} cleaner={cleaner} />
                    ))}
                </div>
            </section>

            {/* All Listings */}
            <section className="container mx-auto px-6 pb-16">
                <SectionHeading className="text-left" title="All House Cleaners" />

                <div className="mt-8 space-y-4">
                    {listedCleaners.map((cleaner, index) => (
                        <ListCard key={index} cleaner={cleaner} />
                    ))}
                </div>

                {/* Pagination */}
                <div className="mt-6 flex items-center justify-center gap-2">
                    <Button variant="outline" size="icon" className="h-9 w-9">
                        <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
                    </Button>
                    {[1, 2, 3, 4, 5].map((page) => (
                        <Button key={page} variant={page === 1 ? "default" : "outline"} size="icon" className="h-9 w-9">
                            {page}
                        </Button>
                    ))}
                    <Button variant="outline" size="icon" className="h-9 w-9">
                        <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
                    </Button>
                </div>
            </section>

            {/* Why Choose Our Experts */}
            <section className="container mx-auto px-6 pb-16">
                <SectionHeading title="Why Choose Our Experts" />
                <p className="text-center text-muted-foreground mt-2 max-w-2xl mx-auto">
                    We match you with trusted professionals who deliver quality results, transparent pricing, and reliable service.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {whyChooseUs.map((item) => (
                        <div key={item.title} className="rounded-lg border p-6 text-center hover:shadow-md transition">
                            <div className="mx-auto h-12 w-12 rounded-md bg-[#0C63E7] flex items-center justify-center">
                                <HugeiconsIcon icon={item.icon} size={22} className="text-white" />
                            </div>
                            <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                            <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
