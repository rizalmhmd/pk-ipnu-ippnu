import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { motion, AnimatePresence } from 'framer-motion';

import { parseFullNik } from '@/Utils/nikParser';

function formatEventDate(dateString) {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

export default function RegistrationForm({ agenda, pageSetting, existingRegistration }) {
    const defaultSchema = [
        { id: 'field_name', label: 'Nama Lengkap', type: 'text', required: true },
        { id: 'field_phone', label: 'Nomor WhatsApp / HP', type: 'tel', required: true },
        { id: 'field_email', label: 'Alamat Email', type: 'email', required: true },
        { id: 'field_nik', label: 'NIK (KTP / Kartu Keluarga)', type: 'nik', required: false },
    ];

    const schema = (agenda.form_schema && Array.isArray(agenda.form_schema) && agenda.form_schema.length > 0)
        ? agenda.form_schema
        : defaultSchema;

    const numericFee = parseInt(String(agenda.registration_fee || '').replace(/[^0-9]/g, ''), 10) || 0;
    const isFree = !agenda.registration_fee
        || ['0', 'gratis', 'free', '-', 'rp 0', 'rp. 0'].includes(String(agenda.registration_fee).toLowerCase().trim())
        || numericFee <= 0;

    // Initialize form data with schema keys
    const initialData = {};
    schema.forEach((field) => {
        initialData[field.id] = '';
    });

    const { data, setData, post, processing, errors } = useForm({
        responses: initialData,
        payment_method: 'midtrans',
        payment_proof: null,
    });

    const [copiedAccount, setCopiedAccount] = useState(false);

    const handleChange = (fieldId, value) => {
        setData('responses', {
            ...data.responses,
            [fieldId]: value,
        });
    };

    const handleNikChange = (fieldId, rawValue) => {
        const numericOnly = String(rawValue || '').replace(/[^0-9]/g, '').slice(0, 16);
        const updated = {
            ...data.responses,
            [fieldId]: numericOnly,
        };

        if (numericOnly.length === 16) {
            const info = parseFullNik(numericOnly);
            if (info && info.isValid) {
                schema.forEach((f) => {
                    if (f.id === fieldId || updated[f.id]) return;
                    const fid = f.id.toLowerCase();
                    const flabel = (f.label || '').toLowerCase();

                    if (fid.includes('gender') || fid.includes('kelamin') || flabel.includes('jenis kelamin') || flabel.includes('gender')) {
                        if (f.type === 'select' && Array.isArray(f.options)) {
                            const matched = f.options.find((opt) =>
                                (info.isFemale && opt.toLowerCase().includes('perempuan')) ||
                                (!info.isFemale && (opt.toLowerCase().includes('laki') || opt.toLowerCase().includes('pria')))
                            );
                            if (matched) updated[f.id] = matched;
                        } else {
                            updated[f.id] = info.gender;
                        }
                    } else if (fid.includes('tanggal_lahir') || fid.includes('tgl_lahir') || fid.includes('birth_date') || flabel.includes('tanggal lahir')) {
                        updated[f.id] = info.birthDate;
                    } else if (fid.includes('tempat_lahir') || flabel.includes('tempat lahir')) {
                        updated[f.id] = info.kabupatenKota;
                    } else if (fid.includes('kecamatan') || flabel.includes('kecamatan')) {
                        updated[f.id] = info.kecamatan;
                    } else if (fid.includes('kabupaten') || fid.includes('kota') || flabel.includes('kabupaten') || flabel.includes('kota')) {
                        updated[f.id] = info.kabupatenKota;
                    } else if (fid.includes('provinsi') || flabel.includes('provinsi')) {
                        updated[f.id] = info.province;
                    } else if ((fid.includes('kodepos') || fid.includes('kode_pos') || flabel.includes('kode pos')) && info.kodepos) {
                        updated[f.id] = info.kodepos;
                    }
                });
            }
        }

        setData('responses', updated);
    };

    const handleCopyAccount = async () => {
        if (!agenda.payment_account || !navigator?.clipboard) return;
        try {
            await navigator.clipboard.writeText(agenda.payment_account);
            setCopiedAccount(true);
            setTimeout(() => setCopiedAccount(false), 2000);
        } catch {
            // Clipboard permission unavailable
        }
    };

    const getErrorLabel = (errorKey) => {
        if (errorKey === 'payment_method') return 'Metode Pembayaran';
        if (errorKey === 'payment_proof') return 'Bukti Pembayaran';
        if (errorKey.startsWith('responses.')) {
            const fieldId = errorKey.slice('responses.'.length);
            const matched = schema.find((f) => f.id === fieldId);
            if (matched?.label) return matched.label;
        }
        return null;
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('kegiatan.daftar.store', agenda.id), {
            forceFormData: data.payment_method === 'transfer',
        });
    };

    const isApprovedView = Boolean(existingRegistration && existingRegistration.status === 'approved');
    const imageSrc = agenda.image_url || (agenda.image?.startsWith('http') ? agenda.image : (agenda.image ? `/${agenda.image}` : null));
    const formattedDate = formatEventDate(agenda.event_date);
    const formattedTime = agenda.event_time ? `${agenda.event_time.substring(0, 5)} WIB` : null;

    const quotaPercent = agenda.max_participants > 0
        ? Math.min(100, Math.round(((agenda.total_registered || 0) / agenda.max_participants) * 100))
        : 0;
    const isQuotaLow = !agenda.is_quota_full && agenda.max_participants > 0 && quotaPercent >= 80;
    const isSpecialCategory = String(agenda.category || '').toLowerCase() === 'khusus';

    const paymentOptions = [
        {
            value: 'midtrans',
            title: 'Otomatis (Midtrans)',
            description: 'QRIS, Virtual Account & E-Wallet terverifikasi otomatis.',
            icon: 'fa-bolt',
        },
        {
            value: 'cash',
            title: 'Cash / Langsung',
            description: 'Bayar tunai langsung kepada panitia kegiatan.',
            icon: 'fa-money-bill-wave',
        },
        {
            value: 'transfer',
            title: 'Manual Transfer',
            description: 'Transfer ke rekening panitia & unggah bukti bayar.',
            icon: 'fa-university',
        },
    ];

    const selectedPaymentOption = paymentOptions.find((opt) => opt.value === data.payment_method);

    return (
        <PublicLayout>
            <Head title={`Daftar Kegiatan - ${agenda.title}`} />

            {/* Header */}
            <div className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800 pt-24 sm:pt-28 pb-12 sm:pb-14 relative overflow-hidden border-b border-emerald-950/30">
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-400/10 rounded-full blur-3xl -ml-24 -mb-24 pointer-events-none"></div>
                <div className="container mx-auto px-4 sm:px-6 relative z-10">
                    <div className={`${isApprovedView ? 'max-w-2xl text-center' : 'max-w-6xl text-left'} mx-auto`}>
                        <Link
                            href={route('kegiatan.index')}
                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-200 hover:text-white mb-3 transition-colors"
                        >
                            <i className="fas fa-arrow-left" aria-hidden="true"></i> Kembali ke Kegiatan
                        </Link>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-serif leading-tight">
                            Pendaftaran Kegiatan
                        </h1>
                        <p className="text-emerald-100/90 text-sm sm:text-base md:text-lg mt-1.5 max-w-3xl">
                            {agenda.title}
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 sm:px-6 pb-16 -mt-6 relative z-20">
                {isApprovedView ? (
                    <div className="max-w-2xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200/80 p-8 md:p-12 text-center"
                        >
                            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl shadow-inner">
                                <i className="fas fa-check-circle" aria-hidden="true"></i>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 font-serif mb-3">
                                Anda Sudah Terdaftar!
                            </h2>
                            <p className="text-slate-600 mb-6 max-w-md mx-auto">
                                Pendaftaran Anda untuk kegiatan <strong className="text-emerald-800">{agenda.title}</strong> telah terkonfirmasi dan berstatus{' '}
                                <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-full text-xs">
                                    Disetujui (Approved)
                                </span>.
                            </p>
                            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 mb-8 text-left space-y-2.5 max-w-md mx-auto text-sm">
                                <div className="flex justify-between gap-4">
                                    <span className="text-slate-500">ID Registrasi</span>
                                    <span className="font-bold text-slate-800">#{existingRegistration.id}</span>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <span className="text-slate-500">Metode</span>
                                    <span className="font-bold text-slate-800 uppercase">{existingRegistration.payment_method}</span>
                                </div>
                                <div className="flex justify-between gap-4">
                                    <span className="text-slate-500">Tanggal Kegiatan</span>
                                    <span className="font-bold text-slate-800 text-right">{formattedDate || agenda.event_date || '-'}</span>
                                </div>
                                {agenda.location && (
                                    <div className="flex justify-between gap-4">
                                        <span className="text-slate-500">Lokasi</span>
                                        <span className="font-bold text-slate-800 text-right">{agenda.location}</span>
                                    </div>
                                )}
                            </div>
                            <Link
                                href={route('kegiatan.index')}
                                className="inline-flex items-center gap-2 px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/15 transition-all"
                            >
                                <i className="fas fa-calendar-alt" aria-hidden="true"></i> Lihat Kegiatan Lainnya
                            </Link>
                        </motion.div>
                    </div>
                ) : (
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                        {/* Left Column: Ringkasan Kegiatan & Pamflet */}
                        <motion.aside
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200/80 overflow-hidden"
                        >
                            {imageSrc && (
                                <div className="bg-slate-900/5 border-b border-slate-100">
                                    <img
                                        src={imageSrc}
                                        alt={agenda.title ? `Pamflet ${agenda.title}` : 'Pamflet Agenda'}
                                        className="w-full max-h-[360px] object-contain mx-auto"
                                        onError={(e) => {
                                            e.currentTarget.parentElement.style.display = 'none';
                                        }}
                                    />
                                </div>
                            )}

                            <div className="p-6 md:p-7 space-y-5">
                                {/* Judul & Kategori */}
                                <div>
                                    {agenda.category && (
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border mb-2.5 ${
                                                isSpecialCategory
                                                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                                                    : 'bg-slate-100 text-slate-700 border-slate-200'
                                            }`}
                                        >
                                            {agenda.category}
                                        </span>
                                    )}
                                    <h2 className="text-xl font-extrabold text-slate-800 font-serif leading-snug">
                                        {agenda.title}
                                    </h2>
                                    {agenda.description && (
                                        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                                            {agenda.description}
                                        </p>
                                    )}
                                </div>

                                {/* Detail Waktu & Lokasi */}
                                {(formattedDate || formattedTime || agenda.location) && (
                                    <div className="space-y-3 pt-4 border-t border-slate-100 text-sm">
                                        {formattedDate && (
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                                                    <i className="fas fa-calendar-day text-xs" aria-hidden="true"></i>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-500">Tanggal</p>
                                                    <p className="font-bold text-slate-800">{formattedDate}</p>
                                                </div>
                                            </div>
                                        )}
                                        {formattedTime && (
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                                                    <i className="fas fa-clock text-xs" aria-hidden="true"></i>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-500">Waktu</p>
                                                    <p className="font-bold text-slate-800">{formattedTime}</p>
                                                </div>
                                            </div>
                                        )}
                                        {agenda.location && (
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                                                    <i className="fas fa-map-marker-alt text-xs" aria-hidden="true"></i>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-500">Lokasi</p>
                                                    <p className="font-bold text-slate-800">{agenda.location}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* HTM / Biaya Pendaftaran */}
                                <div
                                    className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
                                        isFree
                                            ? 'bg-emerald-50/70 border-emerald-200/80'
                                            : 'bg-amber-50/70 border-amber-200/80'
                                    }`}
                                >
                                    <div>
                                        <p className={`text-xs font-bold uppercase tracking-wider ${isFree ? 'text-emerald-800' : 'text-amber-900'}`}>
                                            Biaya Pendaftaran
                                        </p>
                                        <p className={`text-xs mt-0.5 ${isFree ? 'text-emerald-700' : 'text-amber-800'}`}>
                                            {isFree ? 'Terbuka tanpa dipungut biaya' : 'Pilih metode bayar di formulir'}
                                        </p>
                                    </div>
                                    <div
                                        className={`text-sm sm:text-base font-black px-3.5 py-1.5 rounded-lg shrink-0 ${
                                            isFree
                                                ? 'bg-emerald-600 text-white shadow-xs'
                                                : 'bg-white text-amber-900 border border-amber-200 shadow-xs'
                                        }`}
                                    >
                                        {isFree ? 'Gratis' : agenda.registration_fee}
                                    </div>
                                </div>

                                {/* Kuota Peserta */}
                                {agenda.max_participants > 0 && (
                                    <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/80">
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <div className="flex items-center gap-2">
                                                <i className="fas fa-users text-slate-600 text-xs" aria-hidden="true"></i>
                                                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Kuota Peserta</span>
                                            </div>
                                            <span
                                                className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                                                    agenda.is_quota_full
                                                        ? 'bg-red-100 text-red-700'
                                                        : isQuotaLow
                                                            ? 'bg-amber-100 text-amber-800'
                                                            : 'bg-emerald-100 text-emerald-800'
                                                }`}
                                            >
                                                {agenda.is_quota_full
                                                    ? 'Kuota Penuh'
                                                    : `Sisa ${agenda.remaining_quota} Kursi (${agenda.total_registered}/${agenda.max_participants})`}
                                            </span>
                                        </div>
                                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full transition-all duration-500 ${
                                                    agenda.is_quota_full
                                                        ? 'bg-red-500'
                                                        : isQuotaLow
                                                            ? 'bg-amber-500'
                                                            : 'bg-emerald-600'
                                                }`}
                                                style={{ width: `${quotaPercent}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.aside>

                        {/* Right Column: Formulir Pendaftaran */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 }}
                            className="lg:col-span-7 bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-200/80 p-6 sm:p-8 md:p-10"
                        >
                            {/* Pending Registration Banner */}
                            {existingRegistration && existingRegistration.status === 'pending' && (
                                <div className="p-5 mb-7 bg-amber-50 border-2 border-amber-200 rounded-xl">
                                    <div className="flex items-start gap-3">
                                        <div className="text-amber-600 mt-0.5 text-lg shrink-0">
                                            <i className="fas fa-clock" aria-hidden="true"></i>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-amber-900 text-sm mb-1">
                                                Pendaftaran Anda Sedang Menunggu
                                            </h3>
                                            <p className="text-xs text-amber-800 mb-3">
                                                {existingRegistration.payment_method === 'midtrans'
                                                    ? 'Anda memiliki tagihan pembayaran yang belum diselesaikan.'
                                                    : 'Pendaftaran Anda sedang dalam antrean verifikasi manual oleh panitia.'}
                                            </p>
                                            {existingRegistration.payment_method === 'midtrans' && (
                                                <Link
                                                    href={existingRegistration.payment_url || route('kegiatan.payment', existingRegistration.id)}
                                                    className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
                                                >
                                                    <i className="fas fa-wallet" aria-hidden="true"></i> Lanjutkan Pembayaran Sekarang
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Quota Full Notice */}
                            {agenda.is_quota_full && (!existingRegistration || existingRegistration.status === 'rejected') ? (
                                <div className="p-8 text-center bg-red-50/80 border-2 border-red-200 rounded-2xl">
                                    <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                                        <i className="fas fa-user-slash" aria-hidden="true"></i>
                                    </div>
                                    <h3 className="text-xl font-black text-red-800 mb-2">Pendaftaran Telah Ditutup</h3>
                                    <p className="text-sm text-red-700 mb-6 max-w-md mx-auto">
                                        Mohon maaf, kuota pendaftaran untuk kegiatan <strong>{agenda.title}</strong> telah terpenuhi (maksimal {agenda.max_participants} peserta).
                                    </p>
                                    <Link
                                        href={route('kegiatan.index')}
                                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors"
                                    >
                                        <i className="fas fa-arrow-left" aria-hidden="true"></i> Kembali ke Daftar Kegiatan
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <div className="pb-5 mb-6 border-b border-slate-100">
                                        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 font-serif">
                                            Formulir Data Peserta
                                        </h2>
                                        <p className="text-sm text-slate-600 mt-1">
                                            Lengkapi identitas di bawah ini dengan benar untuk keperluan konfirmasi dan e-ticket.
                                        </p>
                                    </div>

                                    <form onSubmit={submit} className="space-y-6">
                                        {errors.message && (
                                            <div role="alert" className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                                                <div className="flex items-start gap-3">
                                                    <i className="fas fa-exclamation-circle text-red-500 mt-0.5" aria-hidden="true"></i>
                                                    <p className="text-sm text-red-700 font-medium">{errors.message}</p>
                                                </div>
                                            </div>
                                        )}

                                        {Object.keys(errors).length > 0 && !errors.message && (
                                            <div role="alert" className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
                                                <div className="flex items-start gap-3">
                                                    <i className="fas fa-exclamation-triangle text-amber-600 mt-0.5" aria-hidden="true"></i>
                                                    <div>
                                                        <p className="text-sm text-amber-800 font-bold mb-1">
                                                            Terdapat data yang perlu diperbaiki:
                                                        </p>
                                                        <ul className="list-disc list-inside text-xs text-amber-900 space-y-1">
                                                            {Object.entries(errors).map(([key, err]) => {
                                                                const label = getErrorLabel(key);
                                                                return (
                                                                    <li key={key}>
                                                                        {label ? <strong>{label}: </strong> : null}
                                                                        {err}
                                                                    </li>
                                                                );
                                                            })}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Dynamic Fields */}
                                        {schema.map((field) => {
                                            const fieldId = field.id;
                                            const inputId = `field-${fieldId}`;
                                            const errorId = `error-${fieldId}`;
                                            const helpId = `help-${fieldId}`;
                                            const fieldLabelLower = (field.label || '').toLowerCase();
                                            const isNikField = field.type === 'nik' || fieldId.includes('nik') || fieldLabelLower.includes('nik');
                                            const isPhoneField = !isNikField && (
                                                field.type === 'tel'
                                                || fieldId.includes('phone')
                                                || fieldId.includes('whatsapp')
                                                || fieldLabelLower.includes('telepon')
                                                || fieldLabelLower.includes('whatsapp')
                                                || fieldLabelLower.includes('no. wa')
                                                || fieldLabelLower.includes('no wa')
                                                || fieldLabelLower.includes('hp')
                                            );

                                            const rawVal = data.responses[fieldId] || '';
                                            const nikInfo = isNikField ? parseFullNik(rawVal) : null;
                                            const fieldError = errors[`responses.${fieldId}`];
                                            const baseInputClasses = `w-full px-4 py-3 bg-slate-50/80 border-2 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all ${
                                                fieldError
                                                    ? 'border-red-500 bg-red-50/70'
                                                    : 'border-slate-200 hover:border-slate-300 focus:border-emerald-600 focus:bg-white'
                                            }`;

                                            return (
                                                <div key={fieldId} className="space-y-1.5">
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <label htmlFor={inputId} className="block text-sm font-bold text-slate-700">
                                                            {field.label}{' '}
                                                            {field.required ? (
                                                                <span className="text-red-500" aria-hidden="true">*</span>
                                                            ) : (
                                                                <span className="text-xs font-normal text-slate-500 ml-1">(Opsional)</span>
                                                            )}
                                                        </label>
                                                        {isPhoneField && (
                                                            <span className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md">
                                                                Kunci Verifikasi Utama
                                                            </span>
                                                        )}
                                                    </div>

                                                    {isPhoneField && (
                                                        <p id={helpId} className="text-xs text-slate-600">
                                                            Gunakan nomor WhatsApp aktif untuk konfirmasi pendaftaran &amp; grup koordinasi.
                                                        </p>
                                                    )}

                                                    {isNikField && (
                                                        <p id={helpId} className="text-xs text-slate-600">
                                                            16 digit angka pada KTP atau Kartu Keluarga (KK) untuk validasi data peserta.
                                                        </p>
                                                    )}

                                                    {field.type === 'textarea' ? (
                                                        <textarea
                                                            id={inputId}
                                                            value={rawVal}
                                                            onChange={(e) => handleChange(fieldId, e.target.value)}
                                                            required={field.required}
                                                            rows="4"
                                                            aria-invalid={Boolean(fieldError)}
                                                            aria-describedby={fieldError ? errorId : undefined}
                                                            className={baseInputClasses}
                                                        />
                                                    ) : field.type === 'select' ? (
                                                        <select
                                                            id={inputId}
                                                            value={rawVal}
                                                            onChange={(e) => handleChange(fieldId, e.target.value)}
                                                            required={field.required}
                                                            aria-invalid={Boolean(fieldError)}
                                                            aria-describedby={fieldError ? errorId : undefined}
                                                            className={baseInputClasses}
                                                        >
                                                            <option value="">-- Pilih --</option>
                                                            {(field.options || []).map((opt, idx) => (
                                                                <option key={idx} value={opt}>{opt}</option>
                                                            ))}
                                                        </select>
                                                    ) : isNikField ? (
                                                        <div className="space-y-3">
                                                            <div className="relative">
                                                                <input
                                                                    id={inputId}
                                                                    type="text"
                                                                    inputMode="numeric"
                                                                    maxLength={16}
                                                                    placeholder="Contoh: 3307112509040002 (16 digit)"
                                                                    value={rawVal}
                                                                    onChange={(e) => handleNikChange(fieldId, e.target.value)}
                                                                    required={field.required}
                                                                    aria-invalid={Boolean(fieldError)}
                                                                    aria-describedby={`${helpId}${fieldError ? ` ${errorId}` : ''}`}
                                                                    className={`${baseInputClasses} pr-14 font-mono tracking-wider`}
                                                                />
                                                                {rawVal.length > 0 && (
                                                                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                                                                        {rawVal.length}/16
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <AnimatePresence>
                                                                {nikInfo && nikInfo.isValid && (
                                                                    <motion.div
                                                                        initial={{ opacity: 0, height: 0, y: -5 }}
                                                                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                                                                        exit={{ opacity: 0, height: 0 }}
                                                                        className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-3 overflow-hidden text-slate-700"
                                                                    >
                                                                        <div className="flex items-center justify-between pb-2.5 border-b border-emerald-200/70">
                                                                            <span
                                                                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                                                                    nikInfo.isFemale
                                                                                        ? 'bg-pink-100 text-pink-800 border border-pink-200'
                                                                                        : 'bg-slate-100 text-slate-800 border border-slate-200'
                                                                                }`}
                                                                            >
                                                                                <i className={`fas ${nikInfo.isFemale ? 'fa-female' : 'fa-male'}`} aria-hidden="true"></i>
                                                                                {nikInfo.genderLabel}
                                                                            </span>

                                                                            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                                                                                <i className="fas fa-check-circle text-emerald-600" aria-hidden="true"></i> NIK Terdeteksi
                                                                            </span>
                                                                        </div>

                                                                        <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 space-y-2">
                                                                            <div className="flex items-center gap-2 font-bold text-slate-800 pb-1.5 border-b border-slate-100 text-sm">
                                                                                <i className="fas fa-map-marked-alt text-slate-600" aria-hidden="true"></i>
                                                                                <span>Wilayah Administrasi KTP</span>
                                                                            </div>

                                                                            <div className="space-y-1.5 text-xs text-slate-600">
                                                                                <div className="flex items-center justify-between gap-4">
                                                                                    <span className="text-slate-500">Kecamatan</span>
                                                                                    <strong className="font-bold text-slate-800 text-right">{nikInfo.kecamatan}</strong>
                                                                                </div>
                                                                                <div className="flex items-center justify-between gap-4">
                                                                                    <span className="text-slate-500">Kabupaten/Kota</span>
                                                                                    <strong className="font-bold text-slate-800 text-right">{nikInfo.kabupatenKota}</strong>
                                                                                </div>
                                                                                <div className="flex items-center justify-between gap-4">
                                                                                    <span className="text-slate-500">Provinsi</span>
                                                                                    <strong className="font-bold text-slate-800 text-right">{nikInfo.province}</strong>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <p className="text-xs text-slate-600">
                                                                            Data wilayah &amp; tanggal lahir diisi otomatis. Periksa kembali jika kota penerbitan KTP berbeda dengan tempat lahir.
                                                                        </p>
                                                                    </motion.div>
                                                                )}

                                                                {rawVal.length === 16 && nikInfo && !nikInfo.isValid && (
                                                                    <motion.div
                                                                        initial={{ opacity: 0, y: -5 }}
                                                                        animate={{ opacity: 1, y: 0 }}
                                                                        className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 flex items-center gap-2"
                                                                    >
                                                                        <i className="fas fa-exclamation-triangle text-amber-600" aria-hidden="true"></i>
                                                                        <span>{nikInfo.message}</span>
                                                                    </motion.div>
                                                                )}
                                                            </AnimatePresence>
                                                        </div>
                                                    ) : (
                                                        <input
                                                            id={inputId}
                                                            type={field.type === 'email' ? 'email' : isPhoneField ? 'tel' : 'text'}
                                                            placeholder={isPhoneField ? 'Contoh: 08123456789' : ''}
                                                            value={rawVal}
                                                            onChange={(e) => handleChange(fieldId, e.target.value)}
                                                            required={field.required}
                                                            aria-invalid={Boolean(fieldError)}
                                                            aria-describedby={`${isPhoneField ? `${helpId} ` : ''}${fieldError ? errorId : ''}`.trim() || undefined}
                                                            className={baseInputClasses}
                                                        />
                                                    )}

                                                    {fieldError && (
                                                        <p id={errorId} className="mt-1 text-xs text-red-600 font-medium">
                                                            {fieldError}
                                                        </p>
                                                    )}
                                                </div>
                                            );
                                        })}

                                        {/* Payment Section (Placed after participant data) */}
                                        {!isFree && (
                                            <div className="pt-6 border-t border-slate-100 space-y-5">
                                                <div>
                                                    <h3 className="text-base font-extrabold text-slate-800 font-serif">
                                                        Metode Pembayaran
                                                    </h3>
                                                    <p className="text-xs text-slate-600 mt-0.5">
                                                        Pilih cara pembayaran biaya pendaftaran ({agenda.registration_fee}).
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Metode Pembayaran">
                                                    {paymentOptions.map((option) => {
                                                        const isSelected = data.payment_method === option.value;
                                                        return (
                                                            <label
                                                                key={option.value}
                                                                htmlFor={`payment-${option.value}`}
                                                                className={`flex flex-col justify-between p-4 rounded-xl cursor-pointer border-2 transition-all focus-within:ring-2 focus-within:ring-emerald-500/30 ${
                                                                    isSelected
                                                                        ? 'border-emerald-600 bg-emerald-50/60 shadow-xs'
                                                                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                                                                }`}
                                                            >
                                                                <div className="flex items-start justify-between gap-2 mb-2.5">
                                                                    <div
                                                                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-colors ${
                                                                            isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                                                                        }`}
                                                                    >
                                                                        <i className={`fas ${option.icon}`} aria-hidden="true"></i>
                                                                    </div>
                                                                    <input
                                                                        id={`payment-${option.value}`}
                                                                        type="radio"
                                                                        name="payment_method"
                                                                        value={option.value}
                                                                        className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 mt-1"
                                                                        checked={isSelected}
                                                                        onChange={() => setData('payment_method', option.value)}
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <span className="block text-sm font-bold text-slate-800">{option.title}</span>
                                                                    <span className="block text-xs text-slate-600 mt-1 leading-relaxed">{option.description}</span>
                                                                </div>
                                                            </label>
                                                        );
                                                    })}
                                                </div>
                                                {errors.payment_method && (
                                                    <p className="text-xs text-red-600 font-medium">{errors.payment_method}</p>
                                                )}

                                                {data.payment_method === 'transfer' && (
                                                    <div className="p-5 border border-slate-200 rounded-xl bg-slate-50/80 space-y-4">
                                                        {agenda.payment_account ? (
                                                            <div className="p-4 bg-white rounded-lg border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                                                                <div>
                                                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">
                                                                        Informasi Rekening Tujuan
                                                                    </p>
                                                                    <p className="font-black text-slate-800 text-base sm:text-lg">{agenda.payment_account}</p>
                                                                </div>
                                                                <button
                                                                    type="button"
                                                                    onClick={handleCopyAccount}
                                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
                                                                >
                                                                    <i className={`fas ${copiedAccount ? 'fa-check text-emerald-600' : 'fa-copy'}`} aria-hidden="true"></i>
                                                                    {copiedAccount ? 'Tersalin' : 'Salin'}
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
                                                                Nomor rekening belum tercantum. Silakan konfirmasi nomor rekening tujuan kepada panitia sebelum mengunggah bukti transfer.
                                                            </div>
                                                        )}

                                                        <div>
                                                            <label htmlFor="payment_proof" className="block text-sm font-bold text-slate-700 mb-2">
                                                                Unggah Bukti Pembayaran <span className="text-red-500" aria-hidden="true">*</span>
                                                            </label>
                                                            <input
                                                                id="payment_proof"
                                                                type="file"
                                                                accept="image/png, image/jpeg, image/jpg, image/webp"
                                                                onChange={(e) => setData('payment_proof', e.target.files[0] || null)}
                                                                required
                                                                aria-invalid={Boolean(errors.payment_proof)}
                                                                className={`w-full px-4 py-3 bg-white border-2 rounded-xl text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 ${
                                                                    errors.payment_proof ? 'border-red-500 bg-red-50' : 'border-slate-200 focus:border-emerald-600'
                                                                }`}
                                                            />
                                                            {data.payment_proof && (
                                                                <p className="mt-1.5 text-xs text-emerald-700 font-medium flex items-center gap-1.5">
                                                                    <i className="fas fa-paperclip" aria-hidden="true"></i>
                                                                    File terpilih: {data.payment_proof.name}
                                                                </p>
                                                            )}
                                                            {errors.payment_proof && (
                                                                <p className="mt-1 text-xs text-red-600 font-medium">{errors.payment_proof}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Submit Section */}
                                        <div className="pt-6 border-t border-slate-100 space-y-4">
                                            {!isFree && (
                                                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs sm:text-sm">
                                                    <span className="text-slate-600">
                                                        Metode: <strong className="text-slate-800">{selectedPaymentOption?.title}</strong>
                                                    </span>
                                                    <span className="text-slate-600">
                                                        Total HTM: <strong className="text-amber-800">{agenda.registration_fee}</strong>
                                                    </span>
                                                </div>
                                            )}

                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="w-full py-4 px-6 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2.5"
                                            >
                                                {processing ? (
                                                    <>
                                                        <i className="fas fa-spinner fa-spin" aria-hidden="true"></i>
                                                        <span>Memproses Pendaftaran...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>{!isFree && data.payment_method === 'midtrans' ? 'Lanjut ke Pembayaran' : 'Kirim Pendaftaran'}</span>
                                                        <i className="fas fa-arrow-right text-sm" aria-hidden="true"></i>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </form>
                                </>
                            )}
                        </motion.div>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
