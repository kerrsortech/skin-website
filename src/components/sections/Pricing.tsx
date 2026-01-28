import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Check } from "lucide-react";

const pricingComponents = [
    {
        name: "One-time White-Label License",
        price: "From £2,500",
        desc: "Complete branded setup & deployment."
    },
    {
        name: "Monthly Platform Fee",
        price: "From £199/mo",
        desc: "Hosting, maintenance & updates."
    },
    {
        name: "Usage",
        price: "Pay-as-you-grow",
        desc: "Scale with your traffic volume."
    }
];

const features = [
    "Full Admin Portal Access",
    "Secure Cloud Hosting",
    "99.9% Uptime SLA",
    "Email & Chat Support",
    "Monthly Feature Updates",
    "Volume Discounts Available"
];

export function Pricing() {
    return (
        <section id="pricing" className="py-12 lg:py-24 bg-slate-50 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display">
                        Simple, Transparent <br />
                        <span className="text-primary">Pricing</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        A commercial model designed for ROI. No hidden fees.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <GlassCard className="relative p-8 md:p-12 overflow-hidden border-2 border-primary/10">
                        {/* Decorative ribbon */}
                        <div className="absolute top-0 right-0 p-4">
                            <div className="bg-primary/10 text-primary font-bold px-4 py-1 rounded-full text-sm">
                                Enterprise Ready
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 relative z-10">
                            {pricingComponents.map((item, index) => (
                                <div key={index} className="flex flex-col">
                                    <h3 className="text-slate-500 font-medium mb-2 uppercase tracking-wide text-xs">{item.name}</h3>
                                    <div className="text-2xl lg:text-3xl font-bold text-slate-900 mb-1">{item.price}</div>
                                    <p className="text-slate-600 text-sm">{item.desc}</p>
                                    {index !== 2 && (
                                        <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-slate-200" style={{ right: `-${(index + 1) * 0}px` }} />
                                    )}
                                    {index !== 2 && (
                                        <div className="hidden md:block absolute top-[10%] bottom-[10%] w-px bg-slate-100 right-[-16px]" />
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Divider */}
                        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-10" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                                        <Check className="w-4 h-4" />
                                    </span>
                                    Everything you need included
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {features.map((feature, i) => (
                                        <div key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col items-center md:items-end gap-4">
                                <Button size="lg" className="w-full md:w-auto h-12 px-8 text-lg bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/10">
                                    Get Custom Quote
                                </Button>
                                <p className="text-xs text-slate-400">
                                    Need a custom implementation? Let's talk.
                                </p>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </section>
    );
}
