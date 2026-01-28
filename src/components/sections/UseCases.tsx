import { GlassCard } from "@/components/ui/glass-card";
import { Store, ShoppingCart, Hospital, Building2 } from "lucide-react";

const useCases = [
    {
        icon: Store,
        title: "D2C Cosmetic Brands",
        description: "Offer personalized routines that increase trust and convert first-time visitors into loyal customers."
    },
    {
        icon: ShoppingCart,
        title: "Beauty Marketplaces",
        description: "Guide shoppers across large catalogs to find the perfect match, reducing decision paralysis."
    },
    {
        icon: Hospital,
        title: "Clinics & Cosmetology",
        description: "Provide scalable pre-consultation insights to qualify leads and educate patients before booking."
    },
    {
        icon: Building2,
        title: "Retail & E-commerce",
        description: "Reduce returns due to mismatched products by offering accurate, AI-backed recommendations."
    }
];

export function UseCases() {
    return (
        <section className="py-12 lg:py-24 bg-slate-900/50 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-slate-900 -z-20" />
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-slate-900 to-slate-900 -z-10" />

            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Built for teams selling <span className="text-primary-400">skincare.</span>
                    </h2>
                    <p className="text-lg text-slate-400">
                        Tailored solutions for every business model in the beauty industry.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {useCases.map((useCase, index) => (
                        <GlassCard key={index} className="bg-white/5 border-white/10 hover:bg-white/10">
                            <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary-300 mb-4">
                                <useCase.icon className="h-5 w-5" />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">{useCase.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                {useCase.description}
                            </p>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
