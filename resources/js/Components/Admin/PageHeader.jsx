import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function PageHeader({ title, accent, subtitle, action, children }) {
    const ActionIcon = action?.icon;

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 mb-8">
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-1.5 tracking-tight">
                    {title}
                    {accent && (
                        <>
                            {' '}
                            <span className="text-emerald-600 dark:text-emerald-400">{accent}</span>
                        </>
                    )}
                </h1>
                {subtitle && (
                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 font-medium">
                        {subtitle}
                    </p>
                )}
            </motion.div>

            {(action || children) && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 shrink-0"
                >
                    {children}
                    {action && (
                        <Link
                            href={action.href}
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:-translate-y-0.5 transition-all text-sm"
                        >
                            {ActionIcon && <ActionIcon size={18} />}
                            <span>{action.label}</span>
                        </Link>
                    )}
                </motion.div>
            )}
        </div>
    );
}
