"use client";

import { useAppForm } from "@/components/form/form-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    Award01Icon,
    Briefcase01Icon,
    Calendar01Icon,
    Clock01Icon,
    Location01Icon,
    Shield01Icon,
    StarIcon,
    TaskDone01Icon,
    UserMultiple02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import BookingRequest from "../../components/booking/booking-request";
import BookingSummary from "../../components/booking/booking-summary";
import RequestConfirm from "../../components/booking/request-confirm";

const provider = {
    name: "All House Cleaners",
    tagline: "House Cleaning",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
    price: "CHF 50",
    priceUnit: "Starting From",
    rating: 4.8,
    reviews: 24,
    verified: true,
    responseTime: "1 hr",
    zipCode: "8001",
    frequency: "One-time",
    serviceType: "Deep Cleaning",
    experience: "5 years",
    completedJobs: "300 Times",
    teamSize: "8 members",
    about: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
};

const tabs = ["About", "Services", "Projects", "Reviews", "Credentials FAQ"];

const businessHours = [
    { day: "Mon - Fri", hours: "8:00 AM - 8:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 8:00 PM" },
    { day: "Sunday", hours: "Closed" },
];

const services = [
    {
        title: "Cleaning",
        description: "Comprehensive cleaning for residential homes, businesses, and commercial properties to maintain hygiene.",
        initial: "M",
        color: "bg-primary",
    },
    {
        title: "Residential Cleaning",
        description: "Deep residential cleaning for apartments, condominiums, houses, and townhomes to maintain hygiene.",
    },
    {
        title: "Commercial Cleaning",
        description: "Comprehensive cleaning for commercial offices, businesses, and properties to maintain standards.",
    },
    {
        title: "Surface & Area Cleaning",
        description: "Comprehensive cleaning for residential homes, businesses, and commercial properties with attention to detail.",
    },
];

const availableDates = [
    { day: "Sun", date: 4, active: true },
    { day: "Mon", date: 4 },
    { day: "Sun", date: 4 },
    { day: "Sun", date: 4 },
    { day: "Sun", date: 4 },
    { day: "Sun", date: 4 },
    { day: "Sun", date: 4 },
];

const timeSlots = ["7:30 pm", "8:30 pm", "8:30 pm"];

const projectImages = [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1573497019236-17f8177b81e8?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=800&q=80",
];

const reviews = [
    {
        name: "Jane Cooper",
        role: "Home Owner",
        avatar: "/avatars/avatar-1.jpg",
        rating: 5,
        review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    },
    {
        name: "Bonnie Cooper",
        role: "Home Owner",
        avatar: "/avatars/avatar-2.jpg",
        rating: 5,
        review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        name: "Dionne Russell",
        role: "Home Owner",
        avatar: "/avatars/avatar-1.jpg",
        rating: 4,
        review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    },
    {
        name: "Arlene McCoy",
        role: "Home Owner",
        avatar: "/avatars/avatar-2.jpg",
        rating: 5,
        review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
];

const credentials = [
    { title: "Licensed & Insured", icon: Shield01Icon },
    { title: "Certified Green", icon: Award01Icon },
];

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

interface BookingFormData {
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
}

type ModalStep = "form" | "summary" | "confirmed";

const initialBookingData: BookingFormData = {
    service: "",
    bedrooms: "",
    bathrooms: "",
    cleaningType: "",
    extras: [],
    pets: "",
    frequency: "",
    startTime: "",
    flexibleSchedule: false,
    date: "20 Jan 2026",
    time: "7:30 pm",
    address: "",
    message: "",
};

export default function ServiceDetailPage() {
    const form = useAppForm({
        defaultValues: { zip: "", frequency: "", type: "" },
        onSubmit: async ({ value }) => {
            console.log("Booking:", value);
        },
    });

    /* ── Modal state ── */
    const [modalOpen, setModalOpen] = useState(false);
    const [step, setStep] = useState<ModalStep>("form");
    const [bookingData, setBookingData] = useState<BookingFormData>(initialBookingData);

    const openModal = () => {
        setStep("form");
        setBookingData(initialBookingData);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        // Reset after animation
        setTimeout(() => {
            setStep("form");
            setBookingData(initialBookingData);
        }, 200);
    };

    const updateBookingData = (patch: Partial<BookingFormData>) => {
        setBookingData((prev) => ({ ...prev, ...patch }));
    };

    return (
        <section className="container mx-auto px-6 py-16 space-y-8">
            {/* Provider Header */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Link href="/" className="hover:text-primary">
                            Home
                        </Link>
                        <span>/</span>
                        <Link href="/services" className="hover:text-primary">
                            House Cleaning
                        </Link>
                        <span>/</span>
                        <span className="text-foreground font-medium">{provider.name}</span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6">
                        <div className="relative h-32 w-32 shrink-0 rounded-lg overflow-hidden">
                            <Image src={provider.image} alt={provider.name} fill className="object-cover" />
                        </div>

                        <div className="space-y-3">
                            <h1 className="text-2xl font-bold">{provider.name}</h1>

                            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <HugeiconsIcon icon={Location01Icon} size={14} />
                                    {provider.tagline}
                                </span>
                                <span className="flex items-center gap-1">
                                    <StarRating rating={provider.rating} size={12} />
                                    <span className="font-medium text-foreground">{provider.rating}</span>
                                </span>
                            </div>

                            <div className="flex gap-4 p-1">
                                <Button size="sm">Message</Button>
                                <Button size="sm">Request a call</Button>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-6 overflow-x-auto border-b">
                        {tabs.map((tab, i) => (
                            <button
                                key={tab}
                                className={cn(
                                    "pb-3 text-sm font-medium whitespace-nowrap border-b-2 transition",
                                    i === 0
                                        ? "border-primary text-primary"
                                        : "border-transparent text-muted-foreground hover:text-foreground",
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold">About the Service</h2>
                        <p className="text-muted-foreground leading-relaxed">{provider.about}</p>
                    </div>
                </div>

                {/* Right: Pricing Card */}
                <div className="rounded-lg border p-6 shadow-sm space-y-4 h-fit">
                    <div>
                        <p className="text-sm text-muted-foreground">{provider.priceUnit}</p>
                        <p className="text-3xl font-bold text-primary">{provider.price}</p>
                    </div>

                    <form className="space-y-4 text-sm">
                        <form.AppField name="zip">
                            {(field) => <field.FormInput type="text" label="Zip Code" placeholder="Enter your zip code" />}
                        </form.AppField>
                        <form.AppField name="frequency">
                            {(field) => <field.FormInput type="text" label="Frequency" placeholder="Select frequency" />}
                        </form.AppField>
                        <form.AppField name="type">
                            {(field) => <field.FormInput type="text" label="Service Type" placeholder="Select service type" />}
                        </form.AppField>
                    </form>

                    <Button className="w-full" onClick={openModal}>
                        Request Quote
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: "Experience", value: provider.experience, icon: Briefcase01Icon },
                    { label: "Completed", value: provider.completedJobs, icon: TaskDone01Icon },
                    { label: "Team", value: provider.teamSize, icon: UserMultiple02Icon },
                    { label: "Response", value: provider.responseTime, icon: Clock01Icon },
                ].map((stat) => (
                    <div key={stat.label} className="text-center p-4 rounded-lg border">
                        <p className="text-lg font-bold">{stat.value}</p>
                        <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Business Hours */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Business Hours</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {businessHours.map((schedule) => (
                        <div key={schedule.day} className="rounded-lg border bg-white p-4 text-center">
                            <p className="text-sm text-muted-foreground">{schedule.day}</p>
                            <p className={cn("mt-1 font-semibold", schedule.hours === "Closed" ? "text-red-500" : "")}>{schedule.hours}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Services */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Services</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {services.map((service) => (
                        <div key={service.title} className="rounded-lg border p-4 hover:shadow-md transition">
                            <div>
                                <h3 className="font-semibold">{service.title}</h3>
                                <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Date */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Date</h2>
                    <button className="text-sm text-primary font-medium flex items-center gap-1">
                        <HugeiconsIcon icon={Calendar01Icon} size={16} />
                        view by
                    </button>
                </div>
                <div className="flex gap-3 overflow-x-auto">
                    {availableDates.map((d, i) => (
                        <button
                            key={i}
                            className={cn(
                                "flex flex-col items-center justify-center rounded-lg border px-4 py-3 min-w-16 transition",
                                d.active ? "bg-primary text-white border-primary" : "bg-white hover:border-primary",
                            )}
                        >
                            <span className="text-xs font-medium">{d.day}</span>
                            <span className="text-lg font-bold mt-0.5">{d.date}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Time */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Time</h2>
                <div className="flex gap-3 flex-wrap">
                    {timeSlots.map((time, i) => (
                        <button
                            key={i}
                            className={cn(
                                "rounded-full border px-6 py-2.5 text-sm font-medium transition",
                                i === 0 ? "bg-primary text-white border-primary" : "bg-white hover:border-primary",
                            )}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            </div>

            {/* Projects */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Projects</h2>
                    <button className="text-sm text-primary font-medium">View Portfolio</button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {projectImages.map((img, i) => (
                        <div key={i} className="relative h-48 rounded-lg overflow-hidden">
                            <Image
                                src={img}
                                alt={`Project ${i + 1}`}
                                fill
                                className="object-cover hover:scale-105 transition duration-300"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Client Reviews */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Client Reviews</h2>
                    <div className="flex items-center gap-2">
                        <StarRating rating={provider.rating} />
                        <span className="text-sm font-medium">{provider.rating} Average Rating</span>
                    </div>
                </div>

                <div className="space-y-4">
                    {reviews.map((review, i) => (
                        <div key={i} className="rounded-lg border bg-white p-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="relative size-10 overflow-hidden rounded-full bg-gray-200">
                                        <Image src={review.avatar} alt={review.name} fill className="object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold">{review.name}</h4>
                                        <p className="text-sm text-muted-foreground">{review.role}</p>
                                    </div>
                                </div>
                                <StarRating rating={review.rating} />
                            </div>
                            <p className="mt-3 text-sm text-muted-foreground">{review.review}</p>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <Button variant="outline" size="sm">
                        Read all reviews
                    </Button>
                </div>
            </div>

            {/* Verified Excellence */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Verified Excellence</h2>
                <div className="flex flex-wrap gap-4">
                    {credentials.map((cred) => (
                        <div key={cred.title} className="flex items-center gap-2 rounded-full border px-4 py-2">
                            <HugeiconsIcon icon={cred.icon} size={18} className="text-[#22C55E]" />
                            <span className="text-sm font-medium">{cred.title}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ─────────────── Booking Modal ─────────────── */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeModal} />

                    {/* Modal Panel */}
                    <div
                        className={cn(
                            "relative bg-white rounded-2xl shadow-2xl w-full mx-4 animate-in fade-in zoom-in-95 duration-200",
                            step === "confirmed" ? "max-w-md" : "max-w-xl",
                        )}
                    >
                        {step === "form" && (
                            <BookingRequest
                                data={bookingData}
                                onChange={updateBookingData}
                                onNext={() => setStep("summary")}
                                onClose={closeModal}
                            />
                        )}

                        {step === "summary" && (
                            <BookingSummary
                                data={bookingData}
                                onBack={() => setStep("form")}
                                onSubmit={() => setStep("confirmed")}
                                onClose={closeModal}
                            />
                        )}

                        {step === "confirmed" && <RequestConfirm onClose={closeModal} />}
                    </div>
                </div>
            )}
        </section>
    );
}
