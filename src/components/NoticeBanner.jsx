import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Sparkles, X, ChevronRight, Volume2, Calendar } from 'lucide-react';
import NoticeModal from './NoticeModal';
import '../styles/NoticeBoard.css';

const TEMPLE_NOTICES = [
    {
        id: 'thaipusam-2027',
        tag_en: 'Upcoming Major Festival',
        tag_ml: 'അടുത്ത പ്രധാന ഉത്സവം',
        tagType: 'gold',
        urgent: true,
        timings: true,
        date_en: '22 January 2027, Friday (1202 Makaram 08)',
        date_ml: '2027 ജനുവരി 22 വെള്ളിയാഴ്ച (1202 മകരം 08)',
        title_en: 'Thaipusam Kavadi Mahotsavam',
        title_ml: 'തൈപ്പൂയം കാവടി മഹോത്സവം',
        desc_en: 'Devotees wishing to offer Kavadiyattam, Palabhishekam, Special Poojas, or Annadanam for Thaipusam Mahotsavam are requested to contact the Devaswom Office at 9072722205.',
        desc_ml: 'തൈപ്പൂയ മഹോത്സവത്തോടനുബന്ധിച്ച് കാവടിയാട്ടം, പാലഭിഷേകം, വിശേഷാൽ പൂജകൾ, അന്നദാനം എന്നിവ സമർപ്പിക്കാൻ ആഗ്രഹിക്കുന്ന ഭക്തജനങ്ങൾ ദേവസ്വം ഓഫീസുമായോ 9072722205 എന്ന നമ്പരിലോ ബന്ധപ്പെടുക.',
        timings_en: 'Morning Special Poojas, Kavadi Procession & Grand Annadanam throughout the auspicious day.',
        timings_ml: 'രാവിലെ വിശേഷാൽ പൂജകൾ, കാവടി ഘോഷയാത്ര, പാലഭിഷേകം, മഹാ അന്നദാനം.',
        helpline: '9072722205',
        actionLink: '/festivals',
        actionText_en: 'View Festival Details',
        actionText_ml: 'ഉത്സവ വിവരങ്ങൾ കാണുക'
    },
    {
        id: 'vrischika-chirappu-mandala-2026',
        tag_en: 'Mandala Kaalam • Mandala Pooja',
        tag_ml: 'മണ്ഡലകാലം • മണ്ഡല പൂജ',
        tagType: 'gold',
        urgent: false,
        timings: true,
        date_en: '17 Nov – 27 Dec 2026 (1202 Vrischikam 01 – Dhanu 12)',
        date_ml: '2026 നവംബർ 17 – ഡിസംബർ 27 (1202 വൃശ്ചികം 01 – ധനു 12)',
        title_en: 'Vrischika Chirappu & Mandala Kaalam',
        title_ml: 'വൃശ്ചിക ചിറപ്പും മണ്ഡലകാല മഹോത്സവവും',
        desc_en: '41 sacred days of Mandala Vratam, evening Chuttuvilakku & Chirappu illumination, special poojas, devotional bhajans, and Annadanam. Contact the Devaswom Office: 9072722205.',
        desc_ml: '41 ദിവസത്തെ പുണ്യ മണ്ഡലവ്രതവും വൃശ്ചിക ചിറപ്പും — ദിവസേന വൈകുന്നേരം ചുറ്റുവിളക്ക്, ചിറപ്പ് പൂജ, വിശേഷാൽ ദീപാരാധന, ഭജന, അന്നദാനം എന്നിവ ഭക്തിപൂർവ്വം നടക്കുന്നു. ദേവസ്വം ഓഫീസ്: 9072722205.',
        timings_en: 'Evening Chirappu, Chuttuvilakku & Special Deeparadhana (05:30 PM – 08:00 PM) throughout Mandala Kaalam.',
        timings_ml: 'മണ്ഡലകാലത്തെ എല്ലാ ദിവസവും വൈകുന്നേരം 05:30 PM മുതൽ 08:00 PM വരെ ചിറപ്പ്, ചുറ്റുവിളക്ക്, വിശേഷാൽ ദീപാരാധന.',
        helpline: '9072722205',
        actionLink: '/festivals',
        actionText_en: 'View Mandala Kaalam Details',
        actionText_ml: 'മണ്ഡലകാല വിവരങ്ങൾ കാണുക'
    }
];

const NoticeBanner = () => {
    const { t, i18n } = useTranslation();
    const isMl = i18n.language === 'ml';

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDismissed, setIsDismissed] = useState(() => {
        try {
            return sessionStorage.getItem('notice_banner_dismissed') === 'true';
        } catch {
            return false;
        }
    });
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Sync banner height
    useEffect(() => {
        if (isDismissed) {
            document.documentElement.style.setProperty('--notice-banner-height', '0px');
        } else {
            document.documentElement.style.setProperty('--notice-banner-height', '36px');
        }
    }, [isDismissed]);

    // Auto cycle active notice every 6 seconds
    useEffect(() => {
        if (isDismissed || TEMPLE_NOTICES.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % TEMPLE_NOTICES.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [isDismissed]);

    const handleDismiss = () => {
        setIsDismissed(true);
        sessionStorage.setItem('notice_banner_dismissed', 'true');
        document.documentElement.style.setProperty('--notice-banner-height', '0px');
    };

    const currentNotice = TEMPLE_NOTICES[currentIndex] || TEMPLE_NOTICES[0];

    return (
        <>
            {/* Top Announcement Bar */}
            <aside aria-label="Temple Announcements">
                <AnimatePresence>
                    {!isDismissed && (
                        <motion.div
                            className={`notice-banner-strip ${isMl ? 'lang-ml' : ''}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="notice-banner-container">
                                {/* Left Badge */}
                                <div className="notice-banner-badge" onClick={() => setIsModalOpen(true)}>
                                    <span className="notice-bell-pulse">
                                        <Bell size={13} />
                                    </span>
                                    <span className="notice-badge-text">
                                        {t('notices.banner_badge')}
                                    </span>
                                </div>

                                {/* Center Scrolling Text with AnimatePresence */}
                                <div className="notice-banner-ticker" onClick={() => setIsModalOpen(true)}>
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={currentNotice.id + (isMl ? '-ml' : '-en')}
                                            className="ticker-slide"
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -12 }}
                                            transition={{ duration: 0.35 }}
                                        >
                                            <span className="ticker-highlight">
                                                {isMl ? currentNotice.tag_ml : currentNotice.tag_en}:
                                            </span>
                                            <span className="ticker-headline">
                                                {isMl ? currentNotice.title_ml : currentNotice.title_en}
                                            </span>
                                            <span className="ticker-date-chip">
                                                <Calendar size={11} />
                                                {isMl ? currentNotice.date_ml : currentNotice.date_en}
                                            </span>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                {/* Right Actions */}
                                <div className="notice-banner-actions">
                                    <button
                                        className="notice-view-all-btn"
                                        onClick={() => setIsModalOpen(true)}
                                    >
                                        <span>{t('notices.view_all')}</span>
                                        <ChevronRight size={13} />
                                    </button>

                                    <button
                                        className="notice-dismiss-btn"
                                        onClick={handleDismiss}
                                        aria-label={isMl ? "അറിയിപ്പ് ബാർ മാറ്റുക" : "Dismiss notice bar"}
                                        title={isMl ? "മാറ്റുക" : "Dismiss"}
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </aside>

            {/* Reopen Floating Notice Bell Pill if dismissed */}
            {isDismissed && (
                <button
                    className="reopen-notice-bell-btn"
                    onClick={() => setIsModalOpen(true)}
                    title={t('notices.modal_title')}
                    aria-label="Open Temple Notice Board"
                >
                    <Bell size={15} />
                    <span className="bell-badge-count">{TEMPLE_NOTICES.length}</span>
                    <span className="reopen-label">{t('notices.short_label')}</span>
                </button>
            )}

            {/* Notice Board Full Modal */}
            <NoticeModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                notices={TEMPLE_NOTICES}
            />
        </>
    );
};

export default NoticeBanner;
