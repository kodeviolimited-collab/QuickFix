import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CustomerService02Icon, HelpCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const faqs = [
    {
        question: "How do I change my payment method?",
        answer: "Go to the Payments tab and click 'Add Card' or select 'Set as Default' on an existing card.",
    },
    {
        question: "Where can I see my booking history?",
        answer: "Navigate to the Bookings tab in your profile to view all past and upcoming bookings.",
    },
    {
        question: "Is my data secure?",
        answer: "Yes, we use industry-standard encryption and security measures to protect your data.",
    },
    {
        question: "Where can I see my booking history?",
        answer: "Navigate to the Bookings tab in your profile to view all past and upcoming bookings.",
    },
    {
        question: "Is my data secure?",
        answer: "Yes, we use industry-standard encryption and security measures to protect your data.",
    },
];

export default function Support() {
    return (
        <>
            <div>
                <h3 className="text-lg font-semibold">Help & Support</h3>
                <p className="text-muted-foreground">Manage your help & support information and preferences.</p>
            </div>
            <hr className="-mx-4" />
            <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center gap-3 p-4 rounded-xl border hover:bg-muted transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <HugeiconsIcon icon={CustomerService02Icon} size={20} className="text-primary" />
                    </div>
                    <div className="text-left">
                        <p className="font-semibold">Contact Us</p>
                        <p className="text-sm text-muted-foreground">Talk to our support team</p>
                    </div>
                </button>
                <button className="flex items-center gap-3 p-4 rounded-xl border hover:bg-muted  transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <HugeiconsIcon icon={HelpCircleIcon} size={20} className="text-primary" />
                    </div>
                    <div className="text-left">
                        <p className="font-semibold">Help Center</p>
                        <p className="text-sm text-muted-foreground">Browse FAQS</p>
                    </div>
                </button>
            </div>
            <h4 className="font-semibold">Frequently Asked Questions</h4>
            <Accordion>
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </>
    );
}
