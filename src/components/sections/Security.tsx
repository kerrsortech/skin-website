import { Shield, Lock, FileCheck, EyeOff } from "lucide-react";

const securityFeatures = [
    {
        icon: EyeOff,
        title: "User Consent & Privacy",
        description: "Built-in consent flows ensure transparency. Images are processed in memory and can be immediately discarded."
    },
    {
        icon: Lock,
        title: "Secure Access Control",
        description: "Enterprise-grade role-based access control (RBAC) protecting your admin portal and customer data."
    },
    {
        icon: Shield,
        title: "Configurable Retention",
        description: "You decide how long data is stored. Set automatic deletion policies to meet internal compliance rules."
    },
    {
        icon: FileCheck,
        title: "Compliance Ready",
        description: "Export tools and data handling practices designed to support GDPR and CCPA compliance workflows."
    }
];

export function Security() {
    return (
        <section className="py-12 lg:py-20 bg-slate-50 border-t border-slate-200">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12 items-center">
                    <div className="lg:w-1/3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-6">
                            <Shield className="h-3 w-3" />
                            <span>ENTERPRISE SECURITY</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">
                            Privacy-first <br />image handling.
                        </h2>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            We process sensitive biometric data with the highest standards of security.
                            Your customers' privacy is our top priority.
                        </p>
                        <div className="p-4 bg-amber-50 rounded-lg border border-amber-100 text-amber-800 text-sm">
                            <strong>Disclaimer:</strong> This technology provides skincare recommendations, not medical diagnoses.
                        </div>
                    </div>

                    <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {securityFeatures.map((feature, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                <feature.icon className="h-8 w-8 text-primary mb-4" />
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
