const LANGUAGES = {
    'en': { label: 'English', icon: 'bi-globe2', videoId: 'pJfB2OqSoTM' },
    'ml': { label: 'Malayalam', icon: 'bi-flower1', videoId: 'WDgSYfy946w' },
    'hi': { label: 'Hindi', icon: 'bi-stars', videoId: 'HdxDsI5-l64' },
    'ta': { label: 'Tamil', icon: 'bi-sun', videoId: '05yRzIQAATQ' }
};

export const COURSES = {
    'hair-coloring': {
        title: 'Hair Coloring',
        subtitle: 'Precision color artistry for luminous, modern finishes.',
        blurb: 'Discover sculpted transformations, soft dimension, and premium color maintenance.',
        languages: LANGUAGES,
        duration: '18 mins',
        category: 'Hair Coloring'
    },
    'hair-care': {
        title: 'Hair Care',
        subtitle: 'Elevated rituals for strength, shine, and preservation.',
        blurb: 'Learn refined scalp, repair, and finishing techniques that feel indulgent.',
        languages: LANGUAGES,
        duration: '14 mins',
        category: 'Hair Care'
    },
    'hair-treatment': {
        title: 'Hair Treatment',
        subtitle: 'Targeted treatments for healthier, more resilient hair.',
        blurb: 'Explore professional hair treatments with expert guidance in your preferred language.',
        languages: {
            'en': { ...LANGUAGES.en, videoId: 'MTRBH_kb9IA' },
            'ml': { ...LANGUAGES.ml, videoId: '0g7z_nX8Bro' },
            'hi': { ...LANGUAGES.hi, videoId: 'GNPraEVqt5o' },
            'ta': { ...LANGUAGES.ta, videoId: 'M7IViq9Yhk4' }
        },
        duration: '14 mins',
        category: 'Hair Treatment'
    }
};

export const ACCESS_KEY = 'fair2026';
