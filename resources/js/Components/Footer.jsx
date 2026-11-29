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
    const activeSocialLinks = socialLinks.filter((social) => Boolean(social.link));

    const contactItems = [
        {
            icon: 'map-marker-alt',
            text: siteSetting?.address,
            href: null,
            multiline: true,
        },
        {
            icon: 'envelope',
            text: siteSetting?.email,
            href: siteSetting?.email ? `mailto:${String(siteSetting.email).trim()}` : null,
            multiline: false,
        },
        {
            icon: 'phone',
            text: siteSetting?.phone,
            href: siteSetting?.phone
                ? `tel:${String(siteSetting.phone).replace(/[^\d+]/g, '')}`
                : null,
            multiline: false,
        },
    ];

    return (
        <footer className="bg-gradient-to-b from-emerald-950 via-emerald-950 to-slate-950 text-emerald-100/70 pt-12 pb-7 md:pt-14 md:pb-8 border-t border-emerald-500/25">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-2 lg:grid-cols-[1.35fr_0.65fr_0.85fr_1.15fr] gap-x-6 lg:gap-x-8 gap-y-10">
                    {/* Brand & Social Column */}
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-3.5 group">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-black/20 group-hover:scale-105 transition-transform duration-300 overflow-hidden shrink-0">
                                {siteSetting?.site_logo ? (
                                    <img
                                        src={siteSetting.site_logo_url}
                                        alt={siteSetting?.site_name || 'Logo'}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <i className="fas fa-users text-emerald-600 text-xl" />
                                )}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-lg sm:text-xl font-black text-white font-serif tracking-tight leading-tight uppercase">
                                    {siteSetting?.site_name || 'PKPT IPNU IPPNU'}
                                </span>
                                <span className="text-[10px] text-emerald-300 font-bold uppercase tracking-[0.2em] mt-1">
                                    Portal Resmi
                                </span>
                            </div>
                        </Link>

                        <p className="mt-4 text-sm leading-relaxed text-emerald-100/75 max-w-sm">
                            {siteSetting?.footer_description || 'Wadah pengembangan kader pelajar terpadu yang berkomitmen membentuk generasi muda yang berkualitas dan berakhlak mulia.'}
                        </p>

                        {activeSocialLinks.length > 0 && (
                            <div className="flex items-center gap-2.5 mt-5">
                                {activeSocialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="w-9 h-9 rounded-lg bg-emerald-900/40 border border-emerald-700/40 flex items-center justify-center text-emerald-100 hover:bg-emerald-600 hover:border-emerald-400 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                                    >
                                        <i className={`fab fa-${social.icon}`} />
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Quick Links */}
                    <div className="col-span-1">
                        <h4 className="text-white font-bold mb-4 relative inline-block text-xs sm:text-sm uppercase tracking-wider">
                            Tautan Cepat
                            <span className="absolute -bottom-1.5 left-0 w-7 h-0.5 bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full" />
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {QUICK_LINKS.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        href={link.path}
                                        className="group inline-flex items-center gap-2 text-emerald-100/80 hover:text-white transition-colors"
                                    >
                                        <i className="fas fa-chevron-right text-[10px] text-emerald-400 group-hover:translate-x-1 transition-transform" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Profile & Account Links */}
                    <div className="col-span-1">
                        <h4 className="text-white font-bold mb-4 relative inline-block text-xs sm:text-sm uppercase tracking-wider">
                            Informasi
                            <span className="absolute -bottom-1.5 left-0 w-7 h-0.5 bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full" />
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                            {PROFILE_LINKS.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        href={link.path}
                                        className="group inline-flex items-center gap-2 text-emerald-100/80 hover:text-white transition-colors"
                                    >
                                        <i className="fas fa-chevron-right text-[10px] text-emerald-400 group-hover:translate-x-1 transition-transform" />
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
                                        className="inline-flex items-center gap-2 font-bold text-emerald-300 hover:text-emerald-200 transition-colors"
                                    >
                                        <i className="fas fa-sign-in-alt text-xs" />
                                        Login Pengurus
                                    </Link>
                                )}
                            </li>
                        </ul>
                    </div>

                    {/* Contact - Spans 2 columns on mobile/tablet */}
                    <div className="col-span-2 lg:col-span-1 border-t lg:border-t-0 border-emerald-800/40 pt-8 lg:pt-0">
                        <h4 className="text-white font-bold mb-4 relative inline-block text-xs sm:text-sm uppercase tracking-wider">
                            Kontak Kami
                            <span className="absolute -bottom-1.5 left-0 w-7 h-0.5 bg-gradient-to-r from-emerald-400 to-amber-400 rounded-full" />
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                            {contactItems.map(
                                (contact, idx) =>
                                    contact.text && (
                                        <div
                                            key={idx}
                                            className={`flex ${contact.multiline ? 'items-start' : 'items-center'} gap-3 group`}
                                        >
                                            <div
                                                className={`w-8 h-8 rounded-lg bg-emerald-900/55 border border-emerald-700/30 flex items-center justify-center text-emerald-300 group-hover:bg-emerald-600 group-hover:border-emerald-500 group-hover:text-white transition-colors shrink-0 ${
                                                    contact.multiline ? 'mt-0.5' : ''
                                                }`}
                                            >
                                                <i className={`fas fa-${contact.icon} text-xs`} />
                                            </div>
                                            {contact.href ? (
                                                <a
                                                    href={contact.href}
                                                    className="min-w-0 text-sm leading-relaxed text-emerald-100/80 hover:text-white transition-colors break-words"
                                                >
                                                    {contact.text}
                                                </a>
                                            ) : (
                                                <span className="min-w-0 text-sm leading-relaxed text-emerald-100/80 break-words">
                                                    {contact.text}
                                                </span>
                                            )}
                                        </div>
                                    )
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-emerald-800/40 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-emerald-200/65 text-center sm:text-left">
                    <p>{buildCopyrightText(siteSetting)}</p>
                    <p className="flex items-center gap-2">
                        Dibangun dengan <i className="fas fa-heart text-emerald-400" /> untuk kemajuan generasi muda
                    </p>
                </div>
            </div>
        </footer>
    );
}
