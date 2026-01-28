import { GlassCard } from "@/components/ui/glass-card";
import { Camera, Brain, Sparkles } from "lucide-react";
import { FaceMeshIllustration } from "@/components/illustrations/FaceMesh";

const steps = [
    {
        icon: Camera,
        title: "1. Capture",
        description: "User takes a selfie or uploads a photo using our smart camera interface.",
        bg: "bg-blue-100",
        text: "text-blue-600"
    },
    {
        icon: Brain,
        title: "2. Analyze",
        description: "AI instantly analyzes skin health, concerns, and type with clinical precision.",
        bg: "bg-purple-100",
        text: "text-purple-600"
    },
    {
        icon: Sparkles,
        title: "3. Recommend",
        description: "Personalized products and routines are suggested based on the analysis.",
        bg: "bg-pink-100",
        text: "text-pink-600"
    }
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 relative overflow-hidden bg-white">
            {/* Decorative background blob */}
            <div className="absolute right-0 top-1/4 w-1/2 h-1/2 bg-purple-50 rounded-full blur-3xl opacity-50 -z-10" />

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    {/* Left Column: Text Content */}
                    <div className="order-2 lg:order-1">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
                            From Selfie to <br />
                            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Solution</span>
                        </h2>
                        <p className="text-base sm:text-lg text-slate-600 mb-12 leading-relaxed">
                            A seamless three-step process that bridges the gap between customer uncertainty and confident purchasing.
                        </p>
                        <div className="space-y-8">
                            {steps.map((step, index) => (
                                <div key={index} className="flex gap-6 group">
                                    <div className={`relative flex-shrink-0 h-16 w-16 rounded-2xl ${step.bg} flex items-center justify-center`}>
                                        <step.icon className={`h-8 w-8 ${step.text}`} />
                                        {index !== steps.length - 1 && (
                                            <div className="absolute top-16 left-1/2 w-0.5 h-12 bg-slate-100 -ml-[1px]" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
                                            {step.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Illustration */}
                    <div className="order-1 lg:order-2 relative w-full flex justify-center">
                        <div className="relative w-full max-w-md aspect-square">
                            <GlassCard className="w-full h-full bg-slate-50/50 flex items-center justify-center p-0 overflow-visible border-slate-200" hoverEffect={false}>
                                <FaceMeshIllustration />
                            </GlassCard>

                            {/* Decorative floating rings around the card */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-purple-100 rounded-full animate-[spin_20s_linear_infinite] -z-10" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
