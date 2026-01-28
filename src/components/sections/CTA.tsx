import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="py-32 relative overflow-hidden">
            <div className="absolute inset-0 bg-slate-900 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-600/20 opacity-50" />
                <div className="absolute -top-[50%] -left-[20%] w-[100%] h-[100%] bg-primary/20 rounded-full blur-[150px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 max-w-3xl mx-auto leading-tight">
                    Ready to Modernize Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-white">Beauty Business?</span>
                </h2>
                <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                    Join hundreds of brands using Claria to deliver personalized skincare experiences.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="rounded-full px-12 py-8 text-xl bg-white text-primary hover:bg-slate-100">
                        Get Started Now
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full px-12 py-8 text-xl border-white/20 text-white hover:bg-white/10 hover:text-white">
                        Contact Sales
                    </Button>
                </div>
            </div>
        </section>
    );
}
