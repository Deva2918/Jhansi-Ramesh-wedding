'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Ramabhadra, Mandali } from 'next/font/google';

// Traditional Telugu wedding patrika (shubhalekha), shown after the Wedding Journey.
// Laid out exactly like the 900×1640 design canvas, then scaled to the screen width.
const ramabhadra = Ramabhadra({ weight: '400', subsets: ['telugu', 'latin'] });
const mandali = Mandali({ weight: '400', subsets: ['telugu', 'latin'] });

const W = 900;
const H = 1640;
const A = '/assets/patrika/';
const RB = ramabhadra.style.fontFamily;
const heading = { fontSize: 22, fontFamily: RB, fontWeight: 400, color: '#1a5c2a' };
const deg = { fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 18, color: '#1a5c2a' };
const num = { fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: 22 };
const name = { fontSize: 42, fontFamily: RB, fontWeight: 400, color: '#1a5c2a' };

const MOTIFS = [
  [355, 150, 210], [40, 430, 190], [670, 470, 190], [300, 720, 180],
  [610, 880, 180], [30, 1010, 180], [690, 1060, 180], [360, 1180, 170],
];

export default function PatrikaSection() {
  const boxRef = useRef(null);
  const [scale, setScale] = useState(0.45);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / W));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section lang="te" className="patrika bg-[#f8efdc]">
      <style>{`.patrika b{font-family:${RB};font-weight:400}`}</style>
      <div ref={boxRef} className="mx-auto w-full max-w-[900px] overflow-hidden" style={{ height: H * scale }}>
        <div
          className={mandali.className}
          style={{
            width: W, height: H, boxSizing: 'border-box', background: '#f8efdc', color: '#7a1f1f',
            position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column',
            transform: `scale(${scale})`, transformOrigin: 'top left',
          }}
        >
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {MOTIFS.map(([l, t, s]) => (
              <img key={`${l}-${t}`} src={`${A}motif.svg`} alt="" style={{ position: 'absolute', left: l, top: t, width: s, height: s }} />
            ))}
          </div>

          <div style={{ position: 'relative', flex: 'none', height: 140, zIndex: 0 }}>
            <img src={`${A}top-border.svg`} alt="" aria-hidden="true" style={{ display: 'block', width: 900, height: 175 }} />
          </div>

          <div style={{ position: 'relative', padding: '0 44px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '130px minmax(0, 1fr) 140px', gap: 14, width: '100%', alignItems: 'end' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 17 }}>శ్రీరస్తు</div>
                <img src={`${A}vinayaka.jpg`} alt="శ్రీ వినాయకుడు" style={{ width: 118, height: 155, objectFit: 'contain', mixBlendMode: 'multiply' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, paddingBottom: 4 }}>
                <div style={{ fontSize: 17 }}>శుభమస్తు</div>
                <p style={{ margin: '2px 0 0', fontSize: 17.5, lineHeight: 1.7 }}>
                  శ్లో॥ శ్రీరామపత్నీ జనకస్యపుత్రీ సీతాంగన సుందర కోమలాంగీ<br />భూగర్భజాతా భువనైకమాతా వధూవరాభ్యాం వరదాభవంతు ॥
                </p>
                <h2 style={{ margin: '8px 0 0', fontSize: 38, fontFamily: RB, fontWeight: 400, lineHeight: 1.35, color: '#1a5c2a' }}>
                  మల్లిశెట్టి వారి వివాహ ఆహ్వాన శుభపత్రిక
                </h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ fontSize: 17 }}>అవిఘ్నమస్తు</div>
                <img src={`${A}sitarama.webp`} alt="శ్రీ సీతారాముల పట్టాభిషేకం" style={{ width: 138, height: 185, objectFit: 'contain' }} />
              </div>
            </div>

            <div style={{ marginTop: 14, fontSize: 18 }}>నా సోదరి</div>
            <div style={{ marginTop: 4, fontSize: 21, lineHeight: 1.5 }}>
              వధువు : చి॥ల॥సౌ॥ <span style={name}>ఝాన్సీ దేవి</span> <b style={deg}>M.S (UK)</b> కు
            </div>
            <div style={{ marginTop: 4, fontSize: 21, lineHeight: 1.6 }}>
              ( <b>శ్రీ మల్లిశెట్టి సత్యనారాయణ</b> (లేటు) – <b>శ్రీమతి సామ్రాజ్యం</b> గార్ల ఏకైక కుమార్తె )
            </div>

            <div style={{ marginTop: 20, fontSize: 21, lineHeight: 1.5 }}>
              వరుడు : చి॥ <span style={name}>రమేష్ బాబు</span> <b style={deg}>M.S (Aus)</b> ని
            </div>
            <div style={{ marginTop: 4, fontSize: 21, lineHeight: 1.6 }}>( కృష్ణా జిల్లా, బాపులపాడు (మం), హనుమాన్ జంక్షన్ వాస్తవ్యులు</div>
            <div style={{ fontSize: 21, lineHeight: 1.6 }}>
              <b>శ్రీ పల్నాటి నాగవెంకట సూర్యవరప్రసాదరావు</b> (లేటు) – <b>శ్రీమతి పద్మ</b> గార్ల జ్యేష్ఠ కుమారుడు )
            </div>
            <div style={{ fontSize: 21, lineHeight: 1.6 }}>యిచ్చి వివాహము జరిపించుటకు దైవజ్ఞులు సుముహూర్తము నిశ్చయించినారు.</div>

            <div style={{ marginTop: 22, ...heading }}>✤ సుముహూర్తము ✤</div>
            <div style={{ marginTop: 4, fontSize: 21, lineHeight: 1.7 }}>
              స్వస్తిశ్రీ చాంద్రమానేన శ్రీ పరాభవ నామ సంవత్సర మార్గశిర మాస శుద్ధ నవమి<br />
              (తత్కాల దశమి) శుక్రవారం అనగా తేది. <b style={num}>18-12-2026</b> రాత్రి గం. <b style={num}>8:04</b> ని॥లకు<br />
              రేవతి నక్షత్రయుక్త కర్కాటక లగ్న పుష్కరాంశము నందు
            </div>

            <div style={{ marginTop: 22, ...heading }}>✤ కళ్యాణ వేదిక ✤</div>
            <div style={{ marginTop: 2, fontSize: 21, lineHeight: 1.6 }}>
              <b style={{ fontSize: 22 }}>పద్మావతి పరిణయం ఫంక్షన్ హాల్,</b> బందర్ రోడ్, పోరంకి
            </div>

            <div style={{ marginTop: 22, ...heading }}>✤ విందు ✤</div>
            <div style={{ marginTop: 2, fontSize: 21, lineHeight: 1.6 }}>
              తేది. <b style={num}>18-12-2026</b> శుక్రవారం రాత్రి <b style={num}>7:30</b> ని॥లకు
            </div>

            <div style={{ marginTop: 22, ...heading }}>✤ విన్నపము ✤</div>
            <div style={{ marginTop: 2, fontSize: 21, lineHeight: 1.7 }}>
              కావున తామెల్లరూ సకుటుంబ బంధుమిత్ర సమేతముగా విచ్చేసి నూతన<br />
              వధూవరులను ఆశీర్వదించి మా ఆతిథ్యము స్వీకరించి మమ్మానందింపజేయ ప్రార్థన.
            </div>

            <div style={{ marginTop: 22, fontSize: 18 }}>ఆహ్వానించువారు</div>
            <div style={{ marginTop: 2, fontSize: 30, fontFamily: RB, fontWeight: 400, color: '#1a5c2a', lineHeight: 1.4 }}>
              మల్లిశెట్టి నాగదేవేంద్ర బాబు – శ్రీమతి అరవింద
            </div>

            <div style={{ marginTop: 10, width: '100%', display: 'grid', gridTemplateColumns: '110px minmax(0, 1fr) 110px', gap: 10, alignItems: 'center' }}>
              <img src={`${A}ornament-left.svg`} alt="" aria-hidden="true" style={{ width: 110, height: 140 }} />
              <div style={{ borderTop: '2px solid #7a1f1f', paddingTop: 10, fontSize: 20, lineHeight: 1.75 }}>
                <div>పెదనాన్న-పెద్దమ్మ : మల్లిశెట్టి శ్రీనివాసరావు-శ్రీమతి రత్నకుమారి,</div>
                <div>బాబాయ్-చిన్నమ్మ : మల్లిశెట్టి సూర్యనారాయణ-శ్రీమతి నాగలక్ష్మి</div>
                <div>మరియు బంధుమిత్రుల అభినందనలతో...</div>
              </div>
              <img src={`${A}ornament-right.svg`} alt="" aria-hidden="true" style={{ width: 110, height: 140 }} />
            </div>
          </div>

          <div style={{ marginTop: 'auto', position: 'relative', flex: 'none' }}>
            <img src={`${A}bottom-border.svg`} alt="" aria-hidden="true" style={{ display: 'block', width: 900, height: 46 }} />
            <div style={{ background: '#f8efdc', display: 'flex', justifyContent: 'center', padding: '8px 0 10px', borderBottom: '10px solid #7a1f1f' }}>
              <img src={`${A}emblems.jpg`} alt="గరుడ, శంఖు, నామం, చక్రం, హనుమ" style={{ width: 320, height: 95, objectFit: 'contain', mixBlendMode: 'multiply' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
