"use client";

import { useAppForm } from "@/components/form/form-context";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { z } from "zod";

const signupSchema = z
    .object({
        name: z.string().min(2, "Enter your full name"),
        email: z.email("Enter your email address"),
        password: z.string().min(6, "Password must be at least 6 characters").max(32, "Password must be at most 32 characters"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
    });

export default function Signup() {
    const form = useAppForm({
        defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
        validators: {
            onChange: signupSchema,
        },
        onSubmit: async ({ value }) => {
            console.log(value);
        },
    });

    return (
        <div className="my-20 w-full max-w-3xl mx-auto flex flex-col  rounded-lg border px-6 py-12">
            <h2 className="text-2xl font-bold">Signup</h2>
            <form
                className="grid gap-6"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
            >
                <form.AppField name="name">
                    {(field) => <field.FormInput type="text" label="Name" placeholder="Enter your name" />}
                </form.AppField>
                <form.AppField name="email">
                    {(field) => <field.FormInput type="email" label="Email" placeholder="Enter your email" />}
                </form.AppField>
                <form.AppField name="password">
                    {(field) => <field.FormInput type="password" label="Password" placeholder="Enter your password" />}
                </form.AppField>
                <form.AppField name="confirmPassword">
                    {(field) => <field.FormInput type="password" label="Confirm Password" placeholder="Enter your confirm password" />}
                </form.AppField>
                <div className="flex items-center gap-2">
                    <Checkbox id="terms" />
                    <label htmlFor="terms" className="text-muted-foreground">
                        agree to the <span className="text-foreground">terms of services</span> and{" "}
                        <span className="text-foreground">privacy policy</span>
                    </label>
                </div>
                <form.AppForm>
                    <form.FormSubmit label="Sign Up" />
                </form.AppForm>
            </form>
            <p className="text-muted-foreground text-center">
                Already you have account.{" "}
                <Link href="/signin" className="text-foreground hover:underline">
                    Signin
                </Link>
            </p>
        </div>
    );
}
