import Sidebar from "@/components/main/sidebar";

export default function DashboardLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <section className="container mx-auto px-6 py-16">
            <div className="grid md:grid-cols-[240px_1fr] gap-6">
                {/* Sidebar */}
                <aside className="border rounded-lg p-4">
                    <h2 className="text-xl font-bold">Setting</h2>

                    <nav className="mt-4 flex flex-col gap-2">
                        <Sidebar />
                    </nav>
                </aside>

                {/* Content */}
                <main className="border rounded-lg p-4 space-y-4">{children}</main>
            </div>
        </section>
    );
}
