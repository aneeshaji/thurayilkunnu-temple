import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin, Sparkles, Calendar, ArrowRight, Sun, Flame, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { getDarshanStatus } from '../utils/darshanStatus';
import '../styles/Banner.css';

const DarshanGlassCard = ({ darshanStatus, isML, className = '' }) => (
    <div className={`hero-glass-card ${className}`}>
        {/* Card Header */}
        <div className="glass-card-header">
            <div className="status-indicator">
                <span className={`pulse-dot ${darshanStatus.open ? 'pulse-dot--open' : 'pulse-dot--closed'}`} />
                <div>
                    <span className={`status-label ${darshanStatus.open ? 'status-label--open' : 'status-label--closed'}`}>
                        {darshanStatus.label}
                    </span>
                    <span className="status-sub">{darshanStatus.sub}</span>
                </div>
            </div>
            <div className="card-temple-badge">
                <Sparkles size={18} className="card-sparkle-icon" />
            </div>
        </div>

        <div className="glass-card-body">
            <div className="info-row">
                <div className="info-icon-box">
                    <Sun size={18} />
                </div>
                <div>
                    <strong>{isML ? 'രാവിലെ പൂജാ സമയം' : 'Morning Pooja Hours'}</strong>
                    <p>05:00 AM – 10:30 AM</p>
                </div>
            </div>

            <div className="info-divider" />

            <div className="info-row">
                <div className="info-icon-box">
                    <Flame size={18} />
                </div>
                <div>
                    <strong>{isML ? 'വൈകിട്ട് ദീപാരാധന' : 'Evening Deeparadhana'}</strong>
                    <p>05:30 PM – 08:00 PM</p>
                </div>
            </div>

            <div className="info-divider" />

            <div className="info-row">
                <div className="info-icon-box">
                    <MapPin size={18} />
                </div>
                <div>
                    <strong>{isML ? 'ക്ഷേത്ര സ്ഥാനം' : 'Location'}</strong>
                    <p>{isML ? 'തുറയിൽകുന്ന്, മരു: സൗത്ത്, കരുനാഗപ്പള്ളി' : 'Thurayilkunnu, Maru: South, Karunagappally'}</p>
                </div>
            </div>
        </div>

        <div className="glass-card-footer">
            <Link to="/contact" className="card-action-btn card-action-btn--dir">
                <MapPin size={13} />
                <span>{isML ? 'ദിശ കാണുക & ഭൂപടം' : 'View Directions & Map'}</span>
                <ArrowRight size={13} />
            </Link>
        </div>
    </div>
);

const Banner = () => {
    const { i18n } = useTranslation();
    const isML = i18n.language === 'ml';

    const slides = [
        {
            url: '/images/gallery/nilavilakku_deepam_tiers.jpg',
            tag: isML ? '✦ അടുത്ത പ്രധാന ഉത്സവം — 2026 ഡിസംബർ 22 - 27 (1202 ധനു 07 - 12)' : '✦ Next Major Festival — 22 to 27 December 2026 (1202 Dhanu 07 - 12)',
            title: isML ? 'നാലാമത് സ്കന്ദപുരാണ' : '4th Skanda Purana',
            highlight: isML ? 'വിചാര സത്രം 2026' : 'Vichara Sathram 2026',
            desc: isML 
                ? 'പ്രഭാത-രാത്രി ഭക്ഷണ സ്പോൺസർഷിപ്പ്, അന്നദാന സാധനങ്ങൾ, പൂജാ ദ്രവ്യങ്ങൾ എന്നിവ മുൻകൂറായി സമർപ്പിക്കാൻ ബന്ധപ്പെടുക: 9072722205.' 
                : 'Sponsor morning & night Annadanam, rice, vegetables, provisions and sacred pooja offerings for the 6-day Sathram. Contact: 9072722205.',
            isFestivalSlide: true,
            actionLink: '/festivals',
            actionText: isML ? 'സത്ര വിവരങ്ങൾ കാണുക' : 'View Sathram Details',
            phoneText: isML ? 'നേർച്ചയ്ക്ക് വിളിക്കുക: 9072722205' : 'Call Devaswom: 9072722205'
        },
        {
            url: '/images/gallery/chuttuvilakku_night.jpg',
            tag: isML ? '✦ മണ്ഡലകാല പുണ്യോത്സവം — വൃശ്ചികം 1 മുതൽ ധനു 12 വരെ (41 ദിനങ്ങൾ)' : '✦ Sacred Mandala Kaalam — Vrischikam 1 to Dhanu 12 (17 Nov – 27 Dec)',
            title: isML ? 'വൃശ്ചിക ചിറപ്പ് &' : 'Vrischika Chirappu &',
            highlight: isML ? 'മണ്ഡലകാല മഹോത്സവം' : 'Mandala Kaalam 2026',
            desc: isML
                ? '41 ദിവസത്തെ പുണ്യ മണ്ഡലവ്രതവും വൃശ്ചിക ചിറപ്പും — നിത്യ ചുറ്റുവിളക്ക്, വിശേഷാൽ ദീപാരാധന, ഭജന, അന്നദാനം. ചിറപ്പ് വഴിപാടുകൾക്ക്: 9072722205.'
                : '41 sacred days of Mandala Vratam, evening Chuttuvilakku illumination, Chirappu poojas, bhajans, and Annadanam. Sponsor Chirappu: 9072722205.',
            isFestivalSlide: true,
            actionLink: '/festivals',
            actionText: isML ? 'മണ്ഡലകാല വിവരങ്ങൾ' : 'View Mandala Details',
            phoneText: isML ? 'ചിറപ്പിന് വിളിക്കുക: 9072722205' : 'Call Devaswom: 9072722205'
        },
        {
            url: '/images/banners/banner1.jpg',
            tag: isML ? 'കരുനാഗപ്പള്ളിയിലെ പുണ്യ സങ്കേതം' : 'Divine Abode in Karunagappally, Kerala',
            title: isML ? 'ഭഗവാൻ മുരുകന്റെ' : 'Sacred Sanctuary of',
            highlight: isML ? 'ദിവ്യ സന്നിധി' : 'Lord Murugan',
            desc: isML 
                ? 'പതിറ്റാണ്ടുകളുടെ ആത്മീയ പൈതൃകവും ശാന്തിയും അനുഭവിച്ചറിയൂ. പരമ്പരാഗത താന്ത്രിക വിധിപ്രകാരമുള്ള നിത്യ പൂജകൾ.' 
                : 'Immerse in decades of divine spiritual grace, traditional Kerala tantric rituals, and serene sanctuary peace.'
        },
        {
            url: '/images/banners/banner2.jpg',
            tag: isML ? 'ശ്രീകോവിൽ ദർശനം' : 'Sanctum Sanctorum Blessings',
            title: isML ? 'ശ്രീ ബാലമുരുകന്റെ' : 'Seat of Divine Child',
            highlight: isML ? 'അഭയ വരദാനം' : 'Balamurugan',
            desc: isML 
                ? 'ഭക്തർക്ക് അഭയവും അനുഗ്രഹവും വർഷിക്കുന്ന ശ്രീ ബാലമുരുക സന്നിധിയിലെ ശാന്തവും ഭക്തിസാന്ദ്രവുമായ അനുഭവം.' 
                : 'Experience the pure bliss and divine protection of Balamurugan in our traditional sanctum courtyard.'
        },
        {
            url: '/images/banners/banner3.jpg',
            tag: isML ? 'പുരാതന ആത്മീയ കേന്ദ്രം' : 'Ancient Seat of Spiritual Wisdom',
            title: isML ? 'സനാതനമായ' : 'Experience Timeless',
            highlight: isML ? 'ദിവ്യചൈതന്യം' : 'Spiritual Grace',
            desc: isML 
                ? 'നിത്യ പൂജകളിലും വിശേഷാൽ വഴിപാടുകളിലും തൈപ്പൂയം ഉൾപ്പെടെയുള്ള മഹോത്സവങ്ങളിലും പങ്കുകൊള്ളൂ.' 
                : 'Join thousands of devoted souls in daily poojas, sacred vazhipadu offerings, and grand Thaipusam celebrations.'
        },
        {
            url: '/images/banners/banner4.jpg',
            tag: isML ? 'പുണ്യ വഴിപാടുകൾ' : 'Vazhipadu & Special Offerings',
            title: isML ? 'സർവ്വ ഐശ്വര്യങ്ങൾക്കും' : 'Seek Blessings &',
            highlight: isML ? 'ശാന്തിക്കും' : 'Divine Peace',
            desc: isML 
                ? 'ഗണപതി ഹോമം, സുബ്രഹ്മണ്യ പൂജ, മൃത്യുഞ്ജയ ഹോമം തുടങ്ങിയ പുണ്യ വഴിപാടുകൾ ഭക്തിപൂർവ്വം സമർപ്പിക്കാം.' 
                : 'Perform Ganapathy Homam, Subrahmanya Pooja, and special vazhipadus for health, prosperity, and peace.'
        },
        {
            url: '/images/banners/banner5.jpg',
            tag: isML ? 'ഉപദേവതാ സന്നിധികൾ' : 'Auspicious Upadevatha Shrines',
            title: isML ? 'ഗണപതിയും അമ്മ ഭഗവതിയും' : 'Blessings of Lord',
            highlight: isML ? 'നാഗദേവതകളും' : 'Mahaganapathy',
            desc: isML 
                ? 'ശ്രീ മഹാഗണപതി, ദുർഗ്ഗാ ഭഗവതി, മഹാദേവൻ, നാഗരാജാവ് തുടങ്ങിയ ഉപദേവതകളുടെ അനുഗ്രഹം തേടൂ.' 
                : 'Seek holy blessings at the ancient shrines of Lord Ganapathy, Bhagavathy, and Nagadevathas.'
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [, setTick] = useState(0);
    const [loadedIndices, setLoadedIndices] = useState(() => new Set([0, 1]));

    const slideCount = slides.length;

    const preloadSlidePair = React.useCallback((idx) => {
        setLoadedIndices((prev) => {
            const nextIdx = (idx + 1) % slideCount;
            if (prev.has(idx) && prev.has(nextIdx)) return prev;
            const next = new Set(prev);
            next.add(idx);
            next.add(nextIdx);
            return next;
        });
    }, [slideCount]);

    const goToSlide = (targetIdx) => {
        const normalized = ((targetIdx % slideCount) + slideCount) % slideCount;
        setCurrentIndex(normalized);
        preloadSlidePair(normalized);
    };

    useEffect(() => {
        const interval = setInterval(() => setTick((t) => t + 1), 60000);
        return () => clearInterval(interval);
    }, []);

    const darshanStatus = getDarshanStatus(i18n.language);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => {
                const next = (prev + 1) % slideCount;
                preloadSlidePair(next);
                return next;
            });
        }, 7000);
        return () => clearInterval(timer);
    }, [slideCount, preloadSlidePair]);

    const prevSlide = () => goToSlide(currentIndex - 1);
    const nextSlide = () => goToSlide(currentIndex + 1);

    return (
        <header className={`sanctuary-hero ${isML ? 'lang-ml' : ''}`}>
                {/* Ambient Animated Gold Dust & Glowing Embers */}
                <div className="ambient-particles">
                    <div className="particle p1" />
                    <div className="particle p2" />
                    <div className="particle p3" />
                    <div className="particle p4" />
                    <div className="ember-spark e1" />
                    <div className="ember-spark e2" />
                    <div className="ember-spark e3" />
                    <div className="ember-spark e4" />
                </div>

                {/* Background Slideshow with Zoom & Fade */}
                <div className="hero-slider">
                    {slides.map((slide, idx) => (
                        <div
                            key={idx}
                            className={`hero-slide-bg ${idx === currentIndex ? 'active' : ''}`}
                            style={{
                                backgroundImage: loadedIndices.has(idx) ? `url(${slide.url})` : 'none'
                            }}
                        />
                    ))}
                    <div className="hero-overlay" />
                </div>

                {/* Slide Progress Bar */}
                <div className="hero-progress-bar">
                    <div key={currentIndex} className="hero-progress-fill" />
                </div>

                {/* Main Hero Content Grid */}
                <div className="hero-container">
                    <div className="hero-content">
                        {/* Persistent Semantic H1 for Google Search & Site Name recognition */}
                        <h1 className="sr-only">
                            {isML ? 'തുറയിൽക്കുന്ന് ക്ഷേത്രം — ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രം' : 'Thurayilkunnu Temple — Sree Subrahmanya Swami Temple'}
                        </h1>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -24 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            >
                                {/* Eyebrow Pill */}
                                <motion.div
                                    className="hero-badge-pill"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <Sparkles size={14} className="badge-sparkle" />
                                    <span>{slides[currentIndex].tag}</span>
                                </motion.div>

                                {/* Headline with Royal Cinzel Serif */}
                                <h2 className="hero-main-title">
                                    {slides[currentIndex].title}{' '}
                                    <span className="hero-gold-text">{slides[currentIndex].highlight}</span>
                                </h2>

                                <p className="hero-subtitle">
                                    {slides[currentIndex].desc}
                                </p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Action Buttons */}
                        <div className="hero-cta-group">
                            {slides[currentIndex].isFestivalSlide ? (
                                <>
                                    <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                                        <Link to={slides[currentIndex].actionLink} className="hero-btn-primary">
                                            <span>{slides[currentIndex].actionText}</span>
                                            <ArrowRight size={17} />
                                        </Link>
                                    </motion.div>

                                    <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                                        <a 
                                            href="tel:+919072722205" 
                                            className="hero-btn-glass"
                                            style={{ borderColor: 'rgba(252, 211, 77, 0.6)', color: '#FCD34D' }}
                                        >
                                            <Phone size={15} />
                                            <span>{slides[currentIndex].phoneText}</span>
                                        </a>
                                    </motion.div>
                                </>
                            ) : (
                                <>
                                    <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                                        <Link to="/offerings" className="hero-btn-primary">
                                            <span>{isML ? 'പൂജ ബുക്ക് ചെയ്യുക' : 'Book Pooja'}</span>
                                            <ArrowRight size={17} />
                                        </Link>
                                    </motion.div>

                                    <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.98 }}>
                                        <Link to="/about" className="hero-btn-glass">
                                            <span>{isML ? 'ക്ഷേത്ര ചരിത്രം അറിയാം' : 'Explore History'}</span>
                                        </Link>
                                    </motion.div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Live Darshan Status Glass Card (Desktop only) */}
                    <motion.div
                        className="hero-glass-card-wrapper hero-glass-card-wrapper--desktop"
                        initial={{ opacity: 0, scale: 0.95, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ y: -6 }}
                    >
                        <DarshanGlassCard darshanStatus={darshanStatus} isML={isML} />
                    </motion.div>
                </div>

                {/* Slider Navigation & Indicators */}
                <div className="hero-nav-bar">
                    <div className="hero-slide-controls">
                        <button className="nav-arrow" onClick={prevSlide} aria-label={isML ? "മുൻപത്തെ സ്ലൈഡ്" : "Previous slide"}>
                            <ChevronLeft size={20} />
                        </button>

                        <div className="nav-dots">
                            {slides.map((_, idx) => (
                                <button
                                    key={idx}
                                    className={`nav-dot ${idx === currentIndex ? 'active' : ''}`}
                                    onClick={() => goToSlide(idx)}
                                    aria-label={`Go to slide ${idx + 1}`}
                                />
                            ))}
                        </div>

                        <button className="nav-arrow" onClick={nextSlide} aria-label={isML ? "അടുത്ത സ്ലൈഡ്" : "Next slide"}>
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    <div className="scroll-indicator">
                        <span className="scroll-text">{isML ? 'തുടർന്നു വായിക്കാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യുക' : 'Scroll to Explore'}</span>
                        <span className="scroll-bar"></span>
                    </div>
                </div>
            </header>
    );
};

export default Banner;
