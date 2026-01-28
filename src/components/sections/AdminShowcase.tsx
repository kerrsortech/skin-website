import { BarChart3, Users, PieChart, ArrowUpRight } from "lucide-react";
import { AnalyticsCloudIllustration } from "@/components/illustrations/AnalyticsCloud";

export function AdminShowcase() {
    return (
        <section id="admin" className="py-24 bg-slate-900 overflow-hidden relative">
            {/* Dark theme background effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-30" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Left Column: Illustration */}
                    <div className="order-2 lg:order-1 relative w-full flex justify-center">
                        <div className="relative w-full max-w-md aspect-square">
                            <AnalyticsCloudIllustration />
                        </div>
                    </div>

                    {/* Right Column: Text Content */}
                    <div className="order-1 lg:order-2">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
                            Powerful Insights for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">Smart Decisions</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-400 mb-10 leading-relaxed">
                            Monitor user trends, skin concerns, and product performance in real-time.
                            Our abstract data engine processes millions of points to give you clarity.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FeatureItem icon={Users} title="User Retention" desc="Track engagement cohorts" />
                            <FeatureItem icon={BarChart3} title="Skin Trends" desc="Analyze common concerns" />
                            <FeatureItem icon={PieChart} title="Conversion" desc="Sales funnel attribution" />
                            <FeatureItem icon={ArrowUpRight} title="Forecasting" desc="AI-driven predictions" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeatureItem({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
    return (
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
            <div className="p-2 rounded-lg bg-primary/20 text-primary-300">
                <Icon className="h-5 w-5" />
            </div>
            <div>
                <h3 className="text-white font-bold text-sm">{title}</h3>
                <p className="text-slate-500 text-xs">{desc}</p>
            </div>
        </div>
    )
}
