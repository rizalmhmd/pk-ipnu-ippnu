import React, { useId, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

function buildFivePointStarPath(cx, cy, outerR, innerR) {
    const points = [];
    for (let i = 0; i < 10; i += 1) {
        const angle = (-90 + i * 36) * (Math.PI / 180);
        const r = i % 2 === 0 ? outerR : innerR;
        const x = +(cx + Math.cos(angle) * r).toFixed(2);
        const y = +(cy + Math.sin(angle) * r).toFixed(2);
        points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`);
    }
    return `${points.join(' ')} Z`;
}

function buildFourPointSparklePath(cx, cy, outerR, innerR) {
    return [
        `M ${cx} ${cy - outerR}`,
        `Q ${cx + innerR * 0.45} ${cy - innerR * 0.45} ${cx + outerR} ${cy}`,
        `Q ${cx + innerR * 0.45} ${cy + innerR * 0.45} ${cx} ${cy + outerR}`,
        `Q ${cx - innerR * 0.45} ${cy + innerR * 0.45} ${cx - outerR} ${cy}`,
        `Q ${cx - innerR * 0.45} ${cy - innerR * 0.45} ${cx} ${cy - outerR} Z`,
    ].join(' ');
}

const LEFT_TO_RIGHT_CONFIG = {
    viewBox: '0 0 1200 760',
    mainPath:
        'M 95 0 C 70 130, 48 270, 92 395 C 122 478, 360 468, 660 486 C 890 500, 1065 555, 1060 760',
    companionPath:
        'M 125 0 C 145 125, 88 260, 74 385 C 62 485, 320 502, 620 492 C 860 484, 1095 570, 1030 760',
    ornaments: [
        {
            id: 'ltr-curl-1',
            type: 'curl',
            at: 0.12,
            path: 'M 76 125 C 44 110, 32 135, 50 148 C 61 156, 70 146, 62 138',
        },
        {
            id: 'ltr-leaf-1',
            type: 'leaf',
            at: 0.2,
            path: 'M 112 225 C 132 212, 148 224, 152 242 C 134 244, 118 238, 112 225 Z',
            veinPath: 'M 115 227 Q 133 232, 147 240',
        },
        {
            id: 'ltr-star-1',
            type: 'star',
            at: 0.28,
            cx: 46,
            cy: 265,
            path: buildFivePointStarPath(46, 265, 10, 4.3),
        },
        {
            id: 'ltr-curl-2',
            type: 'curl',
            at: 0.38,
            path: 'M 95 405 C 125 385, 146 410, 128 428 C 115 440, 102 428, 112 418',
        },
        {
            id: 'ltr-sparkle-1',
            type: 'star',
            at: 0.52,
            cx: 435,
            cy: 482,
            path: buildFourPointSparklePath(435, 482, 9.5, 4.5),
        },
        {
            id: 'ltr-leaf-2',
            type: 'leaf',
            at: 0.62,
            path: 'M 636 485 C 655 468, 676 476, 682 494 C 662 499, 646 495, 636 485 Z',
            veinPath: 'M 639 486 Q 660 487, 677 492',
        },
        {
            id: 'ltr-curl-3',
            type: 'curl',
            at: 0.74,
            path: 'M 930 522 C 958 494, 990 512, 976 535 C 966 549, 948 543, 955 530',
        },
        {
            id: 'ltr-star-2',
            type: 'star',
            at: 0.8,
            cx: 1018,
            cy: 508,
            path: buildFivePointStarPath(1018, 508, 9.5, 4.1),
        },
        {
            id: 'ltr-leaf-3',
            type: 'leaf',
            at: 0.87,
            path: 'M 1068 640 C 1090 630, 1106 642, 1108 660 C 1090 660, 1076 654, 1068 640 Z',
            veinPath: 'M 1071 642 Q 1089 648, 1104 657',
        },
        {
            id: 'ltr-sparkle-2',
            type: 'star',
            at: 0.92,
            cx: 1012,
            cy: 695,
            path: buildFourPointSparklePath(1012, 695, 8.5, 4),
        },
    ],
};

const RIGHT_TO_LEFT_TO_RIGHT_CONFIG = {
    viewBox: '0 0 1200 1500',
    mainPath:
        'M 1060 0 C 1100 180, 1115 360, 1020 500 C 890 680, 310 560, 160 760 C 60 895, 80 1070, 220 1190 C 420 1355, 890 1285, 1030 1500',
    companionPath:
        'M 1030 0 C 995 170, 1075 340, 1055 475 C 1020 675, 420 620, 205 745 C 75 820, 130 1045, 275 1175 C 480 1350, 945 1315, 1060 1500',
    ornaments: [
        {
            id: 'rlr-curl-1',
            type: 'curl',
            at: 0.08,
            path: 'M 1082 145 C 1118 130, 1132 158, 1112 172 C 1100 180, 1090 168, 1100 159',
        },
        {
            id: 'rlr-star-1',
            type: 'star',
            at: 0.14,
            cx: 1138,
            cy: 245,
            path: buildFivePointStarPath(1138, 245, 10, 4.3),
        },
        {
            id: 'rlr-leaf-1',
            type: 'leaf',
            at: 0.22,
            path: 'M 1056 380 C 1032 370, 1018 384, 1016 404 C 1036 404, 1050 396, 1056 380 Z',
            veinPath: 'M 1053 382 Q 1036 390, 1021 400',
        },
        {
            id: 'rlr-curl-2',
            type: 'curl',
            at: 0.31,
            path: 'M 945 552 C 974 522, 1002 544, 988 566 C 978 580, 960 572, 968 560',
        },
        {
            id: 'rlr-sparkle-1',
            type: 'star',
            at: 0.38,
            cx: 650,
            cy: 615,
            path: buildFourPointSparklePath(650, 615, 9.5, 4.5),
        },
        {
            id: 'rlr-leaf-2',
            type: 'leaf',
            at: 0.44,
            path: 'M 385 650 C 362 634, 342 644, 336 664 C 358 668, 376 662, 385 650 Z',
            veinPath: 'M 382 652 Q 361 655, 342 662',
        },
        {
            id: 'rlr-curl-3',
            type: 'curl',
            at: 0.54,
            path: 'M 140 785 C 100 765, 82 795, 104 814 C 118 826, 134 814, 122 802',
        },
        {
            id: 'rlr-star-2',
            type: 'star',
            at: 0.61,
            cx: 74,
            cy: 915,
            path: buildFivePointStarPath(74, 915, 10, 4.3),
        },
        {
            id: 'rlr-leaf-3',
            type: 'leaf',
            at: 0.69,
            path: 'M 136 1055 C 158 1042, 178 1052, 184 1072 C 164 1076, 146 1070, 136 1055 Z',
            veinPath: 'M 140 1057 Q 160 1062, 179 1069',
        },
        {
            id: 'rlr-sparkle-2',
            type: 'star',
            at: 0.77,
            cx: 330,
            cy: 1235,
            path: buildFourPointSparklePath(330, 1235, 9, 4.2),
        },
        {
            id: 'rlr-curl-4',
            type: 'curl',
            at: 0.85,
            path: 'M 665 1320 C 690 1288, 722 1304, 710 1328 C 700 1344, 682 1338, 690 1325',
        },
        {
            id: 'rlr-star-3',
            type: 'star',
            at: 0.92,
            cx: 970,
            cy: 1385,
            path: buildFivePointStarPath(970, 1385, 9.5, 4.1),
        },
    ],
};

function TendrilOrnament({ ornament, progress, gradientId }) {
    const start = Math.max(0, ornament.at - 0.06);
    const end = Math.min(1, ornament.at + 0.06);
    const drawProgress = useTransform(progress, [start, end], [0, 1]);
    const scale = useTransform(progress, [start, end], [0.85, 1]);

    if (ornament.type === 'curl') {
        return (
            <motion.path
                d={ornament.path}
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="1.35"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: drawProgress, opacity: drawProgress }}
            />
        );
    }

    if (ornament.type === 'leaf') {
        return (
            <motion.g style={{ opacity: drawProgress }}>
                <motion.path
                    d={ornament.path}
                    fill="rgba(16, 185, 129, 0.07)"
                    stroke="#10b981"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    style={{ pathLength: drawProgress }}
                />
                {ornament.veinPath && (
                    <motion.path
                        d={ornament.veinPath}
                        fill="none"
                        stroke="#eab308"
                        strokeOpacity="0.7"
                        strokeWidth="0.95"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        style={{ pathLength: drawProgress }}
                    />
                )}
            </motion.g>
        );
    }

    return (
        <motion.path
            d={ornament.path}
            fill="rgba(234, 179, 8, 0.12)"
            stroke="#eab308"
            strokeWidth="1.2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{
                pathLength: drawProgress,
                opacity: drawProgress,
                scale,
                transformOrigin: `${ornament.cx}px ${ornament.cy}px`,
            }}
        />
    );
}

export default function SulurScrollCanvas({
    id,
    variant = 'left-to-right',
    children,
    className = '',
}) {
    const containerRef = useRef(null);
    const rawUid = useId();
    const uid = rawUid.replace(/:/g, '');
    const gradientId = `sulur-grad-${uid}`;

    const config =
        variant === 'right-to-left-to-right'
            ? RIGHT_TO_LEFT_TO_RIGHT_CONFIG
            : LEFT_TO_RIGHT_CONFIG;

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset:
            variant === 'left-to-right'
                ? ['start 88%', 'end 78%']
                : ['start 88%', 'end 75%'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 240,
        damping: 30,
        mass: 0.4,
        restDelta: 0.001,
    });

    const trailProgress = useTransform(smoothProgress, [0.015, 1], [0, 1]);

    return (
        <div
            ref={containerRef}
            id={id}
            className={`relative overflow-x-clip ${className}`}
        >
            {/* Latar Sulur Tunggal Berkelok di Belakang Konten */}
            <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 z-0 opacity-55 md:opacity-100"
            >
                <svg
                    viewBox={config.viewBox}
                    preserveAspectRatio="none"
                    className="w-full h-full block"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#059669" />
                            <stop offset="55%" stopColor="#10b981" />
                            <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                    </defs>

                    {/* Lapisan Dasar Sangat Samar */}
                    <g opacity="0.32">
                        <path
                            d={config.mainPath}
                            fill="none"
                            stroke="#cbd5e1"
                            strokeWidth="1.1"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                        />
                        <path
                            d={config.companionPath}
                            fill="none"
                            stroke="#cbd5e1"
                            strokeWidth="0.9"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                        />
                    </g>

                    {/* Lapisan Menyala Mengikuti Scroll */}
                    <g className="drop-shadow-[0_0_5px_rgba(16,185,129,0.45)]">
                        <motion.path
                            d={config.mainPath}
                            fill="none"
                            stroke={`url(#${gradientId})`}
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            style={{ pathLength: smoothProgress }}
                        />
                        <motion.path
                            d={config.companionPath}
                            fill="none"
                            stroke={`url(#${gradientId})`}
                            strokeOpacity="0.72"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            style={{ pathLength: trailProgress }}
                        />

                        {config.ornaments.map((ornament) => (
                            <TendrilOrnament
                                key={ornament.id}
                                ornament={ornament}
                                progress={smoothProgress}
                                gradientId={gradientId}
                            />
                        ))}
                    </g>
                </svg>
            </div>

            {/* Konten Halaman di Depan Sulur */}
            <div className="relative z-10">{children}</div>
        </div>
    );
}
