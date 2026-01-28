import { TrendingDown, RefreshCcw, MessageSquare } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export function Problem() {
    return (
        <section className="py-12 lg:py-20 bg-slate-50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                        Stop selling skincare with guesswork.
                    </h2>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        Customers don’t know their skin type or what ingredients solve their concerns.
                        Generic recommendations reduce trust, lower conversion, and increase returns.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <GlassCard className="p-8 space-y-4 rounded-2xl hover:bg-white/80 transition-all border-none shadow-xl shadow-slate-200/50">
                        <div className="h-12 w-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 mb-4">
                            <TrendingDown className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">Low Conversion</h3>
                        <p className="text-slate-600 leading-relaxed">
                            Shoppers leave when they can't decide which product is right for them.
                        </p>
                    </GlassCard>

                    <GlassCard className="p-8 space-y-4 rounded-2xl hover:bg-white/80 transition-all border-none shadow-xl shadow-slate-200/50">
                        <div className="h-12 w-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 mb-4">
                            <RefreshCcw className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">Unsatisfied Product Feedback</h3>
                        <p className="text-slate-600 leading-relaxed">
                            People purchase a product without actually knowing what their skin concern is.
                        </p>
                    </GlassCard>

                    <GlassCard className="p-8 space-y-4 rounded-2xl hover:bg-white/80 transition-all border-none shadow-xl shadow-slate-200/50">
                        <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-500 mb-4">
                            <MessageSquare className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">Support Overload</h3>
                        <p className="text-slate-600 leading-relaxed">
                            Teams waste hours answering repetitive "which product is for me?" questions.
                        </p>
                    </GlassCard>
                </div>
            </div>
        </section>
    );
}
