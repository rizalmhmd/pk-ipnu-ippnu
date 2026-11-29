import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ statistic, delay = 0 }) {
    const { title, subtitle, value, unit, description } = statistic;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: delay * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col h-full text-center items-center"
        >
            {/* Category, Value & Subtitle */}
            <div className="flex flex-col items-center space-y-2 mb-4">
                <h5 className="text-[10px] md:text-xs font-black text-emerald-600 uppercase tracking-[0.28em]">
                    {title}
                </h5>

                <div className="flex items-baseline justify-center gap-1.5 flex-wrap pt-1">
                    <span className="text-4xl md:text-5xl font-black text-slate-900 leading-none tracking-tighter">
                        {value}
                    </span>
                    {unit && (
                        <span className="text-sm md:text-base font-bold text-emerald-600">
                            {unit}
                        </span>
                    )}
                </div>

                {subtitle && (
                    <div className="text-sm sm:text-base md:text-lg font-bold text-slate-800 leading-snug">
                        {subtitle}
                    </div>
                )}
            </div>

            {/* Description Paragraph */}
            {description && (
                <div className="w-full pt-3 border-t border-emerald-900/10 max-w-xs mx-auto mt-auto">
                    <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium">
                        {description}
                    </p>
                </div>
            )}
        </motion.div>
    );
}
