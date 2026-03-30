import { Button } from "@/components/ui/button";
import { ArrowDataTransferHorizontalIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const collections = [
    {
        title: "PAINTED BACKINGS.",
        description: "Hand-crafted masterpieces from Hollywood history.",
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    },
    {
        title: "DIGITAL PRINTS",
        description: "Hand-crafted masterpieces from Hollywood history.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    },
    {
        title: "PHOTO BACKINGS",
        description: "Hand-crafted masterpieces from Hollywood history.",
        image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
    },
    {
        title: "CUSTOM PHOTOGRAPHY",
        description: "Hand-crafted masterpieces from Hollywood history.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop",
    },
];

const portfolios = [
    {
        title: "ARTIST PORTFOLIO",
        description: "Explore the work of our master painters and digital artists.",
    },
    {
        title: "ARTIST PORTFOLIO",
        description: "Explore the work of our master painters and digital artists.",
    },
    {
        title: "ARTIST PORTFOLIO",
        description: "Explore the work of our master painters and digital artists.",
    },
];

export default function Home() {
    return (
        <>
            {/* Hero */}
            <section
                className="relative min-h-[80vh] overflow-hidden bg-cover bg-center flex justify-center items-center"
                style={{ backgroundImage: "url('/slide.jpg')" }}
            >
                <div className="absolute inset-0 bg-black/40" />

                <div className="dark text-white flex flex-col gap-6 z-10">
                    <h1 className="text-8xl text-center font-bold">
                        <span className="font-serif italic font-semibold">Omni</span> <span>SEARCH.</span>
                    </h1>

                    <div className="max-w-164 mx-auto flex justify-between items-center">
                        <p>The world&apos;s most comprehensive library documenting backdrop and scenic production design.</p>
                        <Button>Launch Library →</Button>
                    </div>
                </div>
            </section>

            {/* Collection Section */}
            <section className="container mx-auto px-6 py-16">
                <div className="grid items-center gap-6 md:grid-cols-2">
                    <h2 className="text-6xl font-black uppercase">
                        The <br /> Collection
                    </h2>
                    <p className="max-w-100 ml-auto">
                        Our library is indexed to provide precise matching for any production requirement, from historical accuracy to
                        futuristic vision.
                    </p>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    {collections.map((item) => (
                        <div key={item.title} className="group relative h-88 overflow-hidden rounded-[32px]">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                                <div>
                                    <h3 className="text-3xl font-extrabold uppercase">{item.title}</h3>
                                    <p className="mt-3">{item.description}</p>
                                </div>

                                <button className="flex size-10 items-center justify-center rounded-full border">
                                    <HugeiconsIcon icon={ArrowDataTransferHorizontalIcon} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Portfolio cards */}
            <section className="bg-muted py-16">
                <div className="container mx-auto px-6 grid gap-6 md:grid-cols-3">
                    {portfolios.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-[24px] bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition duration-500 hover:scale-105"
                        >
                            <h3 className="text-2xl font-extrabold uppercase">{item.title}</h3>
                            <p className="mt-3">{item.description}</p>
                            <button className="mt-6 p-3 border-b-2 border-foreground text-xs font-bold uppercase tracking-widest">
                                View Portfolio
                            </button>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}
