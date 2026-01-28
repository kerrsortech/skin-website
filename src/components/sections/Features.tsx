import { GlassCard } from "@/components/ui/glass-card";
import { ScanFace, MessageSquareHeart, TrendingUp, ShieldCheck } from "lucide-react";

const features = [
    {
        icon: ScanFace,
        title: "AI Skin Analysis",
        description: "Deep learning models analyze 100+ skin points to detect concerns and determine skin type with 98% accuracy.",
        color: "text-purple-600",
        bg: "bg-purple-100"
    },
    {
        icon: MessageSquareHeart,
        title: "Smart Consultant",
        description: "24/7 AI dermatologist that educates users and recommends personalized routines based on analysis.",
        color: "text-pink-600",
        bg: "bg-pink-100"
    },
    {
        icon: TrendingUp,
        title: "Growth Analytics",
        description: "Track user concerns, conversion rates, and product performance with our comprehensive admin dashboard.",
        color: "text-blue-600",
        bg: "bg-blue-100"
    },
    {
        icon: ShieldCheck,
        title: "White-Label Ready",
        description: "Fully customizable interface that seamlessly integrates with your brand identity and domain.",
        color: "text-emerald-600",
        bg: "bg-emerald-100"
    }
];

export function Features() {
    return (
        <section id="features" className="py-24 relative overflow-hidden bg-slate-50/50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display">
                        Science Meets <br /><span className="text-primary">Simplicity</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Advanced beauty technology packaged in an elegant, easy-to-integrate platform for modern cosmetics brands.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <GlassCard key={index} className="bg-white/60 border-white/50 hover:bg-white/80 h-full">
                            <div className={`h-12 w-12 rounded-xl ${feature.bg} flex items-center justify-center mb-6`}>
                                <feature.icon className={`h-6 w-6 ${feature.color}`} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
