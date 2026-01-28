import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const skinTypes = [
    { type: "Oily", percentage: 60, color: "bg-yellow-500" },
    { type: "Dry", percentage: 20, color: "bg-blue-500" },
    { type: "Normal", percentage: 20, color: "bg-green-500" },
];

const concerns = [
    { name: "Enlarged Pores", level: "High", color: "text-red-400", bg: "bg-red-500/20" },
    { name: "Acne Prone", level: "Medium", color: "text-orange-400", bg: "bg-orange-500/20" },
    { name: "Dehydration", level: "Low", color: "text-yellow-400", bg: "bg-yellow-500/20" },
];

export function FaceMeshIllustration() {
    return (
        <div className="relative w-full max-w-sm mx-auto">
            {/* Analysis Results Card */}
            <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl shadow-slate-900/50">
                {/* Header */}
                <div className="text-center mb-6">
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Analysis Complete</p>
                    <p className="text-lg font-bold text-white">Your Skin Profile</p>
                </div>

                {/* Skin Type */}
                <div className="mb-6">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-3">Skin Type Breakdown</p>
                    <div className="space-y-2">
                        {skinTypes.map((item, index) => (
                            <motion.div
                                key={item.type}
                                className="flex items-center gap-3"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + index * 0.15 }}
                            >
                                <span className="text-xs text-slate-400 w-14">{item.type}</span>
                                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full ${item.color} rounded-full`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.percentage}%` }}
                                        transition={{ delay: 0.5 + index * 0.15, duration: 0.8, ease: "easeOut" }}
                                    />
                                </div>
                                <span className="text-xs font-bold text-white w-10 text-right">{item.percentage}%</span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Concerns */}
                <div className="mb-6">
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-3">Top Concerns</p>
                    <div className="space-y-2">
                        {concerns.map((item, index) => (
                            <motion.div
                                key={item.name}
                                className="flex items-center justify-between p-2 bg-slate-800/50 rounded-lg"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 + index * 0.1 }}
                            >
                                <span className="text-xs text-slate-300">{item.name}</span>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${item.bg} ${item.color}`}>
                                    {item.level}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Chatbot CTA */}
                <motion.div
                    className="p-3 bg-primary/20 rounded-xl flex items-center gap-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                >
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-white">Chat with AI Dermatologist</p>
                        <p className="text-[10px] text-slate-400">Get personalized advice</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
