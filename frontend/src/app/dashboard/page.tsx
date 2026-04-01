"use client";

import { useAppForm } from "@/components/form/form-context";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Profile() {
    const form = useAppForm({
        defaultValues: { name: "", email: "", address: "" },
        onSubmit: async ({ value }) => {
            console.log("Booking:", value);
        },
    });
    return (
        <div className="space-y-4">
            {/* Profile Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="relative size-16 rounded-full overflow-hidden">
                        <Image src="/hero.png" alt="Alex Johnson" fill priority className="object-cover" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Alex Johnson</h3>
                        <p className="text-muted-foreground">alex.johnson@example.com</p>
                    </div>
                </div>

                <Button variant="destructive" size="sm">
                    Edit Profile
                </Button>
            </div>

            <hr />

            {/* Form */}
            <form className="space-y-4">
                <form.AppField name="name">
                    {(field) => <field.FormInput type="text" label="Name" placeholder="Enter your name" />}
                </form.AppField>
                <form.AppField name="email">
                    {(field) => <field.FormInput type="email" label="Email" placeholder="Enter your email" />}
                </form.AppField>
                <form.AppField name="address">
                    {(field) => <field.FormInput type="text" label="Address" placeholder="Enter your address" />}
                </form.AppField>
                <div className="flex justify-end">
                    <form.AppForm>
                        <form.FormSubmit label="Save Changes" />
                    </form.AppForm>
                </div>
            </form>
        </div>
    );
}
