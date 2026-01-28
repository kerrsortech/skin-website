import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const items = [
    { label: "Features", href: "#features" },
    { label: "Skin Analysis", href: "#analysis" },
    { label: "How it Works", href: "#how-it-works" },
    { label: "For Business", href: "#admin" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);


    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
        >
            <div
                className={cn(
                    "pointer-events-auto transition-all duration-500 ease-in-out flex items-center justify-between",
                    scrolled
                        ? "w-full max-w-5xl bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg shadow-black/5 rounded-full py-3 px-6"
                        : "w-full max-w-7xl bg-transparent py-4 px-0"
                )}
            >
                <Logo className="scale-90 md:scale-100" />

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {items.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors tracking-wide"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    {!scrolled && (
                        <a href="#login" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Log in</a>
                    )}
                    <Button className="rounded-full px-6 bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-purple-500/20 transition-all hover:scale-105 active:scale-95">
                        Get Started
                    </Button>
                </div>

                {/* Mobile Nav */}
                <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-6 w-6" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent>
                        <div className="flex flex-col gap-6 mt-10">
                            <Logo className="mb-4" />
                            {items.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="text-lg font-medium text-slate-800 hover:text-primary"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <Button className="w-full mt-4 rounded-full">Get Started</Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </motion.header>
    );
}
