'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Ramabhadra, Mandali } from 'next/font/google';

// Traditional Telugu wedding patrika (shubhalekha), shown after the Wedding Journey.
// Laid out exactly like the 900×1640 design canvas, then scaled to the screen width.
const ramabhadra = Ramabhadra({ weight: '400', subsets: ['telugu', 'latin'] });
const mandali = Mandali({ weight: '400', subsets: ['telugu', 'latin'] });

const FULL_W = 900;
const FULL_H = 1640;
const PHONE_W = 600; // phones: lay out narrower so the card shrinks less and text stays readable
const MIN_FIT = 0.55; // a card line may shrink this far before it is allowed to wrap
const A = '/assets/patrika/';
const RB = ramabhadra.style.fontFamily;
const heading = { fontSize: 22, fontFamily: RB, fontWeight: 400, color: '#1a5c2a' };
const deg = { fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: '0.857em', color: '#1a5c2a' };
const num = { fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: '1.048em' };
const name = { fontSize: '2em', fontFamily: RB, fontWeight: 400, color: '#1a5c2a' };

const MOTIFS = [
  [355, 150, 210], [40, 430, 190], [670, 470, 190], [300, 720, 180],
  [610, 880, 180], [30, 1010, 180], [690, 1060, 180], [360, 1180, 170],
];

// One printed line of the card: kept on a single line like the card, shrunk only if it doesn't fit.
function Line({ children, style }) {
  const boxRef = useRef(null);
  const probeRef = useRef(null);
  const [f, setF] = useState(1);
  useLayoutEffect(() => {
    const box = boxRef.current;
    const probe = probeRef.current;
    if (!box || !probe) return;
    const measure = () => {
      const natural = probe.offsetWidth;
      const avail = box.clientWidth;
      setF(natural > avail ? Math.max(MIN_FIT, Math.floor((avail / natural) * 1000) / 1000) : 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    ro.observe(probe);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={boxRef} style={{ width: '100%', position: 'relative', ...style }}>
      <span ref={probeRef} aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, visibility: 'hidden', whiteSpace: 'nowrap', pointerEvents: 'none' }}>
        {children}
      </span>
      <span style={f > MIN_FIT ? { fontSize: `${f}em`, whiteSpace: 'nowrap' } : { fontSize: `${f}em`, textWrap: 'balance' }}>{children}</span>
    </div>
  );
}

export default function PatrikaSection() {
  const boxRef = useRef(null);
  const pageRef = useRef(null);
  const [boxW, setBoxW] = useState(402);
  const [pageH, setPageH] = useState(FULL_H);

  const narrow = boxW < 640;
  const W = narrow ? PHONE_W : FULL_W;
  const scale = Math.min(1, boxW / W);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const page = pageRef.current;
    if (!box || !page) return;
    const fit = () => { setBoxW(box.clientWidth); setPageH(page.offsetHeight); };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    ro.observe(page);
    return () => ro.disconnect();
  }, []);

  return (
    <section lang="te" className="patrika bg-[#f8efdc]">
      <style>{`.patrika b{font-family:${RB};font-weight:400}${narrow ? '.patrika .pg{-webkit-text-stroke:0.45px currentColor}' : ''}`}</style>
      <div ref={boxRef} className="mx-auto w-full max-w-[900px] overflow-hidden" style={{ height: pageH * scale }}>
        <div
          ref={pageRef}
          className={`${mandali.className} pg`}
          style={{
            width: W, height: narrow ? 'auto' : FULL_H, minHeight: narrow ? 0 : undefined, boxSizing: 'border-box', background: '#f8efdc', color: '#7a1f1f',
            position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column',
            transform: `scale(${scale})`, transformOrigin: 'top left',
          }}
        >
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {MOTIFS.map(([l, t, s]) => (
              <img key={`${l}-${t}`} src={`${A}motif.svg`} alt="" style={{ position: 'absolute', left: `${(l / FULL_W) * 100}%`, top: `${(t / FULL_H) * 100}%`, width: s, height: s }} />
            ))}
          </div>

          <div style={{ position: 'relative', flex: 'none', height: 140, zIndex: 0 }}>
            <img src={`${A}top-border.svg`} alt="" aria-hidden="true" style={{ display: 'block', width: 900, maxWidth: 'none', height: 175, marginLeft: (W - 900) / 2 }} />
          </div>

          <div style={{ position: 'relative', padding: narrow ? '0 18px' : '0 44px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: narrow ? '96px minmax(0, 1fr) 104px' : '130px minmax(0, 1fr) 140px', columnGap: narrow ? 8 : 14, rowGap: 8, width: '100%', alignItems: 'end', justifyItems: 'center' }}>
              <div style={{ fontSize: 17 }}>శ్రీరస్తు</div>
              <div style={{ fontSize: 17 }}>శుభమస్తు</div>
              <div style={{ fontSize: 17 }}>అవిఘ్నమస్తు</div>
              <img src={`${A}vinayaka.jpg`} alt="శ్రీ వినాయకుడు" style={{ width: narrow ? 92 : 118, height: narrow ? 121 : 155, objectFit: 'contain', mixBlendMode: 'multiply' }} />
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', alignSelf: 'stretch', justifyContent: 'space-between', gap: 6, paddingBottom: 4, width: '100%' }}>
                <div style={{ fontSize: 17.5, lineHeight: 1.7, width: '100%' }}>
                  <Line>శ్లో॥ శ్రీరామపత్నీ జనకస్యపుత్రీ సీతాంగన సుందర కోమలాంగీ</Line>
                  <Line>భూగర్భజాతా భువనైకమాతా వధూవరాభ్యాం వరదాభవంతు ॥</Line>
                </div>
                <h2 style={{ margin: 0, fontSize: narrow ? 30 : 38, fontFamily: RB, fontWeight: 400, lineHeight: 1.35, color: '#1a5c2a' }}>
                  మల్లిశెట్టి వారి వివాహ ఆహ్వాన శుభపత్రిక
                </h2>
              </div>
              <img src={`${A}sitarama.webp`} alt="శ్రీ సీతారాముల పట్టాభిషేకం" style={{ width: narrow ? 104 : 138, height: narrow ? 140 : 185, objectFit: 'contain' }} />
            </div>

            <div style={{ marginTop: 14, fontSize: 18 }}>నా సోదరి</div>
            <Line style={{ marginTop: 4, fontSize: 21, lineHeight: 1.5 }}>
              వధువు : చి॥ల॥సౌ॥ <span style={name}>ఝాన్సీ దేవి</span> <b style={deg}>M.S (UK)</b> కు
            </Line>
            <Line style={{ marginTop: 4, fontSize: 21, lineHeight: 1.6 }}>
              ( <b>శ్రీ మల్లిశెట్టి సత్యనారాయణ</b> (లేటు) – <b>శ్రీమతి సామ్రాజ్యం</b> గార్ల ఏకైక కుమార్తె )
            </Line>

            <Line style={{ marginTop: 20, fontSize: 21, lineHeight: 1.5 }}>
              వరుడు : చి॥ <span style={name}>రమేష్ బాబు</span> <b style={deg}>M.S (Aus)</b> ని
            </Line>
            <Line style={{ marginTop: 4, fontSize: 21, lineHeight: 1.6 }}>( కృష్ణా జిల్లా, బాపులపాడు (మం), హనుమాన్ జంక్షన్ వాస్తవ్యులు</Line>
            <Line style={{ fontSize: 21, lineHeight: 1.6 }}>
              <b>శ్రీ పల్నాటి నాగవెంకట సూర్యవరప్రసాదరావు</b> (లేటు) – <b>శ్రీమతి పద్మ</b> గార్ల జ్యేష్ఠ కుమారుడు )
            </Line>
            <Line style={{ fontSize: 21, lineHeight: 1.6 }}>యిచ్చి వివాహము జరిపించుటకు దైవజ్ఞులు సుముహూర్తము నిశ్చయించినారు.</Line>

            <div style={{ marginTop: 22, ...heading }}>✤ సుముహూర్తము ✤</div>
            <div style={{ marginTop: 4, fontSize: 21, lineHeight: 1.7, width: '100%' }}>
              <Line>స్వస్తిశ్రీ చాంద్రమానేన శ్రీ పరాభవ నామ సంవత్సర మార్గశిర మాస శుద్ధ నవమి</Line>
              <Line>(తత్కాల దశమి) శుక్రవారం అనగా తేది. <b style={num}>18-12-2026</b> రాత్రి గం. <b style={num}>8:04</b> ని॥లకు</Line>
              <Line>రేవతి నక్షత్రయుక్త కర్కాటక లగ్న పుష్కరాంశము నందు</Line>
            </div>

            <div style={{ marginTop: 22, ...heading }}>✤ కళ్యాణ వేదిక ✤</div>
            <Line style={{ marginTop: 2, fontSize: 21, lineHeight: 1.6 }}>
              <b style={{ fontSize: '1.048em' }}>పద్మావతి పరిణయం ఫంక్షన్ హాల్,</b> బందర్ రోడ్, పోరంకి
            </Line>

            <div style={{ marginTop: 22, ...heading }}>✤ విందు ✤</div>
            <Line style={{ marginTop: 2, fontSize: 21, lineHeight: 1.6 }}>
              తేది. <b style={num}>18-12-2026</b> శుక్రవారం రాత్రి <b style={num}>7:30</b> ని॥లకు
            </Line>

            <div style={{ marginTop: 22, ...heading }}>✤ విన్నపము ✤</div>
            <div style={{ marginTop: 2, fontSize: 21, lineHeight: 1.7, width: '100%' }}>
              <Line>కావున తామెల్లరూ సకుటుంబ బంధుమిత్ర సమేతముగా విచ్చేసి నూతన</Line>
              <Line>వధూవరులను ఆశీర్వదించి మా ఆతిథ్యము స్వీకరించి మమ్మానందింపజేయ ప్రార్థన.</Line>
            </div>

            <div style={{ marginTop: 22, fontSize: 18 }}>ఆహ్వానించువారు</div>
            <Line style={{ marginTop: 2, fontSize: 30, fontFamily: RB, fontWeight: 400, color: '#1a5c2a', lineHeight: 1.4 }}>
              మల్లిశెట్టి నాగదేవేంద్ర బాబు – శ్రీమతి అరవింద
            </Line>

            <div style={{ marginTop: 10, width: '100%', display: 'grid', gridTemplateColumns: narrow ? '64px minmax(0, 1fr) 64px' : '110px minmax(0, 1fr) 110px', gap: narrow ? 6 : 10, alignItems: 'center' }}>
              <img src={`${A}ornament-left.svg`} alt="" aria-hidden="true" style={{ width: narrow ? 64 : 110, height: narrow ? 82 : 140 }} />
              <div style={{ borderTop: '2px solid #7a1f1f', paddingTop: 10, fontSize: 20, lineHeight: 1.75 }}>
                <Line>పెదనాన్న-పెద్దమ్మ : మల్లిశెట్టి శ్రీనివాసరావు-శ్రీమతి రత్నకుమారి,</Line>
                <Line>బాబాయ్-చిన్నమ్మ : మల్లిశెట్టి సూర్యనారాయణ-శ్రీమతి నాగలక్ష్మి</Line>
                <Line>మరియు బంధుమిత్రుల అభినందనలతో...</Line>
              </div>
              <img src={`${A}ornament-right.svg`} alt="" aria-hidden="true" style={{ width: narrow ? 64 : 110, height: narrow ? 82 : 140 }} />
            </div>
          </div>

          <div style={{ marginTop: narrow ? 28 : 'auto', position: 'relative', flex: 'none' }}>
            <img src={`${A}bottom-border.svg`} alt="" aria-hidden="true" style={{ display: 'block', width: 900, maxWidth: 'none', height: 46, marginLeft: (W - 900) / 2 }} />
            <div style={{ background: '#f8efdc', display: 'flex', justifyContent: 'center', padding: '8px 0 10px', borderBottom: '10px solid #7a1f1f' }}>
              <img src={`${A}emblems.jpg`} alt="గరుడ, శంఖు, నామం, చక్రం, హనుమ" style={{ width: 320, height: 95, objectFit: 'contain', mixBlendMode: 'multiply' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
