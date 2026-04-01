"use client";

import { useAppForm } from "@/components/form/form-context";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const bedroomOptions = [
    { value: "1-bedroom", label: "1 bedroom" },
    { value: "2-bedroom", label: "2 bedroom" },
    { value: "3-bedroom", label: "3 bedroom" },
    { value: "4-bedroom", label: "4 bedroom" },
    { value: "5-bedroom", label: "5 bedroom" },
    { value: "6-bedroom", label: "6 bedroom" },
];

const bathroomOptions = [
    { value: "1-bathroom", label: "1 bathroom" },
    { value: "2-bathroom", label: "2 bathroom" },
    { value: "3-bathroom", label: "3 bathroom" },
    { value: "4-bathroom", label: "4 bathroom" },
    { value: "5-bathroom", label: "5 bathroom" },
    { value: "6-bathroom", label: "6 bathroom" },
];

const cleaningTypeOptions = [
    { value: "standard", label: "Standard Cleaning" },
    { value: "deep", label: "Deep Cleaning" },
    { value: "moveout", label: "Move Out Cleaning" },
    { value: "post-construction", label: "Post-construction cleaning" },
    { value: "abandon-rental", label: "Abandon rental cleaning" },
];

const extrasOptions = [
    { value: "window-cleaning", label: "Window Cleaning (Interior)" },
    { value: "fridge-cleaning", label: "Fridge Cleaning" },
    { value: "oven-cleaning", label: "Oven Cleaning" },
    { value: "baseboard-cleaning", label: "Baseboard Cleaning" },
    { value: "laundry", label: "Laundry" },
    { value: "cabinet-cleaning", label: "Interior cabinet cleaning" },
    { value: "basement-cleaning", label: "Basement Cleaning" },
];

const petOptions = [
    { value: "no-pets", label: "No pets in home" },
    { value: "pets", label: "Pets in home" },
];

const frequencyOptions = [
    { value: "once", label: "Just once" },
    { value: "weekly", label: "Every week" },
    { value: "biweekly", label: "Every 2 weeks" },
    { value: "monthly", label: "Once a month" },
];

const startTimeOptions = [
    { value: "undecided", label: "I haven't decided yet" },
    { value: "48-hours", label: "Within 48 hours" },
    { value: "week", label: "Within a week" },
    { value: "further", label: "Further out" },
    { value: "specific", label: "Specific dates" },
];

export default function BookingRequest({ onNext, onClose }: { onNext: () => void; onClose: () => void }) {
    const form = useAppForm({
        defaultValues: {
            service: "",
            bedrooms: "",
            bathrooms: "",
            cleaningType: "",
            extras: [] as string[],
            pets: "",
            frequency: "",
            startTime: "",
            flexibleSchedule: false,
            date: "",
            time: "",
            address: "",
            message: "",
        },
        onSubmit: ({ value }) => {
            console.log("Form submitted:", value);
            onNext();
        },
    });

    return (
        <div className="flex flex-col h-full max-h-[90vh]">
            <div className="flex items-center justify-between border-b px-6 py-4">
                <h2 className="text-xl font-bold">Booking Request</h2>
                <Button variant="outline" size="icon-xs" className="rounded-full" onClick={onClose}>
                    <HugeiconsIcon icon={Cancel01Icon} />
                </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
                <form
                    className="grid gap-4"
                    onSubmit={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        form.handleSubmit();
                    }}
                >
                    <form.AppField name="service">
                        {(field) => <field.FormInput type="text" label="Add Services" placeholder="Select services" />}
                    </form.AppField>

                    <form.AppField name="bedrooms">
                        {(field) => <field.FormRadio label="How many bedrooms?" options={bedroomOptions} />}
                    </form.AppField>

                    <form.AppField name="bathrooms">
                        {(field) => <field.FormRadio label="How many bathrooms?" options={bathroomOptions} />}
                    </form.AppField>

                    <form.AppField name="cleaningType">
                        {(field) => <field.FormRadio label="What kind of cleaning do you need?" options={cleaningTypeOptions} />}
                    </form.AppField>

                    <form.AppField name="extras">
                        {(field) => <field.FormRadio label="Is there anything else you need? (Optional)" options={extrasOptions} />}
                    </form.AppField>

                    <form.AppField name="pets">
                        {(field) => <field.FormRadio label="Any pets in the house?" options={petOptions} />}
                    </form.AppField>

                    <form.AppField name="frequency">
                        {(field) => <field.FormRadio label="How often do you want the house cleaned?" options={frequencyOptions} />}
                    </form.AppField>

                    <form.AppField name="startTime">
                        {(field) => <field.FormRadio label="When do you need this job to start?" options={startTimeOptions} />}
                    </form.AppField>

                    <form.AppField name="flexibleSchedule">
                        {(field) => (
                            <div className="flex items-center justify-between">
                                <label htmlFor={field.name} className="text-muted-foreground">
                                    I can work with the pro&apos;s schedule if they aren&apos;t available in the time I chose
                                </label>
                                <Switch
                                    id={field.name}
                                    checked={field.state.value}
                                    onCheckedChange={(value) => field.handleChange(value)}
                                />
                            </div>
                        )}
                    </form.AppField>

                    <div className="grid grid-cols-2 gap-4">
                        <form.AppField name="date">{(field) => <field.FormInput label="Date" type="date" />}</form.AppField>
                        <form.AppField name="time">{(field) => <field.FormInput label="Time" type="time" />}</form.AppField>
                    </div>

                    <form.AppField name="address">
                        {(field) => <field.FormInput label="Address" placeholder="Enter your address" />}
                    </form.AppField>

                    <form.AppField name="message">
                        {(field) => (
                            <field.FormTextarea label="Add a message (optional)" placeholder="Share any extra info or ask question" />
                        )}
                    </form.AppField>

                    <form.AppForm>
                        <form.FormSubmit label="Booking Request" />
                    </form.AppForm>
                </form>
            </div>
        </div>
    );
}
