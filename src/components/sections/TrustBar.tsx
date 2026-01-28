import { motion } from "framer-motion";
import { CheckCircle2, BarChart3, Globe, Lock, Users, Zap } from "lucide-react";

const trustItems = [
    { icon: Zap, label: "White-label ready" },
    { icon: CheckCircle2, label: "Plug-and-play" },
    { icon: BarChart3, label: "Analytics suite" },
    { icon: Globe, label: "Global Catalog" },
    { icon: Users, label: "Role-based access" },
    { icon: Lock, label: "GDPR Compliant" },
];

export function TrustBar() {
    return (
        <section className="bg-white border-y border-slate-100 py-8 relative z-20">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 md:justify-between items-center opacity-80">
                    {trustItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center gap-2 text-slate-600 font-medium text-sm sm:text-base"
                        >
                            <item.icon className="h-5 w-5 text-primary/70" />
                            <span>{item.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
