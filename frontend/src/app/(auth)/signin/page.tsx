"use client";

import { useAppForm } from "@/components/form/form-context";
import { Apple, Facebook, Google } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";

const signinSchema = z.object({
    email: z.email("Enter your email address"),
    password: z.string().min(6, "Password must be at least 6 characters").max(32, "Password must be at most 32 characters"),
    remember: z.boolean(),
});

export default function Signin() {
    const router = useRouter();

    const form = useAppForm({
        defaultValues: { email: "", password: "", remember: false },
        validators: { onChange: signinSchema },
        onSubmit: async ({ value }) => {
            console.log("Signin:", value);
            router.push("/");
        },
    });

    return (
        <div className="my-16 mx-auto flex w-full max-w-150 flex-col gap-6 rounded-lg border p-6">
            <h2 className="text-center text-2xl font-bold">Sign In</h2>

            <form
                className="grid gap-6"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
            >
                <form.AppField name="email">
                    {(field) => <field.FormInput type="email" label="Email" placeholder="Enter your email" />}
                </form.AppField>

                <form.AppField name="password">
                    {(field) => <field.FormInput type="password" label="Password" placeholder="Enter your password" />}
                </form.AppField>

                <div className="flex items-center justify-between">
                    <form.AppField name="remember">
                        {(field) => (
                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="remember"
                                    checked={field.state.value}
                                    onCheckedChange={(c) => field.handleChange(c === true)}
                                />
                                <label htmlFor="remember" className="text-sm text-muted-foreground">
                                    Remember me
                                </label>
                            </div>
                        )}
                    </form.AppField>

                    <Link href="/forgot-password" className="text-primary font-medium hover:underline">
                        Forgot password?
                    </Link>
                </div>

                <form.AppForm>
                    <form.FormSubmit label="Sign In" />
                </form.AppForm>
            </form>

            <p className="text-center text-muted-foreground">
                Do not have account?{" "}
                <Link href="/signup" className="text-foreground font-medium hover:underline">
                    Sign up
                </Link>
            </p>

            <div className="flex items-center">
                <div className="grow border-t"></div>
                <span className="shrink mx-4 text-muted-foreground">OR</span>
                <div className="grow border-t"></div>
            </div>

            <div className="grid gap-4">
                <Button variant="outline">
                    <Facebook /> Sign in with Facebook
                </Button>
                <Button variant="outline">
                    <Google /> Sign in with Google
                </Button>
                <Button variant="outline">
                    <Apple /> Sign in with Apple
                </Button>
            </div>
        </div>
    );
}
