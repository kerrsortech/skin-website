import { GlassCard } from "@/components/ui/glass-card";
import { Star } from "lucide-react";

const testimonials = [
    {
        quote: "Claria transformed our e-commerce conversion rates. The skin analysis tool gave our customers the confidence to buy the right products.",
        author: "Sarah Jenkins",
        role: "Founder, Glow Beauty",
        rating: 5
    },
    {
        quote: "The implementation was seamless. We had the AI widget live on our store in less than 48 hours. The support team is incredible.",
        author: "Michael Chen",
        role: "CTO, PureSkin Labs",
        rating: 5
    },
    {
        quote: "Our return rate dropped by 40% because customers finally understand their skin type before purchasing. Game changer.",
        author: "Emma Rodriguez",
        role: "Head of Digital, Luminous",
        rating: 5
    }
];

export function Testimonials() {
    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-display">
                        Loved by Modern <br />
                        <span className="text-primary">Beauty Brands</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <GlassCard key={i} className="bg-slate-50/50 border-slate-100 hover:bg-white transition-colors">
                            <div className="flex gap-1 mb-6">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-slate-600 italic mb-6 leading-relaxed">
                                "{t.quote}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                                    {t.author[0]}
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900 text-sm">{t.author}</div>
                                    <div className="text-xs text-slate-500">{t.role}</div>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
