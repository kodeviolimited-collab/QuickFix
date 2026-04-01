import { cn } from "@/lib/utils";

export default function SectionHeading({ className, eyebrow, title }: { className?: string; eyebrow?: string; title: string }) {
    return (
        <div className={cn("text-center space-y-2", className)}>
            {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
            <h2 className="text-3xl font-bold">{title}</h2>
        </div>
    );
}
