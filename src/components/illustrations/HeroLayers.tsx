import { motion } from "framer-motion";
import { Star, ShoppingBag, Sparkles } from "lucide-react";

export function HeroLayersIllustration() {
    return (
        <div className="relative w-full max-w-xs mx-auto">
            {/* Phone Frame */}
            <div className="relative bg-slate-900 rounded-[2.5rem] p-2 shadow-2xl shadow-slate-900/50">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-slate-900 rounded-b-xl z-20" />

                {/* Screen */}
                <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-[2rem] overflow-hidden">
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-slate-700/50">
                        <p className="text-[10px] text-primary font-bold text-center tracking-widest">AI SKIN ANALYSIS</p>
                    </div>

                    {/* Face Scan */}
                    <div className="relative h-32 flex items-center justify-center bg-slate-800/50">
                        <div className="relative w-20 h-24">
                            <div className="absolute inset-0 border-2 border-dashed border-slate-600 rounded-[50%]" />
                            <motion.div
                                className="absolute left-0 right-0 h-0.5 bg-primary"
                                animate={{ top: ["20%", "80%", "20%"] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-primary" />
                            <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-primary" />
                            <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-primary" />
                            <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-primary" />
                        </div>
                    </div>

                    {/* Skin Type Pills */}
                    <motion.div
                        className="px-4 py-3 flex gap-2 justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 text-[9px] font-bold rounded-full">Oily</span>
                        <span className="px-2 py-1 bg-pink-500/20 text-pink-400 text-[9px] font-bold rounded-full">Sensitive</span>
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-[9px] font-bold rounded-full">Combination</span>
                    </motion.div>

                    {/* Detected Concerns */}
                    <motion.div
                        className="px-4 pb-3"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <p className="text-[9px] text-slate-500 uppercase tracking-wide mb-2">Detected Concerns</p>
                        <div className="flex gap-3 text-[10px]">
                            <div className="flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
                                <span className="text-slate-300">Acne</span>
                                <span className="text-slate-500">12%</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                                <span className="text-slate-300">Pores</span>
                                <span className="text-slate-500">8%</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Product Recommendation */}
                    <motion.div
                        className="mx-4 mb-3 p-3 bg-slate-700/50 rounded-xl"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.1 }}
                    >
                        <p className="text-[9px] text-slate-500 uppercase tracking-wide mb-2">Recommended For You</p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary/30 to-purple-500/30 rounded-lg flex items-center justify-center">
                                <ShoppingBag className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-semibold text-white">Hydrating Gel Serum</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <div className="flex items-center gap-0.5">
                                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                                        <span className="text-[10px] text-slate-400">4.8</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-primary">$29.99</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Skin Score */}
                    <motion.div
                        className="mx-4 mb-4 p-3 bg-primary/20 rounded-xl flex items-center justify-between"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.4 }}
                    >
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary" />
                            <span className="text-xs font-semibold text-white">Skin Health Score</span>
                        </div>
                        <div className="text-lg font-bold text-primary">87<span className="text-xs text-primary/60">/100</span></div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
