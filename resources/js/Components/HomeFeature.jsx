import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '@inertiajs/react';

export default function HomeFeature({ id, subtitle, title, description, imageUrl, buttonText, buttonUrl, transparentBg = false }) {
    if (!title && !description && !imageUrl) {
        return null;
    }

    const isInternalLink = typeof buttonUrl === 'string' && buttonUrl.startsWith('/');

    const buttonClassName =
        'inline-flex items-center gap-3 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-600/20 hover:shadow-xl hover:-translate-y-1 group';

    const buttonContent = (
        <>
            {buttonText}
            <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
        </>
    );

    return (
        <section id={id} className={`${transparentBg ? 'bg-transparent' : 'bg-white'} py-14 md:py-16 overflow-hidden`}>
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2 relative"
                    >
                        <div className="relative z-10 flex items-center justify-center p-2 sm:p-4">
                            <img
                                src={imageUrl || 'https://images.unsplash.com/photo-1523240715639-9988d1ee9b1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'}
                                alt={title || 'Feature'}
                                className="w-full max-w-md lg:max-w-lg max-h-[380px] object-contain mix-blend-multiply"
                            />
                        </div>
                        {/* Subtle decorative glow */}
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-100 rounded-full filter blur-3xl opacity-60 pointer-events-none"></div>
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-50 rounded-full filter blur-3xl opacity-70 pointer-events-none"></div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:w-1/2"
                    >
                        {subtitle && (
                            <div className="inline-block px-4 py-1.5 bg-emerald-50 text-emerald-700 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] rounded-full mb-6">
                                {subtitle}
                            </div>
                        )}

                        {title && (
                            <h2 className="text-2xl md:text-4xl font-black text-slate-900 font-serif mb-6 leading-tight tracking-tight uppercase">
                                {title}
                            </h2>
                        )}

                        {description && (
                            <p className="text-sm md:text-lg text-slate-600 leading-relaxed mb-8 font-medium">
                                {description}
                            </p>
                        )}

                        {buttonText && (
                            isInternalLink ? (
                                <Link href={buttonUrl} className={buttonClassName}>
                                    {buttonContent}
                                </Link>
                            ) : (
                                <a
                                    href={buttonUrl || '#'}
                                    target={buttonUrl && /^https?:\/\//i.test(buttonUrl) ? '_blank' : undefined}
                                    rel={buttonUrl && /^https?:\/\//i.test(buttonUrl) ? 'noopener noreferrer' : undefined}
                                    className={buttonClassName}
                                >
                                    {buttonContent}
                                </a>
                            )
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
