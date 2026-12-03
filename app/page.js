'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { MapPin, CheckCircle, Volume2, VolumeX, Loader2, AlertCircle, Minus, Plus, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Marcellus, Great_Vibes, Cormorant_Garamond } from 'next/font/google';

// Font definitions
const marcellus = Marcellus({ weight: '400', subsets: ['latin'] });
const greatVibes = Great_Vibes({ weight: '400', subsets: ['latin'] });
const cormorant = Cormorant_Garamond({ weight: ['400', '500', '600', '700'], subsets: ['latin'] });

const INVITATION_DATA = {
  couple: {
    groom: {
      name: "Ramesh Babu Palnati",
      shortName: "Ramesh",
      parents: "Mr. Naga Venkata Surya Vara Prasad Rao Palnati (late) & Mrs. Padma Palnati",
      image: "/assets/groom.jpg"
    },
    bride: {
      name: "Jhansi Devi Mallisetty",
      shortName: "Jhansi",
      parents: "Mr. Satyanarayana Mallisetty (late) & Mrs. Samrajyam Mallisetty",
      image: "/assets/bride.jpg"
    }
  },
  weddingDate: "2026-12-18T20:04:00",
  events: [
    {
      id: "pelli-kuthuru",
      title: "Pelli Kuthuru",
      date: "Wednesday, 16th December 2026",
      time: "Morning",
      venue: "Manyatha Arcade",
      mapUrl: "https://maps.app.goo.gl/5f8o9aWzrDU6vh8H9",
      align: "right",
      topPct: "6%"
    },
    {
      id: "haldi",
      title: "Haldi",
      date: "Wednesday, 16th December 2026",
      time: "Afternoon",
      venue: "Manyatha Arcade",
      dressCode: "Yellow",
      mapUrl: "https://maps.app.goo.gl/5f8o9aWzrDU6vh8H9",
      align: "left",
      topPct: "31%"
    },
    {
      id: "mehandi-sangeeth",
      title: "Mehandi & Sangeeth",
      date: "Thursday, 17th December 2026",
      time: "",
      venue: "Manyatha Arcade",
      mapUrl: "https://maps.app.goo.gl/5f8o9aWzrDU6vh8H9",
      align: "right",
      topPct: "56%"
    },
    {
      id: "wedding",
      title: "Wedding Day",
      date: "Friday, 18th December 2026",
      time: "08:04 PM",
      venue: "Padmavathi Parinaya Kalyana Vedika",
      mapUrl: "https://share.google/0ZVxJKoMQRk4mo8zT",
      align: "left",
      topPct: "81%"
    }
  ],
  galleryImages: [
    "photo-1.png",
    "photo-2.png",
    "photo-3.jpg",
    "photo-4.jpg"
  ]
};

const CEREMONY_OPTIONS = [
  "Pelli Kuthuru",
  "Haldi",
  "Mehandi & Sangeeth",
  "Wedding Day"
];

// Floral wreath photo frame: round photo inside watercolour flowers and gold rings (public/assets/blossom-wreath.webp).
function FloralWreathFrame({ src, alt }) {
  return (
    <motion.div
      className="relative w-full max-w-[310px] aspect-square mx-auto"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
    >
      <div className="absolute inset-[15%] rounded-full overflow-hidden bg-white">
        <img src={src} alt={alt} className="w-full h-full object-cover object-center" />
      </div>
      <img src="/assets/blossom-wreath.webp" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />
    </motion.div>
  );
}

// Footprints for the Wedding Journey: a winding walk from the top of the section to the last event.
// Coordinates are in a 400 x 1400 box (the timeline's aspect ratio). The path swings in wide S-curves,
// running straight down at each turn (beside an event picture) and crossing over between events.
// turns sit level with each event (events are evenly spaced 25% apart: 6%, 31%, 56%, 81% plus half their height)
const JOURNEY_TURNS = [[200, 20], [112, 175], [288, 525], [112, 875], [288, 1225]]; // the walk ends at the Wedding Day picture
const JOURNEY_STEPS = (() => {
  const pts = [];
  for (let i = 0; i < JOURNEY_TURNS.length - 1; i++) {
    const [x0, y0] = JOURNEY_TURNS[i], [x1, y1] = JOURNEY_TURNS[i + 1], ym = (y0 + y1) / 2;
    // cubic with vertical tangents at both ends: P0, (x0, ym), (x1, ym), P1
    for (let t = 0; t < 1; t += 0.005) {
      const u = 1 - t, b0 = u * u * u, b1 = 3 * u * u * t, b2 = 3 * u * t * t, b3 = t * t * t;
      pts.push([b0 * x0 + b1 * x0 + b2 * x1 + b3 * x1, b0 * y0 + b1 * ym + b2 * ym + b3 * y1]);
    }
  }
  pts.push(JOURNEY_TURNS[JOURNEY_TURNS.length - 1]);
  // stride about one foot long, feet close to the line, like a real walk
  const STEP = 24, SIDE = 6, steps = [];
  // start standing: both feet side by side, pointing down the path
  {
    const [x0, y0] = pts[0], [x1, y1] = pts[3];
    const ang = Math.atan2(y1 - y0, x1 - x0), rot = Math.round((ang * 180) / Math.PI - 90);
    for (const side of [-1, 1]) steps.push({ x: Math.round((x0 + Math.cos(ang + Math.PI / 2) * SIDE * side) * 10) / 10, y: Math.round((y0 + Math.sin(ang + Math.PI / 2) * SIDE * side) * 10) / 10, rot, left: side < 0 });
  }
  let acc = 0, n = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    acc += Math.hypot(x1 - x0, y1 - y0);
    if (acc >= STEP) {
      acc = 0;
      const ang = Math.atan2(y1 - y0, x1 - x0);
      const side = n % 2 ? 1 : -1; // alternate right / left foot
      steps.push({
        // rounded so the server and browser render identical numbers
        x: Math.round((x1 + Math.cos(ang + Math.PI / 2) * SIDE * side) * 10) / 10,
        y: Math.round((y1 + Math.sin(ang + Math.PI / 2) * SIDE * side) * 10) / 10,
        rot: Math.round((ang * 180) / Math.PI - 90), // the artwork's toes point down
        left: side < 0,
      });
      n++;
    }
  }
  return steps;
})();

function JourneyFootprints({ progress }) {
  const [shown, setShown] = useState(0);
  useMotionValueEvent(progress, 'change', (v) => {
    const next = Math.round(Math.min(1, Math.max(0, v)) * JOURNEY_STEPS.length);
    setShown((cur) => (cur === next ? cur : next));
  });
  return (
    <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
      {JOURNEY_STEPS.map((s, i) => (
        <img
          key={i}
          // drawn toes-down, so footprint-right.png is the walker's left foot (big toe on the inside)
          src={s.left ? '/assets/footprint-right.png' : '/assets/footprint-left.png'}
          alt=""
          className="absolute w-[2.6%] h-auto transition-opacity duration-300 ease-out"
          style={{
            left: `${(s.x / 4).toFixed(2)}%`,
            top: `${(s.y / 14).toFixed(2)}%`,
            transform: `translate(-50%, -50%) rotate(${s.rot}deg)`,
            opacity: i < shown ? 0.85 : 0,
            transitionDelay: s.left ? '0ms' : '40ms',
          }}
        />
      ))}
    </div>
  );
}

function TimelineEventItem({ evt, idx }) {
  const itemRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "center center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 0.6], [40, 0]);

  const isAlignRight = evt.align === 'right';
  const eventImage = INVITATION_DATA.galleryImages[idx % INVITATION_DATA.galleryImages.length];

  return (
    <motion.div 
      ref={itemRef}
      style={{ opacity, scale, y, top: evt.topPct}}
      className={`absolute w-full z-20 flex items-center ${isAlignRight ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`w-[50%] flex items-center justify-center ${isAlignRight ? 'pr-3' : 'pl-3'}`}>
        <img 
          src={`/assets/${eventImage}`} 
          alt={evt.title} 
          className="w-50 h-50 sm:w-50 sm:h-50 object-contain drop-shadow-lg hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=300&q=80`;
          }}
        />
      </div>

      <div className={`w-[50%] text-center ${isAlignRight ? 'text-left pl-1' : 'text-right pr-1'}`}>
        <h2 className={`${marcellus.className} text-[1.2rem] sm:text-sm text-[#76181C] tracking-[0.01em] font-medium`}>{evt.title}</h2>
        <p className={`${cormorant.className} text-[1rem] text-gray-800 font-bold`}>{evt.date}{evt.time ? ` · ${evt.time}` : ""}</p>
        <p className={`${cormorant.className} text-[0.85rem] text-gray-700 font-medium leading-snug`}>{evt.venue}</p>

        {evt.dressCode && (
          <p className={`${marcellus.className} text-[0.55rem] text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-full w-max ${isAlignRight ? '' : 'ml-auto'} uppercase tracking-[0.1em] mt-0.5`}>
            Theme: {evt.dressCode}
          </p>
        )}

        <a 
          href={evt.mapUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className={`${marcellus.className} inline-flex items-center gap-1 mt-1 text-[#76181C] text-[0.55rem] tracking-[0.12em] uppercase font-medium border border-[#76181C] rounded-full px-2.5 py-0.5 hover:bg-[#76181C] hover:text-white transition shadow-sm`}
        >
          <MapPin className="w-2.5 h-2.5" /> Map
        </a>
      </div>
    </motion.div>
  );
}

export default function WeddingInvitation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const heroVideoRef = useRef(null);
  const templeVideoRef = useRef(null);
  const exitVideoRef = useRef(null);
  const exitInViewRef = useRef(false);
  const formRef = useRef(null);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [attendingStatus, setAttendingStatus] = useState('');
  const [selectedCeremonies, setSelectedCeremonies] = useState({});
  const [checkboxError, setCheckboxError] = useState(false);
  const [guestCount, setGuestCount] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end start"]
  });

  const walkProgress = useTransform(scrollYProgress, [0.12, 0.72], [0, 1]);

  useEffect(() => {
    const target = new Date(INVITATION_DATA.weddingDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => console.log("Audio play error:", err));
    }

    [heroVideoRef, templeVideoRef].forEach((ref) => {
      if (ref.current) {
        ref.current.play().catch((err) => console.log("Video play error:", err));
      }
    });

    // iPhone Safari only lets a page start a video that was first played during a tap.
    // Unlock the closing scene now (play + immediate pause at 0) so it can start by itself later.
    const exit = exitVideoRef.current;
    if (exit) {
      exit.muted = true;
      exit.play().then(() => {
        if (!exitInViewRef.current) { exit.pause(); exit.currentTime = 0; }
      }).catch(() => {});
    }
  };

  // Closing scene plays once, when it scrolls into view, and then rests on its last frame.
  useEffect(() => {
    const video = exitVideoRef.current;
    if (!video) return;
    video.muted = true;
    video.setAttribute('muted', '');
    const tryPlay = () => {
      if (exitInViewRef.current && video.paused && !video.ended) video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      exitInViewRef.current = entry.isIntersecting;
      tryPlay();
    }, { threshold: 0.25 });
    observer.observe(video);
    // Fallback: if the browser still refused, start it on the guest's next touch or scroll.
    const events = ['touchend', 'click', 'scroll'];
    events.forEach((e) => window.addEventListener(e, tryPlay, { passive: true }));
    return () => {
      observer.disconnect();
      events.forEach((e) => window.removeEventListener(e, tryPlay));
    };
  }, []);

  const handleCheckboxChange = (ceremony) => {
    setSelectedCeremonies(prev => {
      const updated = { ...prev, [ceremony]: !prev[ceremony] };
      if (Object.values(updated).some(val => val)) {
        setCheckboxError(false);
      }
      return updated;
    });
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();

    if (attendingStatus === 'yes') {
      const hasSelectedOne = Object.values(selectedCeremonies).some(val => val);
      if (!hasSelectedOne) {
        setCheckboxError(true);
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const formElement = formRef.current;
      const formData = new FormData(formElement);
      
      const urlEncodedData = new URLSearchParams();
      for (const [key, value] of formData.entries()) {
        urlEncodedData.append(key, value);
      }

      await fetch(formElement.action, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: urlEncodedData.toString(),
      });

      setIsSubmitting(false);
      setSubmitted(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    } catch (error) {
      console.error("RSVP submission error:", error);
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className={`min-h-screen bg-[#FDFBF2] text-[#3D2E24] ${cormorant.className} selection:bg-amber-100 selection:text-amber-900 relative`}>

      <audio ref={audioRef} src="/wedding-music.mp3" loop />

      {isOpen && (
        <button
          onClick={toggleAudio}
          className="fixed bottom-6 right-6 z-40 p-3 bg-[#671418] text-amber-100 rounded-full shadow-2xl border border-amber-300 hover:scale-110 transition-transform"
          aria-label="Toggle Audio"
        >
          {isPlaying ? <Volume2 className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5 opacity-70" />}
        </button>
      )}

      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed top-0 inset-x-0 h-[100lvh] z-50 flex flex-col items-center justify-start p-6 text-center overflow-hidden bg-[linear-gradient(to_bottom,#F2F2F1_0%,#EFE6E6_22%,#EEDFE0_45%,#EFE5E5_70%,#F3EFEE_100%)]"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[52lvh] bg-cover bg-[position:center_25%] bg-no-repeat pointer-events-none"
              style={{ backgroundImage: "url('/assets/entry-scene.webp')" }}
            />
            <div className="relative z-10 w-full max-w-sm flex flex-col items-center justify-center space-y-1.5 pt-[13svh] [text-shadow:0_0_6px_#F0E4E4,0_0_14px_#F0E4E4]">
              <p className={`${marcellus.className} tracking-[0.14em] uppercase text-[0.72rem] text-[#76181C] font-medium`}>
                THE WEDDING OF
              </p>

              <div className="space-y-0.5 text-[#76181C] py-0.5">
                <h1 className={`${greatVibes.className} text-[2.75rem] sm:text-6xl text-[#76181C] leading-[1.1]`}>
                  {INVITATION_DATA.couple.bride.shortName}
                </h1>
                <p className={`${greatVibes.className} text-2xl text-[#76181C] my-0 leading-tight`}>&</p>
                <h1 className={`${greatVibes.className} text-[2.75rem] sm:text-6xl text-[#76181C] leading-[1.1]`}>
                  {INVITATION_DATA.couple.groom.shortName}
                </h1>
              </div>

              <p className={`${marcellus.className} tracking-[0.14em] uppercase text-[0.72rem] text-[#76181C] font-medium pt-0.5`}>
                18 DECEMBER 2026
              </p>

              <p className={`${cormorant.className} text-xs tracking-[0.08em] uppercase text-[#76181C]/90 font-medium max-w-[240px] leading-tight`}>
                Padmavathi Parinaya Kalyana Vedika
              </p>

              <div className="pt-3">
                <button
                  onClick={handleOpenInvitation}
                  className={`${marcellus.className} px-7 py-2.5 bg-[#671418] hover:bg-[#76181C] text-[#FFFDF9] text-[0.72rem] tracking-[0.14em] uppercase font-medium rounded-md border-2 border-amber-400/80 shadow-md hover:scale-105 transition-transform`}
                >
                  OPEN INVITATION
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-md mx-auto min-h-screen bg-[#FDFBF2] shadow-2xl border-x border-amber-200/50">

        <section className="relative h-[100lvh] flex flex-col items-center justify-start p-6 text-center overflow-hidden bg-[linear-gradient(to_bottom,#F2F2F1_0%,#EFE6E6_22%,#EEDFE0_45%,#EFE5E5_70%,#F3EFEE_100%)]">
          {/* Full-bleed like the entry screen; 100lvh so it also fills behind Safari's floating toolbar. Opaque MP4 with the page gradient baked in (no transparent video: it flickers/flashes on phones). */}
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            poster="/assets/hero-temple-poster.jpg"
            className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 h-full w-full max-w-[56.25lvh] object-cover object-bottom z-0 pointer-events-none"
            src="/assets/hero-temple-bg.mp4"
          />

          <div className="relative z-10 w-full flex flex-col items-center justify-center space-y-2.5 pt-[21svh]">
            <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium`}>
              || Shree Ganeshay Namah ||
            </p>

            <div className="space-y-0 text-[#76181C] py-1">
              <h1 className={`${greatVibes.className} text-6xl text-[#76181C]`}>
                {INVITATION_DATA.couple.bride.shortName}
              </h1>
              <p className={`${greatVibes.className} text-3xl text-[#76181C] my-0`}>&</p>
              <h1 className={`${greatVibes.className} text-6xl text-[#76181C]`}>
                {INVITATION_DATA.couple.groom.shortName}
              </h1>
            </div>

            <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium pt-1`}>
              Friday, December 18, 2026
            </p>

            <p className={`${cormorant.className} text-xs tracking-[0.08em] uppercase text-[#76181C]/90 font-medium max-w-[260px] leading-relaxed`}>
               Padmavathi Parinaya Kalyana Vedika
            </p>
          </div>
        </section>

        <section className="relative py-14 px-8 text-center shadow-inner overflow-hidden">
          <video
            ref={templeVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
            src="/assets/temple-scenery.mp4"
          />

          <div className="relative z-10 space-y-1 pt-2">
            <h2 className={`${marcellus.className} text-3xl text-[#76181C] tracking-[0.01em]`}>The Couple</h2>
            <p className={`${cormorant.className} text-sm text-[#76181C]/80 italic`}>
              Two families, many blessings, one timeless celebration.
            </p>
          </div>

          <div className="relative z-10 pt-6 pb-4 px-4">
            <FloralWreathFrame src={INVITATION_DATA.couple.bride.image} alt={INVITATION_DATA.couple.bride.name} />

            <div className="mt-3 space-y-1">
              <h3 className={`${greatVibes.className} text-3xl text-[#76181C]`}>{INVITATION_DATA.couple.bride.name}</h3>
              {INVITATION_DATA.couple.bride.parents && (<>
                <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium pt-1`}>DAUGHTER OF</p>
                <p className={`${cormorant.className} text-sm text-gray-800 font-medium leading-snug`}>{INVITATION_DATA.couple.bride.parents.split(" & ").map((line, i) => (<React.Fragment key={i}>{i > 0 && <span className="block">&amp;</span>}<span className="block">{line.replace(/ (\S+ \(late\))$/, "\u00a0$1").replace(/ \(late\)$/, "\u00a0(late)")}</span></React.Fragment>))}</p>
              </>)}
            </div>
          </div>

          <div className="relative z-10 w-full my-3 flex justify-center">
            <img src="/assets/gold-divider.png" alt="Divider" className="w-64 max-w-full h-auto opacity-90" />
          </div>

          <div className="relative z-10 pt-2 pb-4 px-4">
            <FloralWreathFrame src={INVITATION_DATA.couple.groom.image} alt={INVITATION_DATA.couple.groom.name} />

            <div className="mt-3 space-y-1">
              <h3 className={`${greatVibes.className} text-3xl text-[#76181C]`}>{INVITATION_DATA.couple.groom.name}</h3>
              {INVITATION_DATA.couple.groom.parents && (<>
                <p className={`${marcellus.className} tracking-[0.14em] text-[0.72rem] uppercase text-[#76181C] font-medium pt-1`}>SON OF</p>
                <p className={`${cormorant.className} text-sm text-gray-800 font-medium leading-snug`}>{INVITATION_DATA.couple.groom.parents.split(" & ").map((line, i) => (<React.Fragment key={i}>{i > 0 && <span className="block">&amp;</span>}<span className="block">{line.replace(/ (\S+ \(late\))$/, "\u00a0$1").replace(/ \(late\)$/, "\u00a0(late)")}</span></React.Fragment>))}</p>
              </>)}
            </div>
          </div>
        </section>

        <section 
          className="relative w-full aspect-[2.1/1] bg-cover bg-center bg-no-repeat overflow-hidden shadow-md"
          style={{ backgroundImage: "url('/assets/countdown-wall.jpg')" }}
        >
          <div className="absolute top-[50%] inset-x-[7.5%] bottom-[20%] grid grid-cols-4 items-center text-center">
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.days).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
            </div>
            <div className="flex items-center justify-center">
              <span className={`${marcellus.className} text-2xl sm:text-3xl text-[#6D3412] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]`}>
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>
        </section>

        <section 
          ref={timelineRef}
          className="relative pt-6 px-3 shadow-inner overflow-hidden flex flex-col"
          style={{ backgroundColor: '#fbebb3' }}
        >
          <div className="absolute inset-0 z-0 flex flex-col w-full h-full pointer-events-none">
            <div className="w-full h-1/3 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/journey-bg.jpg')" }} />
            <div className="w-full h-1/3 bg-cover bg-center bg-no-repeat scale-y-[-1]" style={{ backgroundImage: "url('/assets/journey-bg.jpg')" }} />
            <div className="w-full h-1/3 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/assets/journey-bg.jpg')" }} />
          </div>

          <div className="absolute top-0 inset-x-0 w-full h-8 bg-repeat-x bg-contain z-20 pointer-events-none" style={{ backgroundImage: "url('/assets/kalyana-mandapam/gallery-toranam.png')" }} />
          <motion.img 
            initial={{ y: 20, opacity: 0.8 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/assets/kalyana-mandapam/gallery-parasol.png" 
            alt="" 
            aria-hidden="true"
            className="absolute -right-6 top-10 w-28 sm:w-36 h-auto pointer-events-none z-20 opacity-85 rotate-1 drop-shadow-md"
          />
          <motion.img 
            initial={{ y: 20, opacity: 0.8 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/assets/kalyana-mandapam/gallery-parasol.png" 
            alt="" 
            aria-hidden="true"
            className="absolute -left-6 top-10 w-28 sm:w-36 h-auto pointer-events-none z-20 opacity-85 rotate-70 drop-shadow-md"
          />
          <div className="text-center space-y-1 relative z-20 pt-32 mb-4">
            <h2 className={`${greatVibes.className} text-5xl text-[#76181C]`}>The Wedding Journey</h2>
            <p className={`${cormorant.className} text-sm text-[#76181C]/80 italic`}>
              Walk with us, function to function, to the sacred hour.
            </p>
          </div>

          <div className="relative w-full aspect-[400/1400] max-w-md mx-auto z-10">
            <JourneyFootprints progress={walkProgress} />

            {INVITATION_DATA.events.map((evt, idx) => (
              <TimelineEventItem key={evt.id} evt={evt} idx={idx} />
            ))}
          </div>
        </section>

        <section 
          className="relative py-14 shadow-inner overflow-hidden"
          style={{ 
            backgroundColor: '#fbebb3',
            backgroundImage: "url('/assets/rsvp.jpg')",
          }}
        >
          <div className="relative z-10 mx-auto w-full max-w-sm px-5">
            <div className="text-center space-y-2 mb-6">
              <h2 className={`${greatVibes.className} text-[2.6rem] leading-tight text-[#76181C]`}>Bless Us With Your Presence</h2>
              <p className={`${cormorant.className} text-base text-[#5A4636] italic leading-snug`}>Please let us know if you can join us, so we can reserve your place.</p>
            </div>

            <div className="rounded-2xl bg-[#FFFCF7]/85 backdrop-blur-sm border border-[#E7D3B8] shadow-[0_10px_30px_rgba(118,24,28,0.10)] p-5">
            {submitted ? (
              <div className={`${cormorant.className} text-center py-6 space-y-2`}>
                <CheckCircle className="w-10 h-10 mx-auto text-[#76181C]" />
                <p className={`${greatVibes.className} text-3xl text-[#76181C]`}>Thank you!</p>
                <p className="text-base text-[#5A4636]">Your response has been received. We look forward to celebrating with you.</p>
              </div>
            ) : (
              <form
                ref={formRef}
                action="https://docs.google.com/forms/d/e/1FAIpQLSeSVtc6uAxQaw2MOVCeOrZlA-IxqZWl-5dffp17LSw_AIs1YA/formResponse"
                onSubmit={handleRsvpSubmit}
                className="space-y-5 text-left"
              >
                <div>
                  <label htmlFor="rsvp-name" className={`${marcellus.className} block text-[0.66rem] tracking-[0.16em] uppercase text-[#76181C]/80 mb-2`}>Your name</label>
                  <input id="rsvp-name" type="text" name="entry.1405437147" required autoComplete="name" placeholder="Full name" className={`${cormorant.className} w-full px-4 py-3 bg-white/90 rounded-xl border border-[#E7D3B8] text-base text-[#3D2E24] placeholder:text-[#3D2E24]/40 focus:outline-none focus:border-[#76181C]/60 focus:ring-2 focus:ring-[#76181C]/15 transition`} />
                </div>

                <fieldset>
                  <legend className={`${marcellus.className} block text-[0.66rem] tracking-[0.16em] uppercase text-[#76181C]/80 mb-2`}>Will you attend?</legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { key: 'yes', value: 'With joy, I/We will be there', title: 'Joyfully accept' },
                      { key: 'no', value: 'With regret, I/We cannot', title: 'Regretfully decline' },
                    ].map((opt) => {
                      const on = attendingStatus === opt.key;
                      return (
                        <label key={opt.key} className={`${cormorant.className} relative flex items-center justify-center text-center min-h-[52px] px-3 rounded-xl border text-base cursor-pointer transition ${on ? 'bg-[#76181C] border-[#76181C] text-[#FFF8EC] shadow-md' : 'bg-white/90 border-[#E7D3B8] text-[#3D2E24] hover:border-[#76181C]/50'} has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#76181C]/30`}>
                          <input type="radio" name="entry.837843677" value={opt.value} checked={on} onChange={() => setAttendingStatus(opt.key)} required className="sr-only" />
                          {opt.title}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <AnimatePresence initial={false}>
                  {attendingStatus === 'yes' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-5 overflow-hidden"
                    >
                      <div>
                        <label htmlFor="rsvp-guests" className={`${marcellus.className} block text-[0.66rem] tracking-[0.16em] uppercase text-[#76181C]/80 mb-2`}>Number of guests (including you)</label>
                        <div className="flex items-center gap-3">
                          <button type="button" aria-label="Fewer guests" onClick={() => setGuestCount((n) => Math.max(1, n - 1))} className="w-11 h-11 rounded-full border border-[#E7D3B8] bg-white/90 text-[#76181C] flex items-center justify-center hover:border-[#76181C]/50 transition disabled:opacity-40" disabled={guestCount <= 1}>
                            <Minus className="w-4 h-4" />
                          </button>
                          <input id="rsvp-guests" type="number" inputMode="numeric" min="1" max="20" name="entry.1282873364" value={guestCount} onChange={(e) => setGuestCount(Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)))} className={`${marcellus.className} w-16 h-11 text-center text-lg text-[#76181C] bg-white/90 rounded-xl border border-[#E7D3B8] focus:outline-none focus:ring-2 focus:ring-[#76181C]/15 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none`} />
                          <button type="button" aria-label="More guests" onClick={() => setGuestCount((n) => Math.min(20, n + 1))} className="w-11 h-11 rounded-full border border-[#E7D3B8] bg-white/90 text-[#76181C] flex items-center justify-center hover:border-[#76181C]/50 transition">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <fieldset>
                        <legend className={`${marcellus.className} block text-[0.66rem] tracking-[0.16em] uppercase text-[#76181C]/80 mb-2`}>Which ceremonies will you attend?</legend>
                        <div className="flex flex-wrap gap-2">
                          {CEREMONY_OPTIONS.map((ceremony) => {
                            const on = !!selectedCeremonies[ceremony];
                            return (
                              <label key={ceremony} className={`${cormorant.className} inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-base cursor-pointer transition ${on ? 'bg-[#76181C] border-[#76181C] text-[#FFF8EC]' : 'bg-white/90 border-[#E7D3B8] text-[#3D2E24] hover:border-[#76181C]/50'} has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#76181C]/30`}>
                                <input type="checkbox" name="entry.1233983433" value={ceremony} checked={on} onChange={() => handleCheckboxChange(ceremony)} className="sr-only" />
                                {on && <Check className="w-3.5 h-3.5" />}
                                {ceremony}
                              </label>
                            );
                          })}
                        </div>
                        {checkboxError && (
                          <p className="flex items-center gap-1 text-[#B42318] text-sm mt-2">
                            <AlertCircle className="w-4 h-4" /> Please choose at least one ceremony.
                          </p>
                        )}
                      </fieldset>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label htmlFor="rsvp-wishes" className={`${marcellus.className} block text-[0.66rem] tracking-[0.16em] uppercase text-[#76181C]/80 mb-2`}>Blessings for the couple <span className="normal-case tracking-normal text-[#5A4636]/60">(optional)</span></label>
                  <textarea id="rsvp-wishes" name="entry.1884014554" rows="3" placeholder="Write a few words for Jhansi & Ramesh…" className={`${cormorant.className} w-full px-4 py-3 bg-white/90 rounded-xl border border-[#E7D3B8] text-base text-[#3D2E24] placeholder:text-[#3D2E24]/40 focus:outline-none focus:border-[#76181C]/60 focus:ring-2 focus:ring-[#76181C]/15 transition resize-none`}></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${marcellus.className} w-full min-h-[52px] bg-[#76181C] hover:bg-[#5E1216] text-[#FFF8EC] text-[0.8rem] tracking-[0.16em] uppercase rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-70`}
                >
                  {isSubmitting ? (<><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>) : 'Send RSVP'}
                </button>
              </form>
            )}
            </div>
          </div>
        </section>

        <footer 
          className="relative py-20 px-6 text-center overflow-hidden flex flex-col items-center justify-between min-h-[580px]"
        >
          <video
            ref={exitVideoRef}
            muted
            poster="/assets/exit-scene-poster.jpg"
            playsInline
            preload="auto"
            webkit-playsinline="true"
            x-webkit-airplay="allow"
            className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
            src="/assets/exit-scene.mp4"
          />
          <div className="w-full max-w-xs mx-auto space-y-3 relative z-10 pt-16">
            <div className="space-y-1">
              <p className={`${cormorant.className} text-base text-[#76181C] italic font-semibold`}>We await your gracious presence</p>
              <p className={`${greatVibes.className} text-4xl text-[#76181C]`}>and your blessings</p>
              <p className={`${cormorant.className} text-2xl text-[#76181C] font-bold pt-1`}>శుభమస్తు</p>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}