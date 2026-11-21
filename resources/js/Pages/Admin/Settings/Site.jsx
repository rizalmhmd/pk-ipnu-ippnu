import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import PageHeader from '@/Components/Admin/PageHeader';
import {
    Save,
    Globe,
    Settings,
    Mail,
    Phone,
    Instagram,
    MessageCircle,
    ImageIcon,
    Image as LucidImage,
    Layout,
    X,
} from 'lucide-react';

const CARD_CLASS =
    'bg-white/85 dark:bg-[#0a1320]/85 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-slate-200/70 dark:border-slate-800/70 shadow-xl shadow-slate-200/40 dark:shadow-none';

const INPUT_CLASS =
    'w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/80 focus:border-emerald-500 rounded-xl focus:outline-none transition-all font-semibold text-slate-900 dark:text-white placeholder:text-slate-400';

export default function Site({ setting }) {
    const { data, setData, post, processing, errors } = useForm({
        site_name: setting.site_name || '',
        meta_description: setting.meta_description || '',
        footer_description: setting.footer_description || '',
        address: setting.address || '',
        email: setting.email || '',
        phone: setting.phone || '',
        instagram: setting.instagram || '',
        facebook: setting.facebook || '',
        twitter: setting.twitter || '',
        youtube: setting.youtube || '',
        copyright_text: setting.copyright_text || '',
        home_news_title: setting.home_news_title || '',
        home_agenda_title: setting.home_agenda_title || '',
        default_hero_title: setting.default_hero_title || '',
        default_hero_subtitle: setting.default_hero_subtitle || '',
        site_logo: null,
        favicon: null,
        default_hero_image: null,
        remove_site_logo: false,
        remove_favicon: false,
        remove_default_hero_image: false,
        _method: 'PUT',
    });

    const [previews, setPreviews] = useState({
        site_logo: setting.site_logo_url,
        favicon: setting.favicon_url,
        default_hero_image: setting.default_hero_image_url,
    });

    const handleFileChange = (e, field) => {
        const file = e.target.files[0];
        setData((prev) => ({
            ...prev,
            [field]: file,
            [`remove_${field}`]: false,
        }));
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviews((prev) => ({ ...prev, [field]: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveFile = (e, field) => {
        e.preventDefault();
        e.stopPropagation();
        setData((prev) => ({
            ...prev,
            [field]: null,
            [`remove_${field}`]: true,
        }));
        setPreviews((prev) => ({ ...prev, [field]: null }));
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.site-settings.update'));
    };

    const SectionHeader = ({ icon: Icon, title, subtitle }) => (
        <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800/70">
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-500/20">
                <Icon size={19} />
            </div>
            <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    {title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                    {subtitle}
                </p>
            </div>
        </div>
    );

    return (
        <AdminLayout>
            <Head title="Pengaturan Situs" />

            <PageHeader
                title="Konfigurasi"
                accent="Situs"
                subtitle="Kelola identitas, kontak, dan pengaturan global platform."
            />

            <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-8">
                    {/* General Settings */}
                    <div className={CARD_CLASS}>
                        <SectionHeader
                            icon={Globe}
                            title="Identitas Utama"
                            subtitle="Informasi publik yang muncul di seluruh bagian situs."
                        />

                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Nama Situs
                                </label>
                                <input
                                    type="text"
                                    value={data.site_name}
                                    onChange={(e) => setData('site_name', e.target.value)}
                                    className={INPUT_CLASS}
                                    placeholder="Contoh: PKPT IPNU IPPNU UNSIQ"
                                    required
                                />
                                {errors.site_name && (
                                    <p className="mt-2 text-xs font-bold text-red-500">
                                        {errors.site_name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Meta Deskripsi (SEO)
                                </label>
                                <textarea
                                    value={data.meta_description}
                                    onChange={(e) => setData('meta_description', e.target.value)}
                                    rows="3"
                                    className={`${INPUT_CLASS} font-medium leading-relaxed`}
                                    placeholder="Deskripsi singkat untuk mesin pencari..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Teks Copyright
                                </label>
                                <input
                                    type="text"
                                    value={data.copyright_text}
                                    onChange={(e) => setData('copyright_text', e.target.value)}
                                    className={INPUT_CLASS}
                                    placeholder="© 2026 PKPT IPNU IPPNU UNSIQ"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Section Titles */}
                    <div className={CARD_CLASS}>
                        <SectionHeader
                            icon={Settings}
                            title="Pengaturan Beranda"
                            subtitle="Judul seksi yang ditampilkan di halaman depan."
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Judul Seksi Berita
                                </label>
                                <input
                                    type="text"
                                    value={data.home_news_title}
                                    onChange={(e) => setData('home_news_title', e.target.value)}
                                    className={INPUT_CLASS}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Judul Seksi Agenda
                                </label>
                                <input
                                    type="text"
                                    value={data.home_agenda_title}
                                    onChange={(e) => setData('home_agenda_title', e.target.value)}
                                    className={INPUT_CLASS}
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    {/* Hero Section Default */}
                    <div className={CARD_CLASS}>
                        <SectionHeader
                            icon={Layout}
                            title="Default Hero Header"
                            subtitle="Digunakan untuk halaman yang tidak memiliki pengaturan hero khusus."
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Hero Title
                                </label>
                                <input
                                    type="text"
                                    value={data.default_hero_title}
                                    onChange={(e) => setData('default_hero_title', e.target.value)}
                                    className={INPUT_CLASS}
                                />
                            </div>

                            <div className="md:row-span-2">
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Hero Image
                                </label>
                                <div
                                    className={`relative group aspect-video border-2 border-dashed rounded-xl overflow-hidden flex items-center justify-center transition-all ${
                                        previews.default_hero_image
                                            ? 'border-emerald-500'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                                    }`}
                                >
                                    <input
                                        type="file"
                                        onChange={(e) => handleFileChange(e, 'default_hero_image')}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        accept="image/*"
                                    />
                                    {previews.default_hero_image ? (
                                        <div className="w-full h-full relative">
                                            <img
                                                src={previews.default_hero_image}
                                                className="w-full h-full object-cover"
                                                alt="Preview Hero"
                                            />
                                            <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 z-20 pointer-events-none">
                                                <div className="flex gap-5 pointer-events-auto">
                                                    <div className="flex flex-col items-center">
                                                        <LucidImage size={26} className="text-white mb-1.5" />
                                                        <p className="text-white font-bold text-[10px] uppercase tracking-wider">
                                                            Ganti
                                                        </p>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => handleRemoveFile(e, 'default_hero_image')}
                                                        className="flex flex-col items-center text-red-200 hover:text-red-400 transition-colors"
                                                    >
                                                        <X size={26} className="mb-1.5" />
                                                        <p className="text-white font-bold text-[10px] uppercase tracking-wider">
                                                            Hapus
                                                        </p>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center p-4">
                                            <LucidImage size={28} className="text-slate-400 mx-auto mb-2" />
                                            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                                Pilih Gambar
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">
                                    Hero Subtitle
                                </label>
                                <textarea
                                    value={data.default_hero_subtitle}
                                    onChange={(e) => setData('default_hero_subtitle', e.target.value)}
                                    rows="3"
                                    className={`${INPUT_CLASS} font-medium leading-relaxed`}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-8">
                    {/* Visual Assets */}
                    <div className={CARD_CLASS}>
                        <SectionHeader icon={LucidImage} title="Aset Visual" subtitle="Logo & Favicon" />

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                                    Logo Situs
                                </label>
                                <div
                                    className={`relative group p-6 border-2 border-dashed rounded-xl flex items-center justify-center transition-all ${
                                        previews.site_logo
                                            ? 'border-emerald-500/70 bg-emerald-50/30 dark:bg-emerald-950/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                                    }`}
                                >
                                    <input
                                        type="file"
                                        onChange={(e) => handleFileChange(e, 'site_logo')}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        accept="image/*"
                                    />
                                    {previews.site_logo ? (
                                        <div className="relative group/logo z-20">
                                            <img src={previews.site_logo} className="max-h-20 object-contain" alt="Logo" />
                                            <button
                                                type="button"
                                                onClick={(e) => handleRemoveFile(e, 'site_logo')}
                                                aria-label="Hapus logo"
                                                className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white hover:bg-red-600 rounded-full shadow-md opacity-0 group-hover/logo:opacity-100 transition-opacity"
                                            >
                                                <X size={12} />
                                            </button>
                                        </div>
                                    ) : (
                                        <ImageIcon size={24} className="text-slate-400" />
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                                    Favicon (32x32)
                                </label>
                                <div
                                    className={`relative group p-6 border-2 border-dashed rounded-xl flex items-center justify-center transition-all ${
                                        previews.favicon
                                            ? 'border-emerald-500/70 bg-emerald-50/30 dark:bg-emerald-950/20'
                                            : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                                    }`}
                                >
                                    <input
                                        type="file"
                                        onChange={(e) => handleFileChange(e, 'favicon')}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                        accept="image/*"
                                    />
                                    {previews.favicon ? (
                                        <div className="relative group/favicon z-20">
                                            <img src={previews.favicon} className="w-10 h-10 object-contain shadow-sm" alt="Favicon" />
                                            <button
                                                type="button"
                                                onClick={(e) => handleRemoveFile(e, 'favicon')}
                                                aria-label="Hapus favicon"
                                                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full shadow-md hover:bg-red-600 opacity-0 group-hover/favicon:opacity-100 transition-opacity"
                                            >
                                                <X size={10} />
                                            </button>
                                        </div>
                                    ) : (
                                        <ImageIcon size={20} className="text-slate-400" />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact & Social */}
                    <div className={CARD_CLASS}>
                        <SectionHeader
                            icon={Mail}
                            title="Kontak & Sosial"
                            subtitle="Update cara audiens menemukan Anda."
                        />

                        <div className="space-y-4">
                            <div className="relative">
                                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={`${INPUT_CLASS} pl-11 text-sm`}
                                    placeholder="Email Organisasi"
                                />
                            </div>
                            <div className="relative">
                                <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className={`${INPUT_CLASS} pl-11 text-sm`}
                                    placeholder="Nomor Telepon/WA"
                                />
                            </div>
                            <div className="relative">
                                <Instagram size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={data.instagram}
                                    onChange={(e) => setData('instagram', e.target.value)}
                                    className={`${INPUT_CLASS} pl-11 text-sm`}
                                    placeholder="Instagram Username"
                                />
                            </div>
                            <div className="relative">
                                <MessageCircle size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={data.youtube}
                                    onChange={(e) => setData('youtube', e.target.value)}
                                    className={`${INPUT_CLASS} pl-11 text-sm`}
                                    placeholder="URL Channel YouTube / Sosial"
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 tracking-wider uppercase text-xs sm:text-sm"
                    >
                        <Save size={18} />
                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
