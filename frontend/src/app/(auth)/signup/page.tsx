"use client";

import { useAppForm } from "@/components/form/form-context";
import { Apple, Facebook, Google } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";

const userSignupSchema = z
    .object({
        name: z.string().min(2, "Enter your full name"),
        email: z.email("Enter your email address"),
        password: z.string().min(6, "Password must be at least 6 characters").max(32, "Password must be at most 32 characters"),
        confirmPassword: z.string().min(1, "Please confirm your password"),
        terms: z.boolean().refine((val) => val === true, {
            message: "You must agree to the terms and privacy policy",
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

const providerSignupSchema = z
    .object({
        name: z.string().min(2, "Enter your full name"),
        email: z.email("Enter your email address"),
        phone: z.string().min(10, "Enter your phone number").max(15, "Phone number must be at most 15 characters"),
        address: z.string().min(5, "Enter your address"),
        password: z.string().min(6, "Password must be at least 6 characters").max(32, "Password must be at most 32 characters"),
        confirmPassword: z.string().min(1, "Please confirm your password"),
        terms: z.boolean().refine((val) => val === true, {
            message: "You must agree to the terms and privacy policy",
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

export default function Signup() {
    return (
        <div className="my-16 mx-auto flex w-full max-w-150 flex-col gap-6 rounded-lg border p-6">
            <h2 className="text-center text-2xl font-bold">Sign Up</h2>

            <Tabs defaultValue="user" className="gap-6">
                <TabsList>
                    <TabsTrigger value="user">User</TabsTrigger>
                    <TabsTrigger value="provider">Password</TabsTrigger>
                </TabsList>
                <TabsContent value="user">
                    <UserForm />
                </TabsContent>
                <TabsContent value="provider">
                    <ProviderForm />
                </TabsContent>
            </Tabs>

            <p className="text-center text-muted-foreground">
                Already have an account?{" "}
                <Link href="/signin" className="text-foreground font-medium hover:underline">
                    Sign in
                </Link>
            </p>

            <div className="flex items-center">
                <div className="grow border-t"></div>
                <span className="shrink mx-4 text-muted-foreground">OR</span>
                <div className="grow border-t"></div>
            </div>

            <div className="grid gap-4">
                <Button variant="outline">
                    <Facebook /> Sign up with Facebook
                </Button>
                <Button variant="outline">
                    <Google /> Sign up with Google
                </Button>
                <Button variant="outline">
                    <Apple /> Sign up with Apple
                </Button>
            </div>
        </div>
    );
}

function UserForm() {
    const router = useRouter();

    const form = useAppForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            terms: false,
        },
        validators: {
            onChange: userSignupSchema,
        },
        onSubmit: async ({ value }) => {
            console.log("Signup form values:", value);
            router.push("/");
        },
    });

    return (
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
                {(field) => <field.FormInput type="password" label="Confirm Password" placeholder="Re-enter your password" />}
            </form.AppField>

            <form.AppField name="terms">
                {(field) => (
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="terms"
                            checked={field.state.value}
                            onCheckedChange={(checked) => field.handleChange(checked === true)}
                            aria-invalid={field.state.meta.isTouched && !field.state.meta.isValid}
                        />
                        <label htmlFor="terms" className="text-muted-foreground">
                            I agree to the <span className="text-foreground font-medium">terms of service</span> and{" "}
                            <span className="text-foreground font-medium">privacy policy</span>.
                        </label>
                    </div>
                )}
            </form.AppField>

            <form.AppForm>
                <form.FormSubmit label="Sign Up" />
            </form.AppForm>
        </form>
    );
}

function ProviderForm() {
    const router = useRouter();

    const form = useAppForm({
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            address: "",
            password: "",
            confirmPassword: "",
            terms: false,
        },
        validators: {
            onChange: providerSignupSchema,
        },
        onSubmit: async ({ value }) => {
            console.log("Signup form values:", value);
            router.push("/");
        },
    });

    return (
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

            <form.AppField name="phone">
                {(field) => <field.FormInput type="tel" label="Phone Number" placeholder="Enter your phone number" />}
            </form.AppField>

            <form.AppField name="address">
                {(field) => <field.FormInput type="text" label="Address" placeholder="Enter your address" />}
            </form.AppField>

            <form.AppField name="password">
                {(field) => <field.FormInput type="password" label="Password" placeholder="Enter your password" />}
            </form.AppField>

            <form.AppField name="confirmPassword">
                {(field) => <field.FormInput type="password" label="Confirm Password" placeholder="Re-enter your password" />}
            </form.AppField>

            <form.AppField name="terms">
                {(field) => (
                    <div className="flex items-center gap-2">
                        <Checkbox
                            id="terms"
                            checked={field.state.value}
                            onCheckedChange={(checked) => field.handleChange(checked === true)}
                            aria-invalid={field.state.meta.isTouched && !field.state.meta.isValid}
                        />
                        <label htmlFor="terms" className="text-muted-foreground">
                            I agree to the <span className="text-foreground font-medium">terms of service</span> and{" "}
                            <span className="text-foreground font-medium">privacy policy</span>.
                        </label>
                    </div>
                )}
            </form.AppField>

            <form.AppForm>
                <form.FormSubmit label="Sign Up" />
            </form.AppForm>
        </form>
    );
}
