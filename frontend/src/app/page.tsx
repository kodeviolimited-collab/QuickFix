import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    BubbleChatIcon,
    CheckmarkCircle02Icon,
    CustomerSupportIcon,
    Invoice03Icon,
    LeftToRightListStarIcon,
    Location01Icon,
    Search01Icon,
    Shield01Icon,
    StarIcon,
    TaskDone01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

const services = [
    { title: "Cleaning", image: "/services/cleaning.jpg" },
    { title: "Home Services", image: "/services/home-services.jpg" },
    { title: "Installation", image: "/services/installation.jpg" },
    { title: "Repairs", image: "/services/repairs.jpg" },
    { title: "Touch-Ups", image: "/services/touch-ups.jpg" },
    { title: "Landscaping", image: "/services/landscaping.jpg" },
    { title: "Lifting", image: "/services/lifting.jpg" },
    { title: "Oven Repair", image: "/services/oven-repair.jpg" },
];

const steps = [
    {
        title: "Search",
        description: "Find the service you need",
        icon: Search01Icon,
    },
    {
        title: "Compare",
        description: "Check ratings, reviews, and prices",
        icon: LeftToRightListStarIcon,
    },
    {
        title: "Book",
        description: "Schedule and pay securely",
        icon: Invoice03Icon,
    },
    {
        title: "Communicate",
        description: "Service delivered hassle-free",
        icon: BubbleChatIcon,
    },
    {
        title: "Review",
        description: "Share your feedback easily",
        icon: StarIcon,
    },
];

const trustCards = [
    {
        title: "Verified Experts",
        description: "All providers are vetted and reliable.",
        icon: Shield01Icon,
    },
    {
        title: "Transparent Pricing",
        description: "See costs upfront, no hidden fees.",
        icon: Invoice03Icon,
    },
    {
        title: "Secure Payments",
        description: "Pay safely, money released after completion.",
        icon: TaskDone01Icon,
    },
    {
        title: "Customer Support",
        description: "Friendly support is here to help anytime.",
        icon: CustomerSupportIcon,
    },
];

const testimonials = [
    {
        name: "Wade Warren",
        role: "User",
        image: "/avatars/avatar-1.jpg",
        review: "A blog website UI design focuses on creating a clean, engaging, and user-friendly experience to enhance readability and user interaction.",
    },
    {
        name: "Jane Cooper",
        role: "User",
        image: "/avatars/avatar-2.jpg",
        review: "A blog website UI design focuses on creating a clean, engaging, and user-friendly experience to enhance readability and user interaction.",
    },
];

const faqs = [
    {
        question: "How do I book a service?",
        answer: "Simply search for the service you need, compare available providers, choose your preferred time, and confirm your booking online.",
    },
    {
        question: "Are the service providers verified?",
        answer: "Yes, all service providers go through a verification process to ensure quality, reliability, and safety.",
    },
    {
        question: "How does payment work?",
        answer: "Payments are processed securely through the platform, and funds are handled safely based on service completion.",
    },
    {
        question: "Can I reschedule or cancel a booking?",
        answer: "Yes, depending on the provider’s policy, you can reschedule or cancel from your booking dashboard.",
    },
    {
        question: "What if I’m not satisfied with the service?",
        answer: "You can contact our support team, and we’ll work with you and the provider to resolve the issue.",
    },
    {
        question: "Do you offer customer support?",
        answer: "Yes, our customer support team is available to help with bookings, payments, and service issues.",
    },
];

function SectionHeading({ className, eyebrow, title }: { className?: string; eyebrow?: string; title: string }) {
    return (
        <div className={cn("text-center space-y-2", className)}>
            {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
            <h2 className="text-3xl font-bold">{title}</h2>
        </div>
    );
}

export default function Home() {
    return (
        <>
            {/* Hero */}
            <section
                className="relative min-h-[75vh] overflow-hidden bg-cover bg-center flex justify-center items-center"
                style={{ backgroundImage: "url('/hero.png')" }}
            >
                <div className="absolute inset-0 bg-[linear-gradient(359.43deg,rgba(35,144,224,0.2)_0.47%,rgba(8,67,153,0.2)_99.49%)]" />

                <div className="flex flex-col gap-10 z-10 w-full container mx-auto px-6">
                    <h1 className="text-5xl text-white text-center font-bold max-w-4xl mx-auto">
                        Reliable Home Services, Delivered Professionally
                    </h1>

                    <div className="bg-white rounded-md w-full max-w-4xl mx-auto flex flex-col md:flex-row overflow-hidden shadow-lg">
                        <input placeholder="Search your services" className="flex-1 px-4 py-3 outline-none text-sm" />
                        <button className="border-t md:border-t-0 md:border-l border-gray-200 px-4 py-3 text-sm flex items-center justify-center gap-2 text-gray-600">
                            <HugeiconsIcon icon={Location01Icon} size={18} />
                            Location
                        </button>
                        <Button className="rounded-none px-6">Search</Button>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="container mx-auto px-6 py-16">
                <SectionHeading title="Our Services" />

                <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {services.map((service) => (
                        <div key={service.title} className="overflow-hidden rounded-lg border bg-accent hover:shadow-md transition">
                            <div className="relative h-40 w-full">
                                <Image src="/hero.png" alt={service.title} fill className="object-cover" />
                            </div>
                            <div className="py-3 text-center text-sm md:text-base font-medium">{service.title}</div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 flex justify-center">
                    <Button variant="secondary" size="sm">
                        Load more
                    </Button>
                </div>
            </section>

            {/* How it works */}
            <section className="bg-accent">
                <div className="container mx-auto px-6 py-16">
                    <SectionHeading eyebrow="How It Works" title="Your Trusted Service Journey" />

                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 relative">
                        {steps.map((step, index) => (
                            <div key={step.title} className="relative text-center">
                                <div className="mx-auto h-16 w-16 rounded-full border border-primary/10 bg-white flex items-center justify-center shadow-sm">
                                    <HugeiconsIcon icon={step.icon} size={28} className="text-primary" />
                                </div>

                                {index !== steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dotted border-primary" />
                                )}

                                <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                                <p className="mt-1 text-sm text-muted-foreground max-w-40 mx-auto">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why trust us */}

            <section className="container mx-auto px-6 py-16">
                <div className="grid lg:grid-cols-2 gap-6 items-start">
                    <div className="space-y-4">
                        <SectionHeading className="text-left" eyebrow="Trusted & Secure" title="Why You Can Trust Us" />
                        <p className="text-muted-foreground">
                            We connect you with carefully verified professionals, offer transparent pricing with no hidden fees, and ensure
                            secure payments for every booking.
                        </p>
                        <ul className="space-y-2">
                            {["Verified Professionals", "Transparent Pricing", "Secure Payments", "Quality Assurance"].map((item) => (
                                <li key={item} className="flex items-center gap-2">
                                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={20} className="text-[#22C55E]" />
                                    <span className="font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {trustCards.map((card) => (
                            <div key={card.title} className="rounded-lg border p-4 shadow-sm hover:shadow-md transition">
                                <div className="h-10 w-10 rounded-md bg-[#0C63E7] flex items-center justify-center">
                                    <HugeiconsIcon icon={card.icon} size={18} className="text-white" />
                                </div>
                                <h3 className="mt-3 text-lg font-semibold">{card.title}</h3>
                                <p className="mt-1 text-muted-foreground">{card.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="bg-accent">
                <div className="container mx-auto px-6 py-16">
                    <SectionHeading eyebrow="Real Feedback" title="What Our Customers Say" />

                    <div className="mt-8 grid md:grid-cols-2 gap-6">
                        {testimonials.map((testimonial) => (
                            <div key={testimonial.name} className="rounded-lg border bg-white p-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="relative size-10 overflow-hidden rounded-full bg-gray-200">
                                            <Image src={testimonial.image} alt={testimonial.name} fill className="object-cover" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold">{testimonial.name}</h4>
                                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-1 text-[#FF7A00]">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <HugeiconsIcon key={i} icon={StarIcon} size={14} />
                                        ))}
                                    </div>
                                </div>

                                <p className="mt-3 text-muted-foreground">{testimonial.review}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 flex justify-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#0C63E7]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#D1D5DB]" />
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="container mx-auto px-6 py-16">
                <SectionHeading title="FAQ" />

                <Accordion className="mt-8">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index}>
                            <AccordionTrigger>{faq.question}</AccordionTrigger>
                            <AccordionContent>{faq.answer}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </section>
        </>
    );
}
