import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { HeroLayersIllustration } from "@/components/illustrations/HeroLayers";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20">
            {/* Dynamic Background Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                        x: [0, 100, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-purple-500/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -60, 0],
                        x: [0, -100, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[120px]"
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    {/* Text Content */}
                    <div className="w-full lg:w-1/2 space-y-6 lg:space-y-8 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/40 backdrop-blur-md border border-white/50 text-xs font-bold text-primary-900 tracking-wider uppercase shadow-sm"
                        >
                            <Sparkles className="h-3 w-3 text-primary" />
                            <span>WHITE‑LABEL AI BEAUTY TECH</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tighter text-slate-900"
                        >
                            White-label AI skin analysis <br className="hidden xl:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500 relative inline-block">
                                & product recommendations
                                <span className="absolute -inset-1 blur-2xl bg-primary/20 -z-10" />
                            </span>
                            <br />
                            for beauty brands.
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
                        >
                            Claria helps cosmetic brands and beauty e‑commerce stores deliver instant skin analysis,
                            personalized routines, and product recommendations—fully branded under your business.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                        >
                            <Button
                                size="lg"
                                className="h-12 sm:h-14 rounded-full px-6 sm:px-8 text-base sm:text-lg bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-900/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-slate-900/30 active:scale-95"
                            >
                                Book a Demo <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                            <Button
                                size="lg"
                                variant="ghost"
                                className="h-12 sm:h-14 rounded-full px-6 sm:px-8 text-base sm:text-lg hover:bg-white/50 text-slate-800 border-2 border-transparent hover:border-slate-200 transition-all duration-300 hover:scale-105"
                            >
                                Explore Platform
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-col gap-2 pt-4 text-sm text-slate-600 font-medium"
                        >
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-600">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </span>
                                Launch under your brand (logo, colors, domain)
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-600">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </span>
                                Recommend your exact catalog (by concern, skin type, region)
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-600">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </span>
                                Admin portal included (analytics, products, ads, roles)
                            </div>
                            <div className="text-xs text-slate-400 mt-2">
                                Privacy-first image handling. Not a medical diagnosis.
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual Content: Exploded Illustration */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
                        className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[500px]"
                    >
                        <div className="relative w-full max-w-lg aspect-square lg:aspect-[4/5] flex items-center justify-center">
                            <HeroLayersIllustration />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
