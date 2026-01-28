import { motion } from "framer-motion";
import { Users, TrendingUp, MousePointer, Eye } from "lucide-react";

const skinTypeData = [
    { type: "Oily", percentage: 35, color: "#eab308" },
    { type: "Dry", percentage: 25, color: "#3b82f6" },
    { type: "Combination", percentage: 22, color: "#8b5cf6" },
    { type: "Normal", percentage: 18, color: "#22c55e" },
];

const concernsData = [
    { name: "Acne", width: 85, color: "from-red-500 to-red-400" },
    { name: "Wrinkles", width: 65, color: "from-orange-500 to-orange-400" },
    { name: "Dark Spots", width: 50, color: "from-amber-500 to-amber-400" },
    { name: "Dryness", width: 40, color: "from-blue-500 to-blue-400" },
];

export function AnalyticsCloudIllustration() {
    return (
        <div className="relative w-full max-w-md mx-auto">
            {/* Dashboard Card */}
            <div className="bg-slate-900 rounded-3xl p-5 shadow-2xl shadow-slate-900/50">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">Analytics Dashboard</p>
                        <p className="text-[10px] text-slate-500">Real-time insights</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-green-400">
                        <TrendingUp className="w-3 h-3" />
                        +24%
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                    <motion.div
                        className="p-3 bg-slate-800/50 rounded-xl"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <Users className="w-3 h-3 text-blue-400" />
                            <span className="text-[10px] text-slate-500">Total Users</span>
                        </div>
                        <p className="text-lg font-bold text-white">12,547</p>
                    </motion.div>

                    <motion.div
                        className="p-3 bg-slate-800/50 rounded-xl"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <Eye className="w-3 h-3 text-purple-400" />
                            <span className="text-[10px] text-slate-500">Impressions</span>
                        </div>
                        <p className="text-lg font-bold text-white">45.2k</p>
                    </motion.div>
                </div>

                {/* Skin Type Distribution - Pie Chart Visual */}
                <motion.div
                    className="p-3 bg-slate-800/50 rounded-xl mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-3">Skin Type Distribution</p>
                    <div className="flex items-center gap-4">
                        {/* Simple Pie Visual */}
                        <div className="relative w-16 h-16">
                            <svg viewBox="0 0 32 32" className="w-full h-full -rotate-90">
                                {skinTypeData.map((item, index) => {
                                    const offset = skinTypeData.slice(0, index).reduce((sum, d) => sum + d.percentage, 0);
                                    return (
                                        <motion.circle
                                            key={item.type}
                                            cx="16" cy="16" r="12"
                                            fill="none"
                                            stroke={item.color}
                                            strokeWidth="6"
                                            strokeDasharray={`${item.percentage} ${100 - item.percentage}`}
                                            strokeDashoffset={-offset}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.5 + index * 0.1 }}
                                        />
                                    );
                                })}
                            </svg>
                        </div>
                        <div className="flex-1 grid grid-cols-2 gap-1">
                            {skinTypeData.map((item) => (
                                <div key={item.type} className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-[10px] text-slate-400">{item.type}</span>
                                    <span className="text-[10px] font-bold text-white">{item.percentage}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Concerns Bar Chart */}
                <motion.div
                    className="p-3 bg-slate-800/50 rounded-xl mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-3">Top Concerns</p>
                    <div className="space-y-2">
                        {concernsData.map((item, index) => (
                            <div key={item.name} className="flex items-center gap-2">
                                <span className="text-[10px] text-slate-400 w-16">{item.name}</span>
                                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.width}%` }}
                                        transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Ad Performance */}
                <motion.div
                    className="flex items-center justify-between p-3 bg-primary/10 rounded-xl"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                >
                    <div className="flex items-center gap-2">
                        <MousePointer className="w-4 h-4 text-primary" />
                        <span className="text-xs text-slate-300">Ad Performance</span>
                    </div>
                    <span className="text-xs font-bold text-primary">2.4% CTR</span>
                </motion.div>
            </div>
        </div>
    );
}
