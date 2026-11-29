import React, { useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { confirmDelete } from '@/Utils/confirmDelete';
import {
    ArrowLeft,
    Save,
    Layout,
    ImageIcon as LucidImage,
    Images,
    FileText,
    History,
    Target,
    Settings2,
    Sparkles,
    MousePointerClick,
    Plus,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Eye,
    EyeOff,
    Loader2,
    X
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Edit({ pageSetting, heroSlides = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        hero_title: pageSetting.hero_title || '',
        hero_description: pageSetting.hero_description || '',
        header_bg_color: pageSetting.header_bg_color || '',
        header_text_color: pageSetting.header_text_color || '',
        content_sejarah: pageSetting.content_sejarah || '',
        content_visi_misi: pageSetting.content_visi_misi || '',
        feature_subtitle: pageSetting.feature_subtitle || '',
        feature_title: pageSetting.feature_title || '',
        feature_description: pageSetting.feature_description || '',
        feature_button_text: pageSetting.feature_button_text || '',
        feature_button_url: pageSetting.feature_button_url || '',
        hero_image: null,
        header_bg_image: null,
        feature_image: null,
        remove_hero_image: false,
        remove_header_bg_image: false,
        remove_feature_image: false,
        _method: 'PUT',
    });

    const [imagePreview, setImagePreview] = useState(pageSetting.hero_image_url);
    const [headerImagePreview, setHeaderImagePreview] = useState(pageSetting.header_bg_image_url);
    const [featureImagePreview, setFeatureImagePreview] = useState(pageSetting.feature_image_url);
    const [isUploadingSlides, setIsUploadingSlides] = useState(false);
    const [slideActionId, setSlideActionId] = useState(null);
    const [slideError, setSlideError] = useState(null);

    const handleSlideUpload = (e) => {
        const files = Array.from(e.target.files || []);
        e.target.value = '';
        if (files.length === 0) return;

        setIsUploadingSlides(true);
        setSlideError(null);
        router.post(
            route('admin.hero-slides.store'),
            { images: files },
            {
                forceFormData: true,
                preserveScroll: true,
                onError: (errs) => {
                    const firstErr = Object.values(errs || {})[0];
                    setSlideError(firstErr || 'Gagal mengunggah gambar slide.');
                },
                onFinish: () => setIsUploadingSlides(false),
            }
        );
    };

    const handleMoveSlide = (index, direction) => {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= heroSlides.length) return;

        const reorderedIds = heroSlides.map((s) => s.id);
        [reorderedIds[index], reorderedIds[targetIndex]] = [reorderedIds[targetIndex], reorderedIds[index]];

        setSlideActionId(heroSlides[index].id);
        setSlideError(null);
        router.post(
            route('admin.hero-slides.reorder'),
            { ids: reorderedIds },
            {
                preserveScroll: true,
                onFinish: () => setSlideActionId(null),
            }
        );
    };

    const handleToggleSlide = (slide) => {
        setSlideActionId(slide.id);
        setSlideError(null);
        router.patch(
            route('admin.hero-slides.toggle', slide.id),
            { is_active: !slide.is_active },
            {
                preserveScroll: true,
                onFinish: () => setSlideActionId(null),
            }
        );
    };

    const handleDeleteSlide = (slide) => {
        confirmDelete('Gambar slide hero ini akan dihapus permanen.', () => {
            setSlideActionId(slide.id);
            setSlideError(null);
            router.delete(route('admin.hero-slides.destroy', slide.id), {
                preserveScroll: true,
                onFinish: () => setSlideActionId(null),
            });
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setData(prev => ({
            ...prev,
            hero_image: file,
            remove_hero_image: false
        }));
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setImagePreview(pageSetting.hero_image_url);
        }
    };

    const handleRemoveHeroImage = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setData(prev => ({
            ...prev,
            hero_image: null,
            remove_hero_image: true
        }));
        setImagePreview(null);
    };

    const handleHeaderImageChange = (e) => {
        const file = e.target.files[0];
        setData(prev => ({
            ...prev,
            header_bg_image: file,
            remove_header_bg_image: false
        }));
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setHeaderImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setHeaderImagePreview(pageSetting.header_bg_image_url);
        }
    };
    
    const handleRemoveHeaderImage = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setData(prev => ({
            ...prev,
            header_bg_image: null,
            remove_header_bg_image: true
        }));
        setHeaderImagePreview(null);
    };
    const handleFeatureImageChange = (e) => {
        const file = e.target.files[0];
        setData(prev => ({
            ...prev,
            feature_image: file,
            remove_feature_image: false
        }));
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFeatureImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            setFeatureImagePreview(pageSetting.feature_image_url);
        }
    };

    const handleRemoveFeatureImage = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setData(prev => ({
            ...prev,
            feature_image: null,
            remove_feature_image: true
        }));
        setFeatureImagePreview(null);
    };
    const submit = (e) => {
        e.preventDefault();
        post(route('admin.page-settings.update', pageSetting.id), {
            forceFormData: true,
        });
    };

    const isProfilePage = pageSetting.page_name === 'profile';
    const isHomePage = pageSetting.page_name === 'home';

    return (
        <AdminLayout>
            <Head title={`Edit Halaman - ${pageSetting.page_name?.toUpperCase() || ''}`} />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <Link
                            href={route('admin.page-settings.index')}
                            className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-emerald-500 rounded-lg transition-colors"
                        >
                            <ArrowLeft size={16} />
                        </Link>
                        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white leading-tight uppercase tracking-tight">Setelan Halaman {pageSetting.page_name}</h1>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">Kustomisasi konten spesifik untuk halaman terpilih.</p>
                </div>
            </div>

            <form onSubmit={submit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-10">
                    {/* Hero Settings */}
                    <div className="bg-white dark:bg-slate-900 p-10 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-lg">
                                <Layout size={20} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Hero Section</h3>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Header halaman utama</p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Judul Utama (Hero Title)</label>
                                <input
                                    type="text"
                                    value={data.hero_title}
                                    onChange={e => setData('hero_title', e.target.value)}
                                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-lg focus:outline-none transition-all font-bold placeholder:text-slate-300"
                                    placeholder="Nama atau Judul Halaman..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Deskripsi Hero</label>
                                <textarea
                                    value={data.hero_description}
                                    onChange={e => setData('hero_description', e.target.value)}
                                    rows="3"
                                    className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-lg focus:outline-none transition-all font-medium leading-relaxed"
                                    placeholder="Jelaskan tentang halaman ini dalam 1-2 kalimat..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Hero Background Slides (Home Only) */}
                    {isHomePage && (
                        <div className="bg-white dark:bg-slate-900 p-10 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-lg">
                                        <Images size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Background Slide Hero</h3>
                                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
                                            Unggah beberapa gambar untuk slideshow latar Beranda
                                        </p>
                                    </div>
                                </div>

                                <label className={`relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                                    isUploadingSlides
                                        ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-wait'
                                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20'
                                }`}>
                                    <input
                                        type="file"
                                        multiple
                                        disabled={isUploadingSlides}
                                        onChange={handleSlideUpload}
                                        accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                                        className="hidden"
                                    />
                                    {isUploadingSlides ? (
                                        <>
                                            <Loader2 size={15} className="animate-spin" />
                                            <span>Mengunggah...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Plus size={15} />
                                            <span>Tambah Gambar</span>
                                        </>
                                    )}
                                </label>
                            </div>

                            {slideError && (
                                <div className="mb-6 px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-red-600 dark:text-red-400 text-xs font-semibold">
                                    {slideError}
                                </div>
                            )}

                            {heroSlides.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                    {heroSlides.map((slide, index) => {
                                        const isBusy = slideActionId === slide.id;
                                        return (
                                            <div
                                                key={slide.id}
                                                className={`group rounded-lg overflow-hidden border transition-all bg-slate-50 dark:bg-slate-800/60 ${
                                                    slide.is_active
                                                        ? 'border-slate-200 dark:border-slate-700'
                                                        : 'border-dashed border-slate-300 dark:border-slate-700 opacity-65'
                                                }`}
                                            >
                                                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                                                    <img
                                                        src={slide.image_url}
                                                        alt={`Slide ${index + 1}`}
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                                                        <span className="px-2 py-0.5 rounded bg-slate-950/75 text-white text-[10px] font-black tracking-wider">
                                                            #{index + 1}
                                                        </span>
                                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                                            slide.is_active
                                                                ? 'bg-emerald-600/90 text-white'
                                                                : 'bg-slate-700/90 text-slate-200'
                                                        }`}>
                                                            {slide.is_active ? 'Aktif' : 'Nonaktif'}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="p-2.5 flex items-center justify-between gap-1">
                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            disabled={index === 0 || isBusy}
                                                            onClick={() => handleMoveSlide(index, -1)}
                                                            title="Geser ke kiri"
                                                            className="p-1.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-600 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                                                        >
                                                            <ChevronLeft size={14} />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            disabled={index === heroSlides.length - 1 || isBusy}
                                                            onClick={() => handleMoveSlide(index, 1)}
                                                            title="Geser ke kanan"
                                                            className="p-1.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-600 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                                                        >
                                                            <ChevronRight size={14} />
                                                        </button>
                                                    </div>

                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            disabled={isBusy}
                                                            onClick={() => handleToggleSlide(slide)}
                                                            title={slide.is_active ? 'Nonaktifkan slide' : 'Aktifkan slide'}
                                                            className={`p-1.5 rounded border transition-colors ${
                                                                slide.is_active
                                                                    ? 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100'
                                                                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-emerald-600'
                                                            }`}
                                                        >
                                                            {slide.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            disabled={isBusy}
                                                            onClick={() => handleDeleteSlide(slide)}
                                                            title="Hapus slide"
                                                            className="p-1.5 rounded bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="py-10 px-6 text-center rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
                                    <Images size={32} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                                    <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                                        Belum ada gambar slide hero.
                                    </p>
                                    <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                                        Saat kosong, Hero tetap memakai <strong>Hero Banner</strong> tunggal di sebelah kanan. Unggah 2 gambar atau lebih di sini untuk mengaktifkan slideshow otomatis.
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Header Card Customization */}
                    <div className="bg-white dark:bg-slate-900 p-10 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
                                <Settings2 size={20} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Header Card (Page Title Card)</h3>
                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Kustomisasi kartu judul halaman</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Warna Background (Hex/Gradient)</label>
                                <div className="flex gap-3">
                                    <input
                                        type="color"
                                        value={data.header_bg_color?.startsWith('linear') ? '#4f46e5' : data.header_bg_color || '#4f46e5'}
                                        onChange={e => setData('header_bg_color', e.target.value)}
                                        className="h-14 w-14 p-1 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-lg focus:outline-none transition-all cursor-pointer"
                                    />
                                    <input
                                        type="text"
                                        value={data.header_bg_color}
                                        onChange={e => setData('header_bg_color', e.target.value)}
                                        className="flex-grow px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-lg focus:outline-none transition-all font-mono text-sm"
                                        placeholder="e.g., #4f46e5 or linear-gradient(...)"
                                    />
                                </div>
                                <p className="mt-2 text-[10px] text-slate-400 font-medium italic">Kosongkan untuk menggunakan default branded gradient.</p>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Warna Teks (Hex)</label>
                                <div className="flex gap-3">
                                    <input
                                        type="color"
                                        value={data.header_text_color || '#ffffff'}
                                        onChange={e => setData('header_text_color', e.target.value)}
                                        className="h-14 w-14 p-1 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-lg focus:outline-none transition-all cursor-pointer"
                                    />
                                    <input
                                        type="text"
                                        value={data.header_text_color}
                                        onChange={e => setData('header_text_color', e.target.value)}
                                        className="flex-grow px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-lg focus:outline-none transition-all font-mono text-sm"
                                        placeholder="#ffffff"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Section Settings (Home Only) */}
                    {isHomePage && (
                        <div className="bg-white dark:bg-slate-900 p-10 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg">
                                    <Sparkles size={20} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Feature Section (New Intro)</h3>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Bagian perkenalan organisasi di beranda</p>
                                </div>
                            </div>

                            <div className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Kategori / Eyebrow (Subtitle)</label>
                                        <input
                                            type="text"
                                            value={data.feature_subtitle}
                                            onChange={e => setData('feature_subtitle', e.target.value)}
                                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amber-500 rounded-lg focus:outline-none transition-all font-bold"
                                            placeholder="Contoh: ENERGIZING YOU atau PROFIL KAMI"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Judul Seksi</label>
                                        <input
                                            type="text"
                                            value={data.feature_title}
                                            onChange={e => setData('feature_title', e.target.value)}
                                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amber-500 rounded-lg focus:outline-none transition-all font-black"
                                            placeholder="Judul besar menarik..."
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight">Deskripsi Panjang</label>
                                    <textarea
                                        value={data.feature_description}
                                        onChange={e => setData('feature_description', e.target.value)}
                                        rows="4"
                                        className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amber-500 rounded-lg focus:outline-none transition-all font-medium leading-relaxed"
                                        placeholder="Jelaskan lebih detail tentang nilai atau visi organisasi..."
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight flex items-center gap-2">
                                            <FileText size={16} className="text-slate-400" />
                                            Teks Tombol
                                        </label>
                                        <input
                                            type="text"
                                            value={data.feature_button_text}
                                            onChange={e => setData('feature_button_text', e.target.value)}
                                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amber-500 rounded-lg focus:outline-none transition-all font-bold"
                                            placeholder="Contoh: Selengkapnya..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3 tracking-tight flex items-center gap-2">
                                            <MousePointerClick size={16} className="text-slate-400" />
                                            URL / Route Tujuan
                                        </label>
                                        <input
                                            type="text"
                                            value={data.feature_button_url}
                                            onChange={e => setData('feature_button_url', e.target.value)}
                                            className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amber-500 rounded-lg focus:outline-none transition-all font-mono text-sm"
                                            placeholder="Contoh: /profile atau https://..."
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Profile Specific Content */}
                    {isProfilePage && (
                        <div className="bg-white dark:bg-slate-900 p-10 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                                    <FileText size={20} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Konten Profil</h3>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Sejarah, Visi, & Misi</p>
                                </div>
                            </div>

                            <div className="space-y-10">
                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                        <History size={16} className="text-slate-400" />
                                        Sejarah Singkat
                                    </label>
                                    <textarea
                                        value={data.content_sejarah}
                                        onChange={e => setData('content_sejarah', e.target.value)}
                                        rows="8"
                                        className="w-full px-8 py-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-blue-500 rounded-lg focus:outline-none transition-all font-medium leading-relaxed"
                                        placeholder="Tuliskan sejarah organisasi di sini..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                                        <Target size={16} className="text-slate-400" />
                                        Visi & Misi
                                    </label>
                                    <textarea
                                        value={data.content_visi_misi}
                                        onChange={e => setData('content_visi_misi', e.target.value)}
                                        rows="8"
                                        className="w-full px-8 py-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-blue-500 rounded-lg focus:outline-none transition-all font-medium leading-relaxed"
                                        placeholder="Tuliskan visi dan misi organisasi..."
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="lg:col-span-4 space-y-10">
                    {/* Hero Image Card */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                        <h5 className="text-sm font-extrabold text-slate-900 dark:text-white mb-6 uppercase tracking-[0.2em] flex items-center gap-2">
                            <LucidImage size={16} className="text-emerald-500" />
                            Hero Banner
                        </h5>

                        <div className={`relative group aspect-video border-2 border-dashed rounded-lg overflow-hidden flex items-center justify-center transition-all ${imagePreview ? 'border-emerald-500' : 'border-slate-100 dark:border-slate-800 hover:border-emerald-400'
                            }`}>
                            <input
                                type="file"
                                onChange={handleImageChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                accept="image/*"
                            />

                            {imagePreview ? (
                                <div className="w-full h-full relative">
                                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" />
                                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300">
                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center">
                                                <LucidImage size={32} className="text-white mb-2" />
                                                <p className="text-white font-black text-[10px] uppercase tracking-[0.3em]">Ganti</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handleRemoveHeroImage}
                                                className="flex flex-col items-center text-red-200 hover:text-red-400 transition-colors"
                                            >
                                                <X size={32} className="mb-2" />
                                                <p className="text-white font-bold text-[10px] uppercase tracking-widest leading-none">Hapus</p>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                            ) : (
                                <div className="text-center p-6">
                                    <LucidImage size={32} className="text-slate-200 mx-auto mb-2" />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Banner</p>
                                </div>
                            )}
                        </div>
                        <p className="mt-6 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center leading-relaxed italic">Rekomendasi: 1920x600px <br /> dengan overlay gelap.</p>
                    </div>

                    {/* Header Card Image Card */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                        <h5 className="text-sm font-extrabold text-slate-900 dark:text-white mb-6 uppercase tracking-[0.2em] flex items-center gap-2">
                            <LucidImage size={16} className="text-indigo-500" />
                            Header Card BG Image
                        </h5>

                        <div className={`relative group aspect-video border-2 border-dashed rounded-lg overflow-hidden flex items-center justify-center transition-all ${headerImagePreview ? 'border-indigo-500' : 'border-slate-100 dark:border-slate-800 hover:border-indigo-400'
                            }`}>
                            <input
                                type="file"
                                onChange={handleHeaderImageChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                accept="image/*"
                            />

                            {headerImagePreview ? (
                                <div className="w-full h-full relative">
                                    <img src={headerImagePreview} className="w-full h-full object-cover" alt="Preview Header" />
                                    <div className="absolute inset-0 bg-indigo-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300">
                                        <div className="flex gap-4">
                                            <div className="flex flex-col items-center">
                                                <LucidImage size={32} className="text-white mb-2" />
                                                <p className="text-white font-black text-[10px] uppercase tracking-[0.3em]">Ganti</p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={handleRemoveHeaderImage}
                                                className="flex flex-col items-center text-indigo-200 hover:text-red-400 transition-colors"
                                            >
                                                <X size={32} className="mb-2" />
                                                <p className="text-white font-bold text-[10px] uppercase tracking-widest leading-none">Hapus</p>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                            ) : (
                                <div className="text-center p-6">
                                    <LucidImage size={32} className="text-slate-200 mx-auto mb-2" />
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Header BG Image</p>
                                </div>
                            )}
                        </div>
                        <p className="mt-6 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center leading-relaxed italic">Opsional: Gambar akan menimpa warna background jika disertakan.</p>
                    </div>

                    {/* Feature Image Card (Home Only) */}
                    {isHomePage && (
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-lg border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none">
                            <h5 className="text-sm font-extrabold text-slate-900 dark:text-white mb-6 uppercase tracking-[0.2em] flex items-center gap-2">
                                <LucidImage size={16} className="text-amber-500" />
                                Feature Logos / Graphic
                            </h5>

                            <div className={`relative group aspect-square border-2 border-dashed rounded-lg overflow-hidden flex items-center justify-center transition-all ${featureImagePreview ? 'border-amber-500' : 'border-slate-100 dark:border-slate-800 hover:border-amber-400'
                                }`}>
                                <input
                                    type="file"
                                    onChange={handleFeatureImageChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    accept="image/*"
                                />

                                {featureImagePreview ? (
                                    <div className="w-full h-full relative">
                                        <img src={featureImagePreview} className="w-full h-full object-contain p-4" alt="Preview Feature" />
                                        <div className="absolute inset-0 bg-amber-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300">
                                            <div className="flex gap-4">
                                                <div className="flex flex-col items-center">
                                                    <LucidImage size={32} className="text-white mb-2" />
                                                    <p className="text-white font-black text-[10px] uppercase tracking-[0.3em]">Ganti</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={handleRemoveFeatureImage}
                                                    className="flex flex-col items-center text-amber-200 hover:text-red-400 transition-colors"
                                                >
                                                    <X size={32} className="mb-2" />
                                                    <p className="text-white font-bold text-[10px] uppercase tracking-widest leading-none">Hapus</p>
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                ) : (
                                    <div className="text-center p-6">
                                        <LucidImage size={32} className="text-slate-200 mx-auto mb-2" />
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Image/Logos</p>
                                    </div>
                                )}
                            </div>
                            <p className="mt-6 text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center leading-relaxed italic">Gunakan gambar transparan (PNG) <br /> untuk hasil terbaik (Logo IPNU IPPNU).</p>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-emerald-600 to-blue-600 text-white rounded-lg font-black shadow-xl shadow-emerald-900/40 hover:shadow-2xl hover:-translate-y-1 transition-all disabled:opacity-50 tracking-[0.2em] uppercase text-sm"
                    >
                        <Save size={20} />
                        Simpan Perubahan
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
