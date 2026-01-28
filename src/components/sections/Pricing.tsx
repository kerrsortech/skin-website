import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Check } from "lucide-react";

const plans = [
    {
        name: "Starter",
        price: "$299",
        period: "/month",
        description: "Perfect for small beauty brands starting their AI journey.",
        features: [
            "White-label Skin Analysis",
            "Up to 1,000 scans/month",
            "Basic Product Recommendations",
            "Email Support",
            "Standard Analytics"
        ],
        cta: "Start Free Trial",
        highlight: false
    },
    {
        name: "Growth",
        price: "$599",
        period: "/month",
        description: "For scaling brands needing advanced customization and chat.",
        features: [
            "Everything in Starter",
            "AI Chatbot Assistant",
            "Up to 10,000 scans/month",
            "Advanced Customization",
            "Priority Support",
            "API Access"
        ],
        cta: "Get Started",
        highlight: true
    },
    {
        name: "Enterprise",
        price: "Custom",
        period: "",
        description: "Full-scale solution for national retailers and major brands.",
        features: [
            "Everything in Growth",
            "Unlimited Scans",
            "Custom AI Model Tuning",
            "Dedicated Account Manager",
            "On-premise Deployment Options",
            "SLA Guarantee"
        ],
        cta: "Contact Sales",
        highlight: false
    }
];

export function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display">
                        Simple, Transparent <br />
                        <span className="text-primary">Pricing</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Choose the perfect plan to elevate your customer experience. No hidden fees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <GlassCard
                            key={index}
                            className={`relative flex flex-col ${plan.highlight ? 'bg-white border-primary/30 shadow-2xl scale-105 z-10' : 'bg-white/60 border-white/60'}`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-purple-600 rounded-t-2xl" />
                            )}

                            <div className="p-6 border-b border-slate-100">
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                                <div className="mb-4">
                                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                                    <span className="text-slate-500 font-medium">{plan.period}</span>
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {plan.description}
                                </p>
                            </div>

                            <div className="flex-1 p-6 space-y-4">
                                {plan.features.map((feature, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                                        <span className="text-sm text-slate-700">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="p-6 pt-0">
                                <Button
                                    className={`w-full ${plan.highlight ? 'bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}`}
                                    size="lg"
                                >
                                    {plan.cta}
                                </Button>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
