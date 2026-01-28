import { Button } from "@/components/ui/button";
import { Paintbrush, Globe, Layout, Database } from "lucide-react";

const features = [
    { icon: Paintbrush, text: "Brand styling: logo, colors, typography, tone" },
    { icon: Globe, text: "Hosted on your domain or embedded into your website" },
    { icon: Layout, text: "Custom onboarding + report styling" },
    { icon: Database, text: "Recommendations tied to your product catalog" }
];

const timeline = [
    {
        week: "Week 1",
        title: "Branding & Mapping",
        desc: "We configure the AI to your brand guidelines and map your product catalog to skin attributes."
    },
    {
        week: "Week 2",
        title: "Deploy & QA",
        desc: "Integration with your storefront (Shopify, Custom). Full quality assurance testing."
    },
    {
        week: "Go Live",
        title: "Launch & Optimize",
        desc: "Start capturing insights and sales lift. Training for your team on the admin portal."
    }
];

export function Integration() {
    return (
        <section className="py-12 lg:py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left Column: Features */}
                    <div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                            White-label means <br />
                            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">your brand wins the trust.</span>
                        </h2>
                        <ul className="space-y-6 mt-10">
                            {features.map((item, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                                        <item.icon className="h-5 w-5" />
                                    </div>
                                    <span className="text-lg text-slate-700 font-medium py-1.5">{item.text}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-12">
                            <Button size="lg" className="rounded-full px-8">
                                Discuss Integration
                            </Button>
                        </div>
                    </div>

                    {/* Right Column: Timeline */}
                    <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                        <h3 className="text-2xl font-bold text-slate-900 mb-8">Implementation Timeline</h3>
                        <div className="space-y-0 relative">
                            {/* Connector Line */}
                            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-200" />

                            {timeline.map((item, index) => (
                                <div key={index} className="relative pl-12 pb-10 last:pb-0">
                                    {/* Dot */}
                                    <div className={`absolute left-0 w-8 h-8 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${index === 2 ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
                                        <div className={`w-2 h-2 rounded-full ${index === 2 ? 'bg-white' : 'bg-slate-400'}`} />
                                    </div>

                                    <div>
                                        <span className={`text-xs font-bold uppercase tracking-wider ${index === 2 ? 'text-primary' : 'text-slate-500'}`}>
                                            {item.week}
                                        </span>
                                        <h4 className="text-lg font-bold text-slate-900 mt-1">{item.title}</h4>
                                        <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
