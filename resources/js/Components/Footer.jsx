import React from 'react';
import { Link, usePage } from '@inertiajs/react';

const QUICK_LINKS = [
    { name: 'Beranda', path: '/' },
    { name: 'Berita', path: '/berita' },
    { name: 'Artikel', path: '/artikel' },
    { name: 'Galeri', path: '/galeri' },
    { name: 'Agenda', path: '/agenda' },
    { name: 'Kegiatan', path: '/kegiatan' },
];

const PROFILE_LINKS = [
    { name: 'Visi & Misi', path: '/profil/visi-misi' },
    { name: 'Sejarah', path: '/profil/sejarah' },
    { name: 'Struktur Organisasi', path: '/profil/struktur-organisasi' },
];

function normalizeSocialUrl(platform, value) {
    if (!value) return null;
    const trimmed = String(value).trim();
    if (!trimmed) return null;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;

    const handle = trimmed.replace(/^@/, '');
    switch (platform) {
        case 'instagram':
            return `https://www.instagram.com/${handle}`;
        case 'facebook':
            return `https://www.facebook.com/${handle}`;
        case 'twitter':
            return `https://x.com/${handle}`;
        case 'youtube':
            return trimmed.startsWith('@')
                ? `https://www.youtube.com/${trimmed}`
                : `https://www.youtube.com/results?search_query=${encodeURIComponent(trimmed)}`;
        default:
            return `https://${trimmed}`;
    }
}

function buildCopyrightText(siteSetting) {
    const currentYear = new Date().getFullYear();
    const siteName = siteSetting?.site_name || 'PKPT IPNU IPPNU';
    const rawCopyright = (siteSetting?.copyright_text || '').trim();

    if (!rawCopyright) {
        return `© ${currentYear} ${siteName}. Hak Cipta Dilindungi.`;
    }
    if (/©|\b20\d{2}\b/i.test(rawCopyright)) {
        return rawCopyright;
    }
    return `© ${currentYear} ${siteName}. ${rawCopyright}`;
}

export default function Footer() {
    const { siteSetting, auth } = usePage().props;

    const socialLinks = [
        { label: 'Facebook', icon: 'facebook-f', link: normalizeSocialUrl('facebook', siteSetting?.facebook) },
        { label: 'Instagram', icon: 'instagram', link: normalizeSocialUrl('instagram', siteSetting?.instagram) },
        { label: 'X / Twitter', icon: 'twitter', link: normalizeSocialUrl('twitter', siteSetting?.twitter) },
        { label: 'YouTube', icon: 'youtube', link: normalizeSocialUrl('youtube', siteSetting?.youtube) },
    ];

    const contactItems = [
        {
            icon: 'map-marker-alt',
            text: siteSetting?.address,
            href: null,
        },
        {
            icon: 'envelope',
            text: siteSetting?.email,
            href: siteSetting?.email ? `mailto:${String(siteSetting.email).trim()}` : null,
        },
        {
            icon: 'phone',
            text: siteSetting?.phone,
            href: siteSetting?.phone
                ? `tel:${String(siteSetting.phone).replace(/[^\d+]/g, '')}`
                : null,
        },
    ];

    return (
        <footer className="bg-slate-950 text-slate-400 pt-14 pb-8 border-t border-white/5">
            <div className="container mx-auto px-6 md:px-12">
                {/* Centered Brand & Social Section */}
                <div className="flex flex-col items-center text-center mb-12 space-y-5">
                    <Link href="/" className="flex flex-col items-center gap-4 group">
                        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-2xl group-hover:scale-105 transition-all duration-300 overflow-hidden">
                            {siteSetting?.site_logo ? (
                                <img src={siteSetting.site_logo_url} alt="Logo" className="w-full h-full object-cover" />
                            ) : (
                                <i className="fas fa-users text-emerald-600 text-2xl" />
                            )}
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-white font-serif tracking-tight leading-none uppercase">
                                {siteSetting?.site_name || 'PKPT IPNU IPPNU'}
                            </span>
                            <span className="text-xs text-emerald-400 font-bold uppercase tracking-[0.2em] mt-2">
                                Portal Resmi
                            </span>
                        </div>
                    </Link>

                    <p className="text-sm leading-relaxed max-w-2xl text-slate-300">
                        {siteSetting?.footer_description || 'Wadah pengembangan kader pelajar terpadu yang berkomitmen membentuk generasi muda yang berkualitas dan berakhlak mulia.'}
                    </p>

                    <div className="flex gap-3 pt-1">
                        {socialLinks.map(
                            (social) =>
                                social.link && (
                                    <a
                                        key={social.label}
                                        href={social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-emerald-600 hover:border-emerald-500 hover:-translate-y-0.5 transition-all duration-200"
                                    >
                                        <i className={`fab fa-${social.icon}`} />
                                    </a>
                                )
                        )}
                    </div>
                </div>

                {/* Info & Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10 max-w-5xl mx-auto border-t border-white/10 pt-10">
                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-5 relative inline-block text-sm uppercase tracking-wider">
                            Tautan Cepat
                            <span className="absolute -bottom-1.5 left-0 w-8 h-1 bg-emerald-600 rounded-full" />
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        href={link.path}
                                        className="group inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                                    >
                                        <i className="fas fa-chevron-right text-[10px] text-emerald-500 group-hover:translate-x-1 transition-transform" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Profile & Account Links */}
                    <div>
                        <h4 className="text-white font-bold mb-5 relative inline-block text-sm uppercase tracking-wider">
                            Informasi
                            <span className="absolute -bottom-1.5 left-0 w-8 h-1 bg-emerald-600 rounded-full" />
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {PROFILE_LINKS.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        href={link.path}
                                        className="group inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                                    >
                                        <i className="fas fa-chevron-right text-[10px] text-emerald-500 group-hover:translate-x-1 transition-transform" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            <li className="pt-1">
                                {auth?.user ? (
                                    <Link
                                        href="/admin/dashboard"
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-emerald-950/30"
                                    >
                                        <i className="fas fa-lock text-[11px]" />
                                        Dashboard
                                    </Link>
                                ) : (
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-2 font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                                    >
                                        <i className="fas fa-sign-in-alt text-xs" />
                                        Login Pengurus
                                    </Link>
                                )}
                            </li>
                        </ul>
                    </div>

                    {/* Contact - Spans 2 columns on mobile */}
                    <div className="col-span-2 md:col-span-1 border-t md:border-t-0 border-white/10 pt-8 md:pt-0">
                        <h4 className="text-white font-bold mb-5 relative inline-block text-sm uppercase tracking-wider">
                            Kontak Kami
                            <span className="absolute -bottom-1.5 left-0 w-8 h-1 bg-emerald-600 rounded-full" />
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-4">
                            {contactItems.map(
                                (contact, idx) =>
                                    contact.text && (
                                        <div key={idx} className="flex items-start gap-3.5 group">
                                            <div className="w-8 h-8 rounded-lg bg-emerald-900/40 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-colors shrink-0 mt-0.5">
                                                <i className={`fas fa-${contact.icon} text-xs`} />
                                            </div>
                                            {contact.href ? (
                                                <a
                                                    href={contact.href}
                                                    className="min-w-0 text-sm leading-relaxed text-slate-300 hover:text-white transition-colors break-words"
                                                >
                                                    {contact.text}
                                                </a>
                                            ) : (
                                                <span className="min-w-0 text-sm leading-relaxed text-slate-300 break-words">
                                                    {contact.text}
                                                </span>
                                            )}
                                        </div>
                                    )
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
                    <p>{buildCopyrightText(siteSetting)}</p>
                    <p className="flex items-center gap-2">
                        Dibangun dengan <i className="fas fa-heart text-emerald-500 animate-pulse" /> untuk kemajuan generasi muda
                    </p>
                </div>
            </div>
        </footer>
    );
}
