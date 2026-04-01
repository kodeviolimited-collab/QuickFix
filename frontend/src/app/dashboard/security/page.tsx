"use client";

import { useAppForm } from "@/components/form/form-context";

export default function Security() {
    const form = useAppForm({
        defaultValues: { currentPassword: "", password: "", confirmPassword: "" },
        onSubmit: async ({ value }) => {
            console.log("Booking:", value);
        },
    });
    return (
        <div className="space-y-4">
            <div>
                <h3 className="text-lg font-semibold">Security</h3>
                <p className="text-muted-foreground">Update your password to keep your account secure.</p>
            </div>

            <hr />

            {/* Form */}
            <form className="space-y-4">
                <form.AppField name="currentPassword">
                    {(field) => <field.FormInput type="text" label="Current Password" placeholder="Enter your current password" />}
                </form.AppField>
                <form.AppField name="password">
                    {(field) => <field.FormInput type="email" label="New Password" placeholder="Enter your new password" />}
                </form.AppField>
                <form.AppField name="confirmPassword">
                    {(field) => <field.FormInput type="text" label="Confirm Password" placeholder="Re-enter your new password" />}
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
