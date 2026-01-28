import { GlassCard } from "@/components/ui/glass-card";
import { ScanFace, ShoppingBag, MessageCircle, LayoutDashboard } from "lucide-react";

const modules = [
    {
        icon: ScanFace,
        title: "AI Skin Analysis",
        features: [
            "Skin type: Oily, Dry, Combination, Sensitive",
            "Concern detection: acne, texture, redness",
            "Skin health score + detailed report"
        ],
        outcome: "Higher confidence → higher conversion",
        color: "text-purple-600",
        bg: "bg-purple-100"
    },
    {
        icon: ShoppingBag,
        title: "Product Recommendation Engine",
        features: [
            "Match products to concerns + skin type",
            "Region-aware catalog targeting",
            "Routine builder for bundles"
        ],
        outcome: "Lift AOV with routine-based upsells",
        color: "text-blue-600",
        bg: "bg-blue-100"
    },
    {
        icon: MessageCircle,
        title: "AI Dermatologist Chatbot",
        features: [
            "24/7 skincare Q&A in natural language",
            "Personalized to the user’s analysis",
            "Guides users and explains 'why'"
        ],
        outcome: "Fewer support tickets + more engagement",
        color: "text-pink-600",
        bg: "bg-pink-100"
    },
    {
        icon: LayoutDashboard,
        title: "Admin Portal",
        features: [
            "Users & insights dashboards",
            "Product management (full CRUD)",
            "Ads manager + CTR tracking"
        ],
        outcome: "Teams can operate without engineering",
        color: "text-emerald-600",
        bg: "bg-emerald-100"
    }
];

export function CoreModules() {
    return (
        <section className="py-12 lg:py-24 relative overflow-hidden bg-slate-50/50">
            {/* Background Gradient */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-slate-50 opacity-50 -z-10" />

            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display">
                        Everything needed to launch <br /><span className="text-primary">AI personalization</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Deploy a complete AI skincare solution under your brand—without building it from scratch.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {modules.map((module, index) => (
                        <GlassCard key={index} className="bg-white/60 border-white/50 hover:bg-white/80 h-full flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`h-12 w-12 rounded-xl ${module.bg} flex items-center justify-center`}>
                                    <module.icon className={`h-6 w-6 ${module.color}`} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{module.title}</h3>
                            </div>

                            <ul className="space-y-3 mb-6 flex-grow">
                                {module.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary/40 mt-1.5 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="pt-4 border-t border-slate-100">
                                <p className="text-sm font-semibold text-slate-900">
                                    <span className="text-slate-400 font-normal">Outcome: </span>
                                    {module.outcome}
                                </p>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
