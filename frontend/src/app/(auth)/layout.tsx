export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <>
            <div className="h-20 bg-black" />
            {children}
        </>
    );
}
