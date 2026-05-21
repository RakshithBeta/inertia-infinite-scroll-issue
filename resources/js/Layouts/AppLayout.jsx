import { Link } from '@inertiajs/react';

export default function AppLayout({ title, children }) {
    return (
        <div className="min-h-screen">
            <header className="border-b border-gray-200 bg-white">
                <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
                    <h1 className="text-lg font-semibold">{title}</h1>
                    <nav className="flex gap-4 text-sm">
                        <Link href="/" className="text-blue-600 hover:underline">
                            Home
                        </Link>
                        <Link href="/investors" className="text-blue-600 hover:underline">
                            Investors
                        </Link>
                    </nav>
                </div>
            </header>
            <main className="mx-auto max-w-3xl px-6 py-8">{children}</main>
        </div>
    );
}
