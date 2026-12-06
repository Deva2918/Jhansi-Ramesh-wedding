'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { MapPin, Volume2, VolumeX, Loader2, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import PatrikaSection from './PatrikaSection';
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
      image: "/assets/groom-ramesh-7.jpg"
    },
    bride: {
      name: "Jhansi Devi Mallisetty",
      shortName: "Jhansi",
      parents: "Mr. Satyanarayana Mallisetty (late) & Mrs. Samrajyam Mallisetty",
      image: "/assets/bride-jhansi-15.jpg"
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

// Where guests' blessings are saved: a Google Form with three short-answer questions (name, side, message).
// Blessings go to the couple's Google Form (responses can be linked to a Google Sheet from the form's Responses tab).
const GREETINGS_FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSd4n8kBoHhBGH9eBatiEg3GJJx2Rm3e7LOP0iRg9FxED8DTUA/formResponse",
  fields: { name: "entry.1924952825", side: "entry.1571975411", message: "entry.491152793" },
  // the Google Form's multiple-choice options must be sent exactly as written there
  sideOptions: { "Bride's side": "Bride's side", "Groom's side": "Groom's Side" },
};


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

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [guestSide, setGuestSide] = useState('');
  const [errors, setErrors] = useState({});
  const [blessing, setBlessing] = useState('');
  const [senderName, setSenderName] = useState('');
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

  // Until "Open Invitation" is tapped the page underneath must not scroll (iPhone ignores overflow alone, so also block touch moves).
  useEffect(() => {
    if (isOpen) return;
    const html = document.documentElement, body = document.body;
    const prev = [html.style.overflow, body.style.overflow, html.style.overscrollBehavior];
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    window.scrollTo(0, 0);
    const block = (e) => e.preventDefault();
    window.addEventListener('touchmove', block, { passive: false });
    window.addEventListener('wheel', block, { passive: false });
    return () => {
      [html.style.overflow, body.style.overflow, html.style.overscrollBehavior] = prev;
      window.removeEventListener('touchmove', block);
      window.removeEventListener('wheel', block);
    };
  }, [isOpen]);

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
    }, { threshold: 0.6 }); // start only once the closing section is mostly on screen
    observer.observe(video);
    // Fallback: if the browser still refused, start it on the guest's next touch or scroll.
    const events = ['touchend', 'click', 'scroll'];
    events.forEach((e) => window.addEventListener(e, tryPlay, { passive: true }));
    return () => {
      observer.disconnect();
      events.forEach((e) => window.removeEventListener(e, tryPlay));
    };
  }, []);

  const handleBlessingSubmit = async (e) => {
    e.preventDefault();
    // every field is mandatory (spaces alone don't count)
    const missing = {
      message: !blessing.trim(),
      name: !senderName.trim(),
      side: !guestSide,
    };
    setErrors(missing);
    if (missing.message || missing.name || missing.side) {
      const first = missing.message ? 'blessing-message' : missing.name ? 'blessing-name' : 'blessing-side';
      document.getElementById(first)?.focus();
      return;
    }

    setIsSubmitting(true);
    const { action, fields, sideOptions } = GREETINGS_FORM;
    if (action) {
      try {
        const body = new URLSearchParams({
          [fields.name]: senderName.trim(),
          [fields.side]: sideOptions[guestSide] || guestSide,
          [fields.message]: blessing.trim(),
        });
        await fetch(action, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        });
      } catch (error) {
        console.error("Blessing submission error:", error);
      }
    }
    setIsSubmitting(false);
    setSubmitted(true);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 }, colors: ['#76181C', '#D4A64A', '#F3C6CF', '#FFF8EC'] });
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
            src="/assets/hero-temple-bg-v2.mp4"
          />

          <div className="relative z-10 w-full flex flex-col items-center justify-center space-y-3 pt-[25svh]">
            <p className={`${marcellus.className} tracking-[0.14em] text-[0.82rem] uppercase text-[#76181C] font-medium`}>
              || Shree Ganeshay Namah ||
            </p>

            <div className="space-y-0 text-[#76181C] py-1">
              <h1 className={`${greatVibes.className} text-[4.4rem] leading-[1.05] text-[#76181C]`}>
                {INVITATION_DATA.couple.bride.shortName}
              </h1>
              <p className={`${greatVibes.className} text-4xl text-[#76181C] my-0`}>&</p>
              <h1 className={`${greatVibes.className} text-[4.4rem] leading-[1.05] text-[#76181C]`}>
                {INVITATION_DATA.couple.groom.shortName}
              </h1>
            </div>

            <p className={`${marcellus.className} tracking-[0.14em] text-[0.82rem] uppercase text-[#76181C] font-medium pt-2`}>
              Friday, December 18, 2026 · 8:04 PM
            </p>

            <p className={`${cormorant.className} text-sm tracking-[0.08em] uppercase text-[#76181C]/90 font-medium max-w-[290px] leading-relaxed`}>
               Padmavathi Parinaya Kalyana Vedika, Poranki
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
              Two hearts, one promise, and both our families beside us.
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

        <section className="relative w-full overflow-hidden bg-[#6B1A1E] text-center px-4 pt-7 pb-8 shadow-md">
          {/* Original countdown panel: maroon band, gold borders, four temple-arch niches (no image). */}
          <svg aria-hidden="true" className="absolute top-0 inset-x-0 w-full h-3" preserveAspectRatio="none" viewBox="0 0 100 6"><rect width="100" height="2" fill="#C9973A" /><path d="M0,2 L2,6 L4,2 L6,6 L8,2 L10,6 L12,2 L14,6 L16,2 L18,6 L20,2 L22,6 L24,2 L26,6 L28,2 L30,6 L32,2 L34,6 L36,2 L38,6 L40,2 L42,6 L44,2 L46,6 L48,2 L50,6 L52,2 L54,6 L56,2 L58,6 L60,2 L62,6 L64,2 L66,6 L68,2 L70,6 L72,2 L74,6 L76,2 L78,6 L80,2 L82,6 L84,2 L86,6 L88,2 L90,6 L92,2 L94,6 L96,2 L98,6 L100,2Z" fill="#C9973A" opacity="0.85" /></svg>
          <svg aria-hidden="true" className="absolute bottom-0 inset-x-0 w-full h-3 rotate-180" preserveAspectRatio="none" viewBox="0 0 100 6"><rect width="100" height="2" fill="#C9973A" /><path d="M0,2 L2,6 L4,2 L6,6 L8,2 L10,6 L12,2 L14,6 L16,2 L18,6 L20,2 L22,6 L24,2 L26,6 L28,2 L30,6 L32,2 L34,6 L36,2 L38,6 L40,2 L42,6 L44,2 L46,6 L48,2 L50,6 L52,2 L54,6 L56,2 L58,6 L60,2 L62,6 L64,2 L66,6 L68,2 L70,6 L72,2 L74,6 L76,2 L78,6 L80,2 L82,6 L84,2 L86,6 L88,2 L90,6 L92,2 L94,6 L96,2 L98,6 L100,2Z" fill="#C9973A" opacity="0.85" /></svg>

          <p className={`${marcellus.className} tracking-[0.22em] uppercase text-[0.68rem] text-[#E9C77B]`}>Friday · 18 December 2026 · 8:04 PM</p>
          <h2 className={`${greatVibes.className} text-4xl text-[#F6E3B4] mt-1`}>Until the sacred moment</h2>

          <div className="mt-5 grid grid-cols-4 gap-2.5 max-w-sm mx-auto">
            {[['Days', timeLeft.days], ['Hours', timeLeft.hours], ['Minutes', timeLeft.minutes], ['Seconds', timeLeft.seconds]].map(([label, value]) => (
              <div key={label} className="relative aspect-[4/5.4]">
                <svg aria-hidden="true" viewBox="0 0 80 108" className="absolute inset-0 w-full h-full">
                  <path d="M4,106 V48 Q4,32 18,26 Q32,19 40,4 Q48,19 62,26 Q76,32 76,48 V106 Z" fill="#FBF1DC" stroke="#C9973A" strokeWidth="2.5" />
                  <path d="M10,100 V50 Q10,37 22,31 Q34,25 40,13 Q46,25 58,31 Q70,37 70,50 V100 Z" fill="none" stroke="#C9973A" strokeWidth="0.9" opacity="0.7" />
                  <circle cx="40" cy="4" r="2.6" fill="#C9973A" />
                </svg>
                <div className="absolute inset-x-0 top-[38%] flex flex-col items-center">
                  <span className={`${marcellus.className} text-[1.7rem] leading-none text-[#6B1A1E]`}>{String(value).padStart(2, '0')}</span>
                  <span className={`${marcellus.className} mt-1.5 tracking-[0.14em] uppercase text-[0.55rem] text-[#8A5A1E]`}>{label}</span>
                </div>
              </div>
            ))}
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
            <h2 className={`${greatVibes.className} text-5xl text-[#76181C]`}>Our Celebrations</h2>
            <p className={`${cormorant.className} text-sm text-[#76181C]/80 italic`}>
              From turmeric to the sacred knot, join us at every step.
            </p>
          </div>

          <div className="relative w-full aspect-[400/1400] max-w-md mx-auto z-10">
            <JourneyFootprints progress={walkProgress} />

            {INVITATION_DATA.events.map((evt, idx) => (
              <TimelineEventItem key={evt.id} evt={evt} idx={idx} />
            ))}
          </div>
        </section>

        <PatrikaSection />

        <section 
          className="relative py-14 shadow-inner overflow-hidden"
          style={{ 
            backgroundColor: '#fbebb3',
            backgroundImage: "url('/assets/rsvp.jpg')",
          }}
        >
          <div className="relative z-10 mx-auto w-full max-w-sm px-5">
            <div className="text-center space-y-2 mb-6">
              <h2 className={`${greatVibes.className} text-[2.6rem] leading-tight text-[#76181C]`}>Send Your Blessings</h2>
              <p className={`${cormorant.className} text-base text-[#5A4636] italic leading-snug`}>Leave a few words for Jhansi &amp; Ramesh to keep and read again.</p>
            </div>

            {/* A greeting card: cream paper, double gold border, a letter to the couple */}
            <div className="relative rounded-2xl bg-[#FFFCF7]/90 backdrop-blur-sm shadow-[0_10px_30px_rgba(118,24,28,0.12)] p-1.5 border border-[#D4A64A]/60">
              <div className="rounded-xl border border-[#D4A64A]/45 px-5 pt-5 pb-6">
              {submitted ? (
                <div className={`${cormorant.className} text-center py-8 space-y-3`}>
                  <Heart className="w-10 h-10 mx-auto text-[#76181C] fill-[#F3C6CF]" />
                  <p className={`${greatVibes.className} text-4xl text-[#76181C]`}>Thank you{senderName.trim() ? `, ${senderName.trim().split(' ')[0]}` : ''}!</p>
                  <p className="text-lg text-[#5A4636] leading-snug">Your blessings are on their way to Jhansi &amp; Ramesh.</p>
                </div>
              ) : (
                <form onSubmit={handleBlessingSubmit} noValidate className="text-left">
                  <img src="/assets/gold-divider.png" alt="" aria-hidden="true" className="w-40 mx-auto mb-3 opacity-90" />
                  <p className={`${greatVibes.className} text-[1.9rem] leading-none text-[#76181C] mb-2`}>Dear Jhansi &amp; Ramesh,</p>

                  <label htmlFor="blessing-message" className="sr-only">Your message</label>
                  <textarea
                    id="blessing-message"
                    required
                    rows="5"
                    maxLength={600}
                    value={blessing}
                    onChange={(e) => { setBlessing(e.target.value); if (errors.message) setErrors((x) => ({ ...x, message: false })); }}
                    aria-invalid={!!errors.message}
                    placeholder="Write your wishes here…"
                    className={`${cormorant.className} block w-full px-1 bg-transparent text-[1.15rem] leading-[2rem] text-[#3D2E24] placeholder:text-[#3D2E24]/40 placeholder:italic focus:outline-none resize-none bg-[length:100%_2rem] bg-[linear-gradient(to_bottom,transparent_calc(2rem-1px),rgba(212,166,74,0.45)_calc(2rem-1px))]`}
                  />
                  {errors.message && (
                    <p className={`${cormorant.className} text-[#B42318] text-base mt-1`}>Please write a few words for the couple.</p>
                  )}

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className={`${greatVibes.className} text-2xl text-[#76181C] shrink-0`}>With love,</span>
                    <label htmlFor="blessing-name" className="sr-only">Your name</label>
                    <input
                      id="blessing-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={senderName}
                      onChange={(e) => { setSenderName(e.target.value); if (errors.name) setErrors((x) => ({ ...x, name: false })); }}
                      aria-invalid={!!errors.name}
                      placeholder="your name"
                      className={`${cormorant.className} min-w-0 flex-1 px-1 py-1 bg-transparent border-b border-[#D4A64A]/70 text-[1.15rem] text-[#3D2E24] placeholder:text-[#3D2E24]/40 placeholder:italic focus:outline-none focus:border-[#76181C]`}
                    />
                  </div>
                  {errors.name && (
                    <p className={`${cormorant.className} text-[#B42318] text-base mt-1`}>Please add your name.</p>
                  )}

                  <fieldset className="mt-6">
                    <legend className={`${marcellus.className} block text-[0.66rem] tracking-[0.16em] uppercase text-[#76181C]/80 mb-2`}>I am from</legend>
                    <div id="blessing-side" tabIndex={-1} className="grid grid-cols-2 gap-2.5 focus:outline-none">
                      {[
                        { key: "Bride's side", who: 'Jhansi' },
                        { key: "Groom's side", who: 'Ramesh' },
                      ].map((opt) => {
                        const on = guestSide === opt.key;
                        return (
                          <label key={opt.key} className={`relative flex flex-col items-center justify-center text-center min-h-[60px] px-2 rounded-xl border cursor-pointer transition ${on ? 'bg-[#76181C] border-[#76181C] text-[#FFF8EC] shadow-md' : 'bg-white/90 border-[#E7D3B8] text-[#3D2E24] hover:border-[#76181C]/50'} has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#76181C]/30`}>
                            <input type="radio" name="guest-side" value={opt.key} checked={on} onChange={() => { setGuestSide(opt.key); setErrors((x) => ({ ...x, side: false })); }} className="sr-only" />
                            <span className={`${cormorant.className} text-[1.05rem] font-semibold leading-tight`}>{opt.key}</span>
                            <span className={`${greatVibes.className} text-xl leading-tight ${on ? 'text-[#F3C6CF]' : 'text-[#76181C]'}`}>{opt.who}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.side && (
                      <p className={`${cormorant.className} text-[#B42318] text-base mt-2`}>Please choose Bride’s side or Groom’s side.</p>
                    )}
                  </fieldset>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${marcellus.className} mt-6 w-full min-h-[52px] bg-[#76181C] hover:bg-[#5E1216] text-[#FFF8EC] text-[0.8rem] tracking-[0.16em] uppercase rounded-xl shadow-md transition flex items-center justify-center gap-2 disabled:opacity-70`}
                  >
                    {isSubmitting ? (<><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>) : (<><Heart className="w-4 h-4" /> Send blessings</>)}
                  </button>
                </form>
              )}
              </div>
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
              <p className={`${cormorant.className} text-base text-[#76181C] italic font-semibold`}>Come, celebrate with us</p>
              <p className={`${greatVibes.className} text-4xl text-[#76181C]`}>and bless the couple</p>
              <p className={`${cormorant.className} text-2xl text-[#76181C] font-bold pt-1`}>శుభమస్తు</p>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}