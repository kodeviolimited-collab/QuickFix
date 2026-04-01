"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const serviceSelectOptions = ["Home Services", "Office Services", "Commercial Services"];
const bedroomOptions = ["1 bedroom", "2 bedroom", "3 bedroom", "4 bedroom", "5 bedroom", "6 bedroom"];
const bathroomOptions = ["1 bathroom", "2 bathroom", "3 bathroom", "4 bathroom", "5 bathroom", "6 bathroom"];
const cleaningTypeOptions = [
    "Standard Cleaning",
    "Deep Cleaning",
    "Move Out Cleaning",
    "Post-construction cleaning",
    "Abandon rental cleaning",
];
const extrasOptions = [
    "Window Cleaning (Interior)",
    "Fridge Cleaning",
    "Oven Cleaning",
    "Baseboard Cleaning",
    "Laundry",
    "Interior cabinet cleaning",
    "Basement Cleaning",
];
const petOptions = ["No pets in home", "Pets in home"];
const frequencyBookingOptions = ["Just once", "Every week", "Every 2 weeks", "Once a month"];
const startTimeOptions = ["I haven't decided yet", "Within 48 hours", "Within a week", "Further out", "Specific dates"];

type BookingFormData = {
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
};

function ChipSelector({
    options,
    selected,
    onSelect,
    multiple = false,
}: {
    options: string[];
    selected: string | string[];
    onSelect: (value: string) => void;
    multiple?: boolean;
}) {
    return (
        <div className="flex flex-wrap gap-2">
            {options.map((option) => {
                const isSelected = multiple ? (selected as string[]).includes(option) : selected === option;
                return (
                    <button
                        key={option}
                        type="button"
                        onClick={() => onSelect(option)}
                        className={cn(
                            "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                            isSelected
                                ? "bg-primary text-white border-primary"
                                : "bg-white text-foreground border-gray-200 hover:border-primary/50",
                        )}
                    >
                        {option}
                    </button>
                );
            })}
        </div>
    );
}

export default function BookingRequest({
    data,
    onChange,
    onNext,
    onClose,
}: {
    data: BookingFormData;
    onChange: (patch: Partial<BookingFormData>) => void;
    onNext: () => void;
    onClose: () => void;
}) {
    const toggleExtra = (value: string) => {
        onChange({
            extras: data.extras.includes(value) ? data.extras.filter((e) => e !== value) : [...data.extras, value],
        });
    };

    return (
        <div className="flex flex-col h-full max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between border-b px-6 py-4 shrink-0">
                <h2 className="text-lg font-bold">Booking Request</h2>
                <button type="button" onClick={onClose} className="rounded-full p-1 hover:bg-gray-100 transition">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                {/* Add Services */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">Add Services</label>
                    <select
                        value={data.service}
                        onChange={(e) => onChange({ service: e.target.value })}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    >
                        <option value="">Select Services</option>
                        {serviceSelectOptions.map((opt) => (
                            <option key={opt} value={opt}>
                                {opt}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Bedrooms */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">How many bedrooms?</label>
                    <ChipSelector options={bedroomOptions} selected={data.bedrooms} onSelect={(v) => onChange({ bedrooms: v })} />
                </div>

                {/* Bathrooms */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">How many bathrooms?</label>
                    <ChipSelector options={bathroomOptions} selected={data.bathrooms} onSelect={(v) => onChange({ bathrooms: v })} />
                </div>

                {/* Cleaning Type */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">What kind of cleaning do you need?</label>
                    <ChipSelector
                        options={cleaningTypeOptions}
                        selected={data.cleaningType}
                        onSelect={(v) => onChange({ cleaningType: v })}
                    />
                </div>

                {/* Extras */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">
                        Is there anything else you need? <span className="font-normal text-muted-foreground">(Optional)</span>
                    </label>
                    <ChipSelector options={extrasOptions} selected={data.extras} onSelect={toggleExtra} multiple />
                </div>

                {/* Pets */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">Any pets in the house?</label>
                    <ChipSelector options={petOptions} selected={data.pets} onSelect={(v) => onChange({ pets: v })} />
                </div>

                {/* Frequency */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">How often do you want the house cleaned?</label>
                    <ChipSelector
                        options={frequencyBookingOptions}
                        selected={data.frequency}
                        onSelect={(v) => onChange({ frequency: v })}
                    />
                </div>

                {/* Start Time */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">When do you need this job to start?</label>
                    <ChipSelector options={startTimeOptions} selected={data.startTime} onSelect={(v) => onChange({ startTime: v })} />
                </div>

                {/* Flexible Schedule Toggle */}
                <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-muted-foreground">
                        I can work with the pro&apos;s schedule if they aren&apos;t available in the time I chose
                    </p>
                    <button
                        type="button"
                        onClick={() => onChange({ flexibleSchedule: !data.flexibleSchedule })}
                        className={cn(
                            "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
                            data.flexibleSchedule ? "bg-primary" : "bg-gray-300",
                        )}
                    >
                        <span
                            className={cn(
                                "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                                data.flexibleSchedule ? "translate-x-6" : "translate-x-1",
                            )}
                        />
                    </button>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm font-semibold">Date : {data.date}</p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold">Time : {data.time}</p>
                    </div>
                </div>

                {/* Address */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">Address</label>
                    <input
                        type="text"
                        value={data.address}
                        onChange={(e) => onChange({ address: e.target.value })}
                        placeholder="Enter your address"
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                </div>

                {/* Message */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold">
                        Add a message <span className="font-normal text-muted-foreground">(optional)</span>
                    </label>
                    <textarea
                        value={data.message}
                        onChange={(e) => onChange({ message: e.target.value })}
                        placeholder="Share any extra info or ask question"
                        rows={4}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                    />
                </div>
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-4 shrink-0">
                <Button className="w-full" onClick={onNext}>
                    Booking Request
                </Button>
            </div>
        </div>
    );
}
