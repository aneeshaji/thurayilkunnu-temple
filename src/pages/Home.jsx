import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Heart, BookOpen, Award, Clock, MapPin, ChevronRight, Phone, Quote, Calendar, ArrowRight, ShieldCheck, Sun, Bell, Flame, Eye, ExternalLink, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import Banner from '../components/Banner';
import PanchangamWidget from '../components/PanchangamWidget';
import { buildEventSchema } from '../constants/site';
import '../styles/Home.css';

/* ---- MOTION ANIMATION VARIANTS ---- */
const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } }
};

const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } }
};

const slideLeft = {
    hidden: { opacity: 0, x: -54 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const slideRight = {
    hidden: { opacity: 0, x: 54 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const inViewProps = (margin = '-70px') => ({
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: true, margin }
});

/* ---- FESTIVAL COUNTDOWN ---- */
const UPCOMING_FESTIVALS = [
    { 
        name: 'Skanda Sashti Mahotsavam', 
        nameMl: 'സ്കന്ദഷഷ്ടി മഹോത്സവം', 
        date: new Date('2026-11-15T05:00:00+05:30'), 
        tag: 'Next Grand Festival (1202 Thulam 29)',
        tagMl: 'അടുത്ത മഹാ ഉത്സവം (1202 തുലാം 29)'
    },
    { 
        name: 'Thrikarthika Deepotsavam', 
        nameMl: 'തൃക്കാർത്തിക ദീപോത്സവം', 
        date: new Date('2026-11-24'), 
        tag: 'Deepa Festival',
        tagMl: 'ദീപോത്സവം'
    },
    { 
        name: '4th Skanda Purana Vichara Sathram', 
        nameMl: 'നാലാമത് സ്കന്ദപുരാണ വിചാര സത്രം', 
        date: new Date('2026-12-22T06:00:00+05:30'), 
        tag: '6-Day Sacred Sathram (1202 Dhanu 07 - 12)',
        tagMl: '6 ദിവസത്തെ പുണ്യ സത്രം (1202 ധനു 07 - 12)'
    },
    { 
        name: 'Thaipusam Kavadi Mahotsavam', 
        nameMl: 'തൈപ്പൂയം കാവടി മഹോത്സവം', 
        date: new Date('2027-02-07'), 
        tag: 'Grand Annual',
        tagMl: 'വാർഷിക കാവടിയാട്ടം'
    },
    { 
        name: 'Uthrattathi Mahotsavam', 
        nameMl: 'ഉത്രട്ടാതി മഹോത്സവം', 
        date: new Date('2027-02-20'), 
        tag: 'Premier Annual Festival',
        tagMl: 'പ്രധാന വാർഷിക മഹോത്സവം'
    },
    { 
        name: 'Vishu Kani Darshan', 
        nameMl: 'വിഷു കണി ദർശനം', 
        date: new Date('2027-04-14'), 
        tag: 'Kerala New Year',
        tagMl: 'വിഷുക്കണി ദർശനം'
    },
];

const FestivalCountdown = () => {
    const { i18n } = useTranslation();
    const isML = i18n.language === 'ml';
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
    const nextFestival = UPCOMING_FESTIVALS.find(f => f.date > new Date()) || UPCOMING_FESTIVALS[0];

    useEffect(() => {
        const tick = () => {
            const diff = nextFestival.date - new Date();
            if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, mins: 0, secs: 0 }); return; }
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                mins: Math.floor((diff % 3600000) / 60000),
                secs: Math.floor((diff % 60000) / 1000),
            });
        };
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [nextFestival]);

    if (!nextFestival) return null;

    return (
        <motion.div
            className="festival-countdown-band"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
        >
            <div className="countdown-band-inner">
                <div className="countdown-left">
                    <motion.span className="countdown-bell" animate={{ rotate: [0, 15, -15, 10, -10, 0] }} transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}>
                        <Bell size={18} />
                    </motion.span>
                    <div className="countdown-festival-info">
                        <span className="countdown-tag">{isML ? nextFestival.tagMl : nextFestival.tag}</span>
                        <strong className="countdown-name">{isML ? nextFestival.nameMl : nextFestival.name}</strong>
                    </div>
                </div>

                <div className="countdown-timer">
                    {[
                        { val: timeLeft.days, label: isML ? 'ദിവസം' : 'Days' },
                        { val: timeLeft.hours, label: isML ? 'മണിക്കൂർ' : 'Hrs' },
                        { val: timeLeft.mins, label: isML ? 'മിനിറ്റ്' : 'Min' },
                        { val: timeLeft.secs, label: isML ? 'സെക്കൻഡ്' : 'Sec' },
                    ].map(({ val, label }, i) => (
                        <React.Fragment key={label}>
                            <div className="countdown-unit">
                                <motion.span
                                    className="countdown-val"
                                    key={val}
                                    initial={{ y: -8, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    {String(val).padStart(2, '0')}
                                </motion.span>
                                <span className="countdown-label">{label}</span>
                            </div>
                            {i < 3 && <span className="countdown-sep">:</span>}
                        </React.Fragment>
                    ))}
                </div>

                <Link to="/festivals" className="countdown-cta-btn">
                    <span>{isML ? 'ഉത്സവങ്ങൾ' : 'All Festivals'}</span>
                    <ChevronRight size={15} />
                </Link>
            </div>
        </motion.div>
    );
};

/* ---- ANIMATED COUNT-UP ---- */
const useCountUp = (target, duration = 1800) => {
    const [value, setValue] = useState(0);
    const ref = useRef(null);

    useEffect(() => {
        let raf;
        let start;
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                const tick = (ts) => {
                    if (start === undefined) start = ts;
                    const p = Math.min((ts - start) / duration, 1);
                    setValue(Math.floor(p * target));
                    if (p < 1) raf = requestAnimationFrame(tick);
                };
                raf = requestAnimationFrame(tick);
                observer.disconnect();
            },
            { threshold: 0.4 }
        );

        observer.observe(el);
        return () => {
            observer.disconnect();
            if (raf) cancelAnimationFrame(raf);
        };
    }, [target, duration]);

    return [ref, value];
};

const CountStat = ({ target, suffix = '' }) => {
    const [ref, value] = useCountUp(target);
    return (
        <span className="stat-number" ref={ref}>
            {value}{suffix}
        </span>
    );
};

/* ---- SECTION HEADER ---- */
const SectionHead = ({ eyebrow, title, desc, to, isML }) => (
    <div className="sanctuary-section-head">
        <div className="head-content">
            <span className="sanctuary-eyebrow">
                <span className="eyebrow-line"></span>
                {eyebrow}
                <span className="eyebrow-line"></span>
            </span>
            <h2 className="sanctuary-title">{title}</h2>
            {desc && <p className="sanctuary-desc">{desc}</p>}
        </div>
        {to && (
            <Link to={to} className="sanctuary-link-btn">
                <span>{isML ? 'എല്ലാം കാണുക' : 'View All'}</span> <ChevronRight size={16} />
            </Link>
        )}
    </div>
);

const Home = () => {
    const { t, i18n } = useTranslation();
    const isML = i18n.language?.startsWith('ml');
    const [activePosterModal, setActivePosterModal] = useState(null);

    const offerings = [
        { 
            image: '/images/offerings/ganapathy_homam.jpg', 
            badge: isML ? 'നിത്യ ഹോമം' : 'Daily Homam',
            title: isML ? 'ഗണപതി ഹോമം' : 'Ganapathy Homam',
            desc: isML 
                ? 'ഐശ്വര്യത്തിനും തടസ്സനിവാരണത്തിനും ഭഗവാൻ ഗണപതിയുടെ ദിവ്യ അനുഗ്രഹം തേടി നടത്തുന്ന പുണ്യ ഹോമം.'
                : 'Sacred fire ritual invoking divine blessings of Lord Ganapathy for prosperity and removal of obstacles.',
            price: '₹250',
            deity: isML ? 'ഗണപതി ഭഗവാൻ' : 'Lord Ganapathy',
            accent: '#D97706',
            num: '01'
        },
        { 
            image: '/images/offerings/archana_pushpanjali.jpg', 
            badge: isML ? 'നിത്യ അർച്ചന' : 'Daily Archana',
            title: isML ? 'അർച്ചന / പുഷ്പാഞ്ജലി' : 'Archana / Pushpanjali',
            desc: isML 
                ? 'ആത്മശാന്തിക്കും കുടുംബ സമൃദ്ധിക്കും ദൈവിക കൃപ തേടി നടത്തുന്ന പുഷ്പ അർച്ചന.'
                : 'Sacred floral archana invoking divine grace for mental peace, health and family prosperity.',
            price: '₹15',
            deity: isML ? 'ശ്രീ സുബ്രഹ്മണ്യസ്വാമി' : 'Lord Murugan',
            accent: '#B45309',
            num: '02'
        },
        { 
            image: '/images/offerings/palabhishekam.jpg', 
            badge: isML ? 'പ്രത്യേക അഭിഷേകം' : 'Holy Abhishekam',
            title: isML ? 'പാലഭിഷേകം' : 'Palabhishekam',
            desc: isML 
                ? 'ശ്രീ സുബ്രഹ്മണ്യ സ്വാമിക്ക് പവിത്ര ക്ഷീരാഭിഷേകം. ആദ്ധ്യാത്മിക ശുദ്ധിക്കും ആന്തരിക ശാന്തിക്കും ഉത്തമം.'
                : 'Holy milk oblation to Lord Murugan for divine blessings, spiritual purity and inner peace.',
            price: '₹125',
            deity: isML ? 'ശ്രീ സുബ്രഹ്മണ്യസ്വാമി' : 'Lord Murugan',
            accent: '#92400E',
            num: '03'
        },
        { 
            image: '/images/gallery/kavadi_procession.jpg', 
            badge: isML ? 'വിശേഷ പൂജ' : 'Special Pooja',
            title: isML ? 'സ്കന്ദ കാവടി പൂജ' : 'Skanda Kavadi Pooja',
            desc: isML 
                ? 'ഭക്തർ ഭാരം വഹിച്ച് നടത്തുന്ന ദൈവ സേവ. ഭഗവാൻ സുബ്രഹ്മണ്യന്റെ അനുഗ്രഹം ലഭിക്കാൻ ഇത് ഉത്തമം.'
                : 'A sacred act of devotion where devotees carry the kavadi to seek the grace and blessings of Lord Skanda.',
            price: '₹40',
            deity: isML ? 'ശ്രീ സ്കന്ദൻ' : 'Lord Skanda',
            accent: '#78350F',
            num: '04'
        }
    ];

    const stats = [
        { num: 50, suffix: '+', label: t('home.stats.heritage') },
        { num: 100, suffix: '+', label: t('home.stats.devotees') },
        { num: 10, suffix: '+', label: t('home.stats.festivals') }
    ];

    const festivals = [
        { 
            name: isML ? 'നാലാമത് സ്കന്ദപുരാണ വിചാര സത്രം' : '4th Skanda Purana Vichara Sathram', 
            date: isML ? '2026 ഡിസംബർ 22 - 27 (1202 ധനു 07 - 12)' : '22 – 27 December 2026 (1202 Dhanu 07 – 12)', 
            desc: isML 
                ? 'പ്രഭാത-രാത്രി ഭക്ഷണ സ്പോൺസർഷിപ്പ്, അന്നദാന സാധനങ്ങൾ, പൂജാ ദ്രവ്യങ്ങൾ എന്നിവ മുൻകൂറായി സമർപ്പിക്കാം. ദേവസ്വം ഓഫീസ്: 9072722205.' 
                : 'Sponsorship of morning & dinner Annadanam, rice, vegetables, groceries, and pooja offerings. Office: 9072722205.', 
            image: '/images/festivals/skanda_purana_sathram_2026_poster.jpg' 
        },
        {
            name: isML ? 'വൃശ്ചിക ചിറപ്പ് (മണ്ഡലകാലം)' : 'Vrischika Chirappu (Mandala Kaalam)',
            date: isML ? 'വൃശ്ചികം 1 – ധനു 12 (നവംബർ 17 – ഡിസംബർ 27)' : 'Vrischikam 1 – Dhanu 12 (Nov 17 – Dec 27)',
            desc: isML
                ? '41 ദിവസത്തെ പുണ്യ മണ്ഡലവ്രതവും വൃശ്ചിക ചിറപ്പും — ദിവസേന ചുറ്റുവിളക്ക്, ചിറപ്പ് പൂജ, ഭജന, മണ്ഡല പൂജ സമാപനം.'
                : '41 sacred days of Mandala Vratam observed with evening Chuttuvilakku illumination, Chirappu poojas, bhajans, and Mandala Pooja.',
            image: '/images/gallery/chuttuvilakku_night.jpg'
        },
        { 
            name: isML ? 'ഉത്രട്ടാതി തിരുമഹോത്സവം' : 'Annual Uthrattathi Mahotsavam', 
            date: isML ? 'കുംഭം (ഫെബ്രുവരി - മാർച്ച്)' : 'Kumbham (February – March)', 
            desc: isML 
                ? 'തുറയിൽക്കുന്ന് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രത്തിലെ പ്രധാന വാർഷിക തിരുമഹോത്സവവും തുറയിൽക്കുന്ന് പൊങ്കാലയും.' 
                : 'Grand 10-day annual temple festival and auspicious Thurayilkunnu Pongala.', 
            image: '/images/festivals/thurayilkunnu_pongala_wide.jpg' 
        },
        { 
            name: isML ? 'സ്കന്ദഷഷ്ടി മഹോത്സവം' : 'Skanda Shashti Mahotsavam', 
            date: isML ? 'തുലാം (നവംബർ)' : 'Thulam (November)', 
            desc: isML 
                ? 'ഷഷ്ടി പൂജ, ക്ഷേത്രാലങ്കാരം, ചെണ്ടമേളം എന്നിവ ഭഗവാന് സമർപ്പിക്കുന്ന പുണ്യ ഉത്സവം.' 
                : 'Special Shashti Pooja, Temple Decoration, and Chenda Melam dedication.', 
            image: '/images/festivals/skanda_sashti.jpg' 
        },
        { name: t('festivals_page.list.thaipusam.name'), date: t('festivals_page.list.thaipusam.date'), desc: t('festivals_page.list.thaipusam.desc'), image: '/images/gallery/deity_procession_1.jpg' },
        { name: t('festivals_page.list.thrikarthika.name'), date: t('festivals_page.list.thrikarthika.date'), desc: t('festivals_page.list.thrikarthika.desc'), image: '/images/festivals/thrikarthika.jpg' }
    ];

    const deities = [
        { name: t('deities.list.subrahmanya.name'), desc: t('deities.list.subrahmanya.desc'), image: '/images/deities/subrahmanya.jpg', featured: true, badge: isML ? 'പ്രധാന പ്രതിഷ്ഠ' : 'Presiding Deity' },
        { name: t('deities.list.ganapathy.name'), desc: t('deities.list.ganapathy.desc'), image: '/images/deities/ganapathy.jpg', featured: false },
        { name: t('deities.list.bhagavathy.name'), desc: t('deities.list.bhagavathy.desc'), image: '/images/deities/bhagavathy.jpg', featured: false },
        { name: t('deities.list.sivan.name'), desc: t('deities.list.sivan.desc'), image: '/images/deities/sivan.jpg', featured: false },
        { name: t('deities.list.nagaraja.name'), desc: t('deities.list.nagaraja.desc'), image: '/images/deities/nagaraja.jpg', featured: false }
    ];

    const homeFaqs = isML ? [
        {
            q: 'തുറയിൽക്കുന്ന് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രത്തിലെ ദർശന സമയം എപ്പോഴാണ്?',
            a: 'രാവിലെ 05:00 AM മുതൽ 10:30 AM വരെയും, വൈകുന്നേരം 05:30 PM മുതൽ 08:00 PM വരെയുമാണ് നിത്യ ദർശന സമയം.'
        },
        {
            q: 'ക്ഷേത്രം എവിടെയാണ് സ്ഥിതി ചെയ്യുന്നത്? എങ്ങനെ എത്തിച്ചേരാം?',
            a: 'കേരളത്തിലെ കൊല്ലം ജില്ലയിൽ കരുനാഗപ്പള്ളിക്ക് സമീപം തുറയിൽക്കുന്ന്, മാരു സൗത്ത്, ആലുംകടവ് പി.ഒ. യിലാണ് ക്ഷേത്രം സ്ഥിതി ചെയ്യുന്നത്. കരുനാഗപ്പള്ളി റെയിൽവേ സ്റ്റേഷനിൽ നിന്നും ബസ് സ്റ്റാൻഡിൽ നിന്നും എളുപ്പത്തിൽ എത്തിച്ചേരാം.'
        },
        {
            q: 'ക്ഷേത്രത്തിലെ പ്രധാന പ്രതിഷ്ഠയും ഉപദേവതകളും ഏതെല്ലാമാണ്?',
            a: 'പ്രധാന പ്രതിഷ്ഠ ശ്രീ സുബ്രഹ്മണ്യസ്വാമിയാണ് (മുരുകൻ). കൂടാതെ ശ്രീ മഹാഗണപതി, ദുർഗ്ഗാ ഭഗവതി, മഹാദേവൻ, നാഗരാജാവ് എന്നിവരാണ് ഉപദേവതകൾ.'
        },
        {
            q: 'ക്ഷേത്രത്തിലെ പ്രധാന വാർഷിക മഹോത്സവങ്ങൾ ഏവ?',
            a: 'തൈപ്പൂയം മഹോത്സവം, സ്കന്ദഷഷ്ടി മഹോത്സവം, പ്രതിഷ്ഠാദിന ഉത്സവം (ഉത്രട്ടാതി), തൃക്കാർത്തിക എന്നിവയാണ് പ്രധാന ആഘോഷങ്ങൾ.'
        }
    ] : [
        {
            q: 'What are the daily darshan timings at Thurayilkunnu Sree Subrahmanya Swami Temple?',
            a: 'The temple is open daily from 05:00 AM to 10:30 AM in the morning, and from 05:30 PM to 08:00 PM in the evening.'
        },
        {
            q: 'Where is Thurayilkunnu Temple located and how to reach?',
            a: 'The temple is located at Thurayilkunnu, Maru South, Alumkadavu P.O., Karunagappally, Kollam district, Kerala 690573. Easily accessible by road from Karunagappally town and railway station.'
        },
        {
            q: 'Who is the presiding deity of Thurayilkunnu Temple?',
            a: 'The presiding deity is Lord Subrahmanya (Murugan). Shrines for Lord Ganapathy, Goddess Durga Bhagavathy, Lord Mahadeva, and Nagaraja are also situated in the courtyard.'
        },
        {
            q: 'What are the major annual festivals celebrated at the temple?',
            a: 'Major annual festivals include Thaipusam Mahotsavam with Kavadiyattam, Grand Skanda Shashti Mahotsavam, Prathishta Dinam (Uthrattathi), and Thrikarthika.'
        }
    ];

    const upcomingFestivalEvent = buildEventSchema({
        name: isML ? 'നാലാമത് സ്കന്ദപുരാണ വിചാര സത്രം 2026' : '4th Skanda Purana Vichara Sathram 2026',
        description: isML 
            ? 'തുറയിൽക്കുന്ന് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രത്തിലെ നാലാമത് സ്കന്ദപുരാണ വിചാര സത്രം — സ്കന്ദപുരാണ പാരായണം, ആത്മീയ പ്രഭാഷണങ്ങൾ, പ്രഭാത-രാത്രി പുണ്യ അന്നദാനം.'
            : '4th Skanda Purana Vichara Sathram at Thurayilkunnu Sree Subrahmanya Swami Temple, Karunagappally — sacred Skanda Purana recitation, divine discourses, and morning/night Annadanam.',
        startDate: '2026-12-22T06:00:00+05:30',
        endDate: '2026-12-27T21:00:00+05:30',
        image: '/images/festivals/skanda_purana_sathram_2026_poster.jpg',
        url: '/festivals'
    });

    const mandalaKaalamEvent = buildEventSchema({
        name: isML ? 'വൃശ്ചിക ചിറപ്പും മണ്ഡലകാലവും 2026' : 'Vrischika Chirappu & Mandala Kaalam 2026',
        description: isML
            ? 'തുറയിൽക്കുന്ന് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രത്തിലെ 41 ദിവസത്തെ മണ്ഡലകാല വൃശ്ചിക ചിറപ്പ് — നിത്യ ചുറ്റുവിളക്ക്, ചിറപ്പ് പൂജ, വിശേഷാൽ ദീപാരാധന.'
            : '41-day Mandala Kaalam & Vrischika Chirappu at Thurayilkunnu Sree Subrahmanya Swami Temple — evening Chuttuvilakku illumination and Chirappu poojas.',
        startDate: '2026-11-17T05:00:00+05:30',
        endDate: '2026-12-27T21:00:00+05:30',
        image: '/images/gallery/chuttuvilakku_night.jpg',
        url: '/festivals'
    });

    return (
        <div className={`sanctuary-home-page ${isML ? 'lang-ml' : ''}`}>
            <SEO
                title={isML ? 'തുറയിൽക്കുന്ന് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രം' : 'Thurayilkunnu Sree Subrahmanya Swami Temple'}
                description={isML
                    ? 'തുറയിൽക്കുന്ന് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രം, കരുനാഗപ്പള്ളി, കൊല്ലം. നിത്യ പൂജകൾ, വഴിപാടുകൾ, വൃശ്ചിക ചിറപ്പ് (മണ്ഡലകാലം), സ്കന്ദഷഷ്ടി മഹോത്സവം, തൈപ്പൂയം, പ്രതിഷ്ഠാദിനം, നിത്യ പഞ്ചാംഗം.'
                    : 'Thurayilkunnu Sree Subrahmanya Swami Temple at Karunagappally, Kollam, Kerala — ancient Hindu shrine dedicated to Lord Subrahmanya (Murugan). Daily Panchangam, Vrischika Chirappu (Mandala Kaalam), poojas, Thaipusam & Skanda Shashti.'}
                keywords={isML
                    ? 'തുറയിൽക്കുന്ന് ക്ഷേത്രം, സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം, വൃശ്ചിക ചിറപ്പ്, മണ്ഡലകാലം, കരുനാഗപ്പള്ളി ക്ഷേത്രങ്ങൾ, മുരുകൻ ക്ഷേത്രം കേരളം, സ്കന്ദഷഷ്ടി, തൈപ്പൂയം, വഴിപാടുകൾ, പൂജാ സമയം, ആലുംകടവ്'
                    : 'Thurayilkunnu temple, Thurayilkunnu Sree Subrahmanya Swami Temple, Vrischika Chirappu, Mandala Kaalam, Karunagappally temple, Murugan temple Kerala, Lord Subrahmanya, Thaipusam, Skanda Shashti, Kollam temples'}
                url="/"
                schema={[upcomingFestivalEvent, mandalaKaalamEvent]}
                faqs={homeFaqs}
            />
            <Banner />
            <FestivalCountdown />

            {/* ---- UPCOMING MAJOR EVENT SPOTLIGHT (4TH SKANDA PURANA VICHARA SATHRAM) ---- */}
            <motion.section 
                className="sanctuary-section event-spotlight-section" 
                {...inViewProps()} 
                variants={fadeInUp}
            >
                <div className="sanctuary-container">
                    <div className="event-proclamation-card">
                        {/* Top Ornamental Header Band */}
                        <div className="proclamation-header-band">
                            <div className="proclamation-eyebrow">
                                <span className="proclamation-gold-sparkle">✦</span>
                                <span className="proclamation-eyebrow-text">
                                    {isML ? 'അടുത്ത പ്രധാന ഉത്സവം • 1202 ധനു 07 - 12' : 'Next Major Festival • 1202 Dhanu 07 - 12'}
                                </span>
                                <span className="proclamation-gold-sparkle">✦</span>
                            </div>
                            <div className="proclamation-date-chip">
                                <Calendar size={14} className="proclamation-cal-icon" />
                                <span>{isML ? '2026 ഡിസംബർ 22 - 27 (ചൊവ്വ - ഞായർ)' : '22 – 27 December 2026 (Tue – Sun)'}</span>
                            </div>
                        </div>

                        <div className="proclamation-main-grid">
                            {/* Left Side: Devotional Details */}
                            <div className="proclamation-copy-col">
                                <span className="proclamation-temple-name">
                                    {isML ? 'ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രം തുറയിൽക്കുന്ന്' : 'Thurayilkunnu Sree Subrahmanya Swami Temple'}
                                </span>
                                <h2 className="proclamation-title">
                                    {isML ? 'നാലാമത് സ്കന്ദപുരാണ വിചാര സത്രം' : '4th Skanda Purana Vichara Sathram'}
                                    <span className="proclamation-year-accent"> 2026</span>
                                </h2>
                                <p className="proclamation-lead">
                                    {isML 
                                        ? 'നാലാമത് സ്കന്ദപുരാണ വിചാര സത്രത്തോടനുബന്ധിച്ച് പ്രഭാതഭക്ഷണം, രാത്രിഭക്ഷണം എന്നിവ സ്പോൺസർ ചെയ്യുവാൻ ഉദ്ദേശിക്കുന്ന ഭക്തജനങ്ങളും അരി, പച്ചക്കറി, പലവ്യഞ്ജനങ്ങൾ, പൂജാ ദ്രവ്യങ്ങൾ തുടങ്ങിയവ മുൻകൂറായി സമർപ്പിക്കുവാൻ ആഗ്രഹിക്കുന്ന ഭക്തജനങ്ങളും എത്രയും പെട്ടെന്ന് ദേവസ്വം ഓഫീസുമായോ താഴെക്കാണുന്ന നമ്പരിലോ ബന്ധപ്പെടുക.'
                                        : 'In connection with the 4th Skanda Purana Vichara Sathram, devotees wishing to sponsor morning breakfast (Prabhatha Bhojanam) or dinner (Rathri Bhojanam), or offer rice, vegetables, groceries, and pooja offerings in advance are cordially requested to contact the Devaswom Office.'}
                                </p>

                                {/* Sacred Dedications 4-Box Grid */}
                                <div className="proclamation-dedications-grid">
                                    <div className="dedication-tile">
                                        <span className="dedication-symbol">🍲</span>
                                        <div className="dedication-text">
                                            <strong>{isML ? 'പ്രഭാതഭക്ഷണം' : 'Breakfast Sponsorship'}</strong>
                                            <span>{isML ? 'അന്നദാന സമർപ്പണം' : 'Prabhatha Bhojanam'}</span>
                                        </div>
                                    </div>
                                    <div className="dedication-tile">
                                        <span className="dedication-symbol">🌙</span>
                                        <div className="dedication-text">
                                            <strong>{isML ? 'രാത്രിഭക്ഷണം' : 'Dinner Sponsorship'}</strong>
                                            <span>{isML ? 'അന്നദാന സമർപ്പണം' : 'Rathri Bhojanam'}</span>
                                        </div>
                                    </div>
                                    <div className="dedication-tile">
                                        <span className="dedication-symbol">🌾</span>
                                        <div className="dedication-text">
                                            <strong>{isML ? 'അന്നദാന ദ്രവ്യങ്ങൾ' : 'Annadanam Provisions'}</strong>
                                            <span>{isML ? 'അരി, പച്ചക്കറി, പലവ്യഞ്ജനങ്ങൾ' : 'Rice, Vegetables & Provisions'}</span>
                                        </div>
                                    </div>
                                    <div className="dedication-tile">
                                        <span className="dedication-symbol">🪔</span>
                                        <div className="dedication-text">
                                            <strong>{isML ? 'പൂജാ ദ്രവ്യങ്ങൾ' : 'Pooja Offerings'}</strong>
                                            <span>{isML ? 'ഹോമ-പൂജാ സമർപ്പണം' : 'Sacred Ritual Items'}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons Row */}
                                <div className="proclamation-actions-group">
                                    <a href="tel:+919072722205" className="proclamation-call-btn">
                                        <Phone size={15} />
                                        <span>{isML ? 'വിളിക്കുക: 9072722205' : 'Call: 90727 22205'}</span>
                                    </a>

                                    <button 
                                        type="button" 
                                        className="proclamation-circular-btn"
                                        onClick={() => setActivePosterModal('/images/festivals/skanda_purana_sathram_2026_poster.jpg')}
                                    >
                                        <Eye size={15} />
                                        <span>{isML ? 'പൂർണ്ണ അറിയിപ്പ് കാണുക' : 'View Full Poster'}</span>
                                    </button>

                                    <Link to="/festivals" className="proclamation-calendar-link">
                                        <span>{isML ? 'ഉത്സവ കലണ്ടർ' : 'Festival Calendar'}</span>
                                        <ChevronRight size={14} />
                                    </Link>
                                </div>
                            </div>

                            {/* Right Side: Uncropped Framed Poster */}
                            <div className="proclamation-poster-col">
                                <div 
                                    className="proclamation-poster-easel"
                                    onClick={() => setActivePosterModal('/images/festivals/skanda_purana_sathram_2026_poster.jpg')}
                                    role="button"
                                    tabIndex={0}
                                    title={isML ? 'പോസ്റ്റർ പൂർണ്ണ രൂപത്തിൽ കാണാൻ ക്ലിക്ക് ചെയ്യുക' : 'Click to view full poster'}
                                >
                                    <div className="poster-brass-matting">
                                        <img 
                                            src="/images/festivals/skanda_purana_sathram_2026_poster.jpg" 
                                            alt="4th Skanda Purana Vichara Sathram 2026 Official Circular" 
                                            className="proclamation-poster-image"
                                        />
                                        <div className="poster-click-lens-badge">
                                            <Eye size={13} />
                                            <span>{isML ? 'വലുതാക്കി കാണുക' : 'Click to Enlarge'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* ---- WELCOME & HERITAGE ---- */}
            <motion.section className="sanctuary-section welcome-heritage" {...inViewProps()} variants={stagger}>
                <div className="sanctuary-container heritage-grid">
                    <motion.div className="heritage-copy" variants={slideLeft}>
                        <span className="sanctuary-eyebrow">{t('home.welcome_subtitle')}</span>
                        <h2 className="heritage-heading">{t('home.welcome_title')}</h2>
                        <p className="heritage-lead">{t('home.welcome_desc1')}</p>
                        <p className="heritage-body">{t('home.welcome_desc2')}</p>
                        
                        <div className="heritage-features-row">
                            <span className="heritage-chip"><Sun size={15} /> {isML ? 'രാവിലെ പൂജ 05:00 AM – 10:30 AM' : 'Morning Pooja 05:00 AM – 10:30 AM'}</span>
                            <span className="heritage-chip"><ShieldCheck size={15} /> {isML ? 'പരമ്പരാഗത താന്ത്രിക വിധികൾ' : 'Traditional Tantric Rituals'}</span>
                        </div>

                        <div className="heritage-cta">
                            <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                                <Link to="/about" className="gold-pill-btn">
                                    <span>{t('home.learn_more')}</span>
                                    <ArrowRight size={17} />
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div className="heritage-frame-wrapper" variants={slideRight}>
                        <motion.div
                            className="arch-photo-frame"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.5 }}
                        >
                            <img src="/images/banners/banner2.jpg" alt="Thurayilkunnu Sree Subrahmanya Swami Temple Sanctum" />
                            <div className="arch-badge">
                                <span>{isML ? '✦ ദിവ്യ കൃപയുടെ സങ്കേതം' : '✦ Seat of Divine Grace'}</span>
                            </div>
                        </motion.div>
                        <blockquote className="heritage-pull-quote">
                            "{t('home.quote.blessing')}"
                        </blockquote>
                    </motion.div>
                </div>
            </motion.section>

            {/* ---- STATS COUNTER STRIP ---- */}
            <motion.section className="sanctuary-stats-band" {...inViewProps('-50px')} variants={stagger}>
                <div className="sanctuary-container stats-grid">
                    {stats.map((s, i) => (
                        <motion.div className="stat-card" key={i} variants={fadeInUp} whileHover={{ y: -4 }}>
                            <CountStat target={s.num} suffix={s.suffix} />
                            <span className="stat-label">{s.label}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* ---- OFFERINGS & VAZHIPADU ---- */}
            <motion.section className="sanctuary-section vazhipadu-section" {...inViewProps()} variants={stagger}>
                <div className="sanctuary-container">
                    <SectionHead
                        eyebrow={isML ? 'ക്ഷേത്ര വഴിപാടുകൾ' : 'Sacred Offerings'}
                        title={isML ? 'തിരഞ്ഞെടുത്ത വഴിപാടുകൾ' : 'Featured Vazhipadus'}
                        desc={isML ? 'ശ്രദ്ധേയമായ ക്ഷേത്ര വഴിപാടുകൾ – ഭക്തർക്ക് ദൈവ കൃപ ലഭിക്കുവാൻ.' : 'Participate in the sacred rituals of Thurayilkunnu Temple and seek divine blessings.'}
                        to="/offerings"
                        isML={isML}
                    />

                    <div className="vazhipadu-panoramic-grid">
                        {offerings.map((o, i) => (
                            <motion.article
                                className="vazhipadu-immersive-card"
                                key={i}
                                variants={fadeInUp}
                                whileHover={{ scale: 1.025, zIndex: 2 }}
                                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                                style={{ '--card-accent': o.accent }}
                            >
                                {/* Full bleed image */}
                                <div className="vzp-image-layer">
                                    <img src={o.image} alt={o.title} loading="lazy" />
                                    <div className="vzp-overlay-gradient" />
                                    <div className="vzp-shimmer-strip" />
                                </div>

                                {/* Top badges row */}
                                <div className="vzp-top-row">
                                    <span className="vzp-num-badge">{o.num}</span>
                                    <span className="vzp-price-tag">{o.price}</span>
                                </div>

                                {/* Bottom content panel */}
                                <div className="vzp-content-panel">
                                    <span className="vzp-ritual-type">
                                        <Flame size={11} />
                                        {o.badge}
                                    </span>
                                    <span className="vzp-deity-label">✦ {o.deity}</span>
                                    <h3 className="vzp-title">{o.title}</h3>
                                    <p className="vzp-desc">{o.desc}</p>
                                    <Link to="/offerings" className="vzp-book-btn">
                                        <span>{isML ? 'വഴിപാട് ബുക്ക് ചെയ്യൂ' : 'Book Offering'}</span>
                                        <ChevronRight size={14} />
                                    </Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* ---- FESTIVALS & RITUALS ---- */}
            <motion.section className="sanctuary-section festivals-section" {...inViewProps()} variants={stagger}>
                <div className="sanctuary-container">
                    <SectionHead
                        eyebrow={isML ? 'വാർഷിക ആഘോഷങ്ങൾ' : 'Annual Celebrations'}
                        title={t('festivals_page.title')}
                        to="/festivals"
                        isML={isML}
                    />

                    <div className="festivals-cards-grid">
                        {festivals.map((f, i) => (
                            <motion.div
                                className="festival-card-item"
                                key={i}
                                variants={fadeInUp}
                                whileHover={{ y: -8, scale: 1.02 }}
                            >
                                <div className="festival-image-holder">
                                    <img src={f.image} alt={f.name} loading="lazy" />
                                    <span className="festival-date-badge">
                                        <Calendar size={13} /> {f.date}
                                    </span>
                                </div>
                                <div className="festival-info">
                                    <h3>{f.name}</h3>
                                    <p>{f.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* ---- DIVINE PRESENCES (DEITIES) ---- */}
            <motion.section className="sanctuary-section deities-section" {...inViewProps()} variants={stagger}>
                <div className="sanctuary-container">
                    <SectionHead
                        eyebrow={isML ? 'ദിവ്യ സാന്നിധ്യങ്ങൾ' : 'Divine Presence'}
                        title={t('deities.page_title')}
                        to="/deities"
                        isML={isML}
                    />

                    <div className="deities-cards-grid">
                        {deities.map((d, i) => (
                            <motion.div
                                className={`deity-card-item ${d.featured ? 'featured' : ''}`}
                                key={i}
                                variants={fadeInUp}
                                whileHover={{ y: -8, scale: 1.02 }}
                            >
                                <div className="deity-image-holder">
                                    <img src={d.image} alt={d.name} loading="lazy" />
                                    {d.featured && <span className="deity-badge">{d.badge}</span>}
                                </div>
                                <div className="deity-info">
                                    <h3>{d.name}</h3>
                                    <p>{d.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* ---- SACRED CHANT MANTRA BAND ---- */}
            <motion.section className="sacred-mantra-band" {...inViewProps()} variants={fadeInUp}>
                <div className="mantra-container">
                    <motion.div
                        className="mantra-emblem"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    >
                        ✦
                    </motion.div>
                    <h2 className="mantra-heading">"{t('home.quote.mantra')}"</h2>
                    <cite className="mantra-credit">— {t('home.quote.blessing')}</cite>
                </div>
            </motion.section>

            {/* ---- DAILY PANCHANGAM ---- */}
            <PanchangamWidget />

            {/* ---- SANCTUM TIMINGS & LOCATION BAND ---- */}
            <motion.section className="sanctuary-section timings-section" {...inViewProps()} variants={stagger}>
                <div className="sanctuary-container timings-grid">
                    <motion.div className="timing-info-card" variants={slideLeft} whileHover={{ y: -4 }}>
                        <div className="card-tag">
                            <Clock size={16} /> {t('home.timings.card_badge')}
                        </div>
                        <h2>{t('home.timings.title')}</h2>
                        <div className="schedule-list">
                            <div className="schedule-item">
                                <span className="period-label morning-dot">{t('home.timings.morning')}</span>
                                <span className="period-hours">05:00 AM – 10:30 AM</span>
                            </div>
                            <div className="schedule-item">
                                <span className="period-label evening-dot">{t('home.timings.evening')}</span>
                                <span className="period-hours">05:30 PM – 08:00 PM</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div className="timing-info-card" variants={slideRight} whileHover={{ y: -4 }}>
                        <div className="card-tag">
                            <Phone size={16} /> {t('home.closing.card_badge')}
                        </div>
                        <h2>{t('home.closing.questions')}</h2>
                        <p>{t('home.closing.office_desc')}</p>
                        <a href="tel:+917994342205" className="phone-number-btn">+91 79943 42205</a>
                        <Link to="/contact" className="gold-pill-btn">
                            <span>{t('navbar.contact')}</span>
                            <ArrowRight size={17} />
                        </Link>
                    </motion.div>
                </div>
            </motion.section>

            {/* ---- POSTER LIGHTBOX MODAL ---- */}
            <AnimatePresence>
                {activePosterModal && (
                    <motion.div 
                        className="poster-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActivePosterModal(null)}
                    >
                        <motion.div 
                            className="poster-modal-dialog"
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{ maxWidth: '640px' }}
                        >
                            <div className="poster-modal-header">
                                <div>
                                    <h3 className="poster-modal-title">
                                        {isML ? 'സ്കന്ദഷഷ്ടി മഹോത്സവം 2026 — ഔദ്യോഗിക അറിയിപ്പ്' : 'Skanda Shashti Mahotsavam 2026 — Official Circular'}
                                    </h3>
                                    <p className="poster-modal-sub">
                                        {isML ? 'തുറയിൽക്കുന്ന് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രം • 2026 നവംബർ 15 (1202 തുലാം 29)' : 'Thurayilkunnu Sree Subrahmanya Swami Temple • 15 Nov 2026'}
                                    </p>
                                </div>
                                <button 
                                    type="button" 
                                    className="poster-modal-close"
                                    onClick={() => setActivePosterModal(null)}
                                    aria-label="Close"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="poster-modal-body" style={{ textAlign: 'center', background: '#0C0A09', padding: '1rem' }}>
                                <img 
                                    src={activePosterModal} 
                                    alt="Skanda Shashti Mahotsavam Announcement" 
                                    className="poster-modal-img" 
                                    style={{ maxHeight: '72vh', width: 'auto', maxWidth: '100%', objectFit: 'contain', borderRadius: '12px' }}
                                />
                            </div>
                            <div className="poster-modal-footer">
                                <a 
                                    href="tel:+919072722205"
                                    className="spotlight-btn-call"
                                    style={{ textDecoration: 'none' }}
                                >
                                    <Phone size={15} />
                                    <span>{isML ? 'വിളിക്കുക: 9072722205' : 'Call 9072722205'}</span>
                                </a>
                                <a 
                                    href={activePosterModal} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="poster-download-btn"
                                >
                                    <ExternalLink size={15} />
                                    <span>{isML ? 'പൂർണ്ണ രൂപത്തിൽ തുറക്കുക' : 'Open Full Image'}</span>
                                </a>
                                <button 
                                    type="button" 
                                    className="poster-close-action"
                                    onClick={() => setActivePosterModal(null)}
                                >
                                    {isML ? 'അടയ്ക്കുക' : 'Close'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Home;