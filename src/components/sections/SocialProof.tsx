import { BadgeCheck, LayoutDashboard, Database, BarChartHorizontal } from "lucide-react";

export function SocialProof() {
    return (
        <section className="py-12 bg-white border-b border-slate-100">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-xl font-bold text-slate-900">
                            Pilot-ready for modern beauty teams.
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            Trusted by innovative brands and clinics.
                        </p>
                    </div>

                    <div className="flex flex-wrapjustify-center gap-4 sm:gap-8 opacity-70">
                        <div className="flex items-center gap-2">
                            <BadgeCheck className="h-5 w-5 text-slate-400" />
                            <span className="font-semibold text-slate-600">Deployed End-to-End</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <LayoutDashboard className="h-5 w-5 text-slate-400" />
                            <span className="font-semibold text-slate-600">Admin Portal Included</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Database className="h-5 w-5 text-slate-400" />
                            <span className="font-semibold text-slate-600">Catalog Mapping</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <BarChartHorizontal className="h-5 w-5 text-slate-400" />
                            <span className="font-semibold text-slate-600">Analytics & Exports</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
