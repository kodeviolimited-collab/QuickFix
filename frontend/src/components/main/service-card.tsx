import Image from "next/image";
import Link from "next/link";

type Service = {
    title: string;
    image: string;
};

export default function ServiceCard({ service }: { service: Service }) {
    return (
        <Link href="/service" className="overflow-hidden rounded-lg border bg-accent hover:shadow-md transition">
            <div className="relative h-40 w-full">
                <Image src={service.image} alt={service.title} fill className="object-cover" />
            </div>
            <div className="py-3 text-center text-sm md:text-base font-medium">{service.title}</div>
        </Link>
    );
}
