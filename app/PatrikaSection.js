import { Ramabhadra, Mandali } from 'next/font/google';

// Traditional Telugu wedding patrika (shubhalekha), shown after the Wedding Journey.
const ramabhadra = Ramabhadra({ weight: '400', subsets: ['telugu', 'latin'] });
const mandali = Mandali({ weight: '400', subsets: ['telugu', 'latin'] });

const GREEN = 'text-[#1a5c2a]';
const head = `${ramabhadra.className} font-normal`;
// numbers and degrees are set in a Latin face, like the printed card
const num = 'font-[Arial,sans-serif] font-bold';

function Heading({ children }) {
  return <div className={`${head} ${GREEN} mt-6 text-[1.15rem]`}>✤ {children} ✤</div>;
}

export default function PatrikaSection() {
  return (
    <section
      lang="te"
      className={`${mandali.className} relative overflow-hidden bg-[#f8efdc] text-[#7a1f1f] border-b-[10px] border-[#7a1f1f]`}
    >
      <img src="/assets/patrika/top-border.svg" alt="" aria-hidden="true" className="block w-full h-[88px] object-cover object-top" />

      <div className="relative mx-auto max-w-xl px-4 -mt-2 text-center text-[15px] leading-relaxed">
        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <div className="flex flex-col items-center gap-1.5">
            <div>శ్రీరస్తు</div>
            <img src="/assets/patrika/vinayaka.jpg" alt="శ్రీ వినాయకుడు" className="w-[76px] h-[100px] object-contain mix-blend-multiply" />
          </div>
          <div className="pb-2">శుభమస్తు</div>
          <div className="flex flex-col items-center gap-1.5">
            <div>అవిఘ్నమస్తు</div>
            <img src="/assets/patrika/sitarama.webp" alt="శ్రీ సీతారాముల పట్టాభిషేకం" className="w-[84px] h-[112px] object-contain" />
          </div>
        </div>

        <p className="mt-3 text-[14px] leading-[1.75]">
          శ్లో॥ శ్రీరామపత్నీ జనకస్యపుత్రీ సీతాంగన సుందర కోమలాంగీ<br />
          భూగర్భజాతా భువనైకమాతా వధూవరాభ్యాం వరదాభవంతు ॥
        </p>
        <h2 className={`${head} ${GREEN} mt-3 text-[1.65rem] leading-snug`}>
          మల్లిశెట్టి వారి వివాహ ఆహ్వాన శుభపత్రిక
        </h2>

        <div className="mt-5">నా సోదరి</div>
        <div className="mt-1">
          వధువు : చి॥ల॥సౌ॥{' '}
          <span className={`${head} ${GREEN} text-[1.9rem] leading-tight whitespace-nowrap`}>ఝాన్సీ దేవి</span>{' '}
          <span className={`${num} ${GREEN} text-[13px] whitespace-nowrap`}>M.S (UK)</span> కు
        </div>
        <div className="mt-1">
          ( <b className={head}>శ్రీ మల్లిశెట్టి సత్యనారాయణ</b> (లేటు) – <b className={head}>శ్రీమతి సామ్రాజ్యం</b> గార్ల ఏకైక కుమార్తె )
        </div>

        <div className="mt-4">
          వరుడు : చి॥{' '}
          <span className={`${head} ${GREEN} text-[1.9rem] leading-tight whitespace-nowrap`}>రమేష్ బాబు</span>{' '}
          <span className={`${num} ${GREEN} text-[13px] whitespace-nowrap`}>M.S (Aus)</span> ని
        </div>
        <div className="mt-1">
          ( కృష్ణా జిల్లా, బాపులపాడు (మం), హనుమాన్ జంక్షన్ వాస్తవ్యులు{' '}
          <b className={head}>శ్రీ పల్నాటి నాగవెంకట సూర్యవరప్రసాదరావు</b> (లేటు) – <b className={head}>శ్రీమతి పద్మ</b> గార్ల జ్యేష్ఠ కుమారుడు )
        </div>
        <div className="mt-1">యిచ్చి వివాహము జరిపించుటకు దైవజ్ఞులు సుముహూర్తము నిశ్చయించినారు.</div>

        <Heading>సుముహూర్తము</Heading>
        <div className="mt-1 leading-[1.8]">
          స్వస్తిశ్రీ చాంద్రమానేన శ్రీ పరాభవ నామ సంవత్సర మార్గశిర మాస శుద్ధ నవమి (తత్కాల దశమి) శుక్రవారం అనగా తేది.{' '}
          <span className={num}>18-12-2026</span> రాత్రి గం. <span className={num}>8:04</span> ని॥లకు రేవతి నక్షత్రయుక్త కర్కాటక లగ్న పుష్కరాంశము నందు
        </div>

        <Heading>కళ్యాణ వేదిక</Heading>
        <div className="mt-1">
          <b className={head}>పద్మావతి పరిణయం ఫంక్షన్ హాల్,</b> బందర్ రోడ్, పోరంకి
        </div>

        <Heading>విందు</Heading>
        <div className="mt-1">
          తేది. <span className={num}>18-12-2026</span> శుక్రవారం రాత్రి <span className={num}>7:30</span> ని॥లకు
        </div>

        <Heading>విన్నపము</Heading>
        <div className="mt-1 leading-[1.8]">
          కావున తామెల్లరూ సకుటుంబ బంధుమిత్ర సమేతముగా విచ్చేసి నూతన వధూవరులను ఆశీర్వదించి మా ఆతిథ్యము స్వీకరించి మమ్మానందింపజేయ ప్రార్థన.
        </div>

        <div className="mt-6">ఆహ్వానించువారు</div>
        <div className={`${head} ${GREEN} mt-1 text-[1.35rem] leading-snug`}>మల్లిశెట్టి నాగదేవేంద్ర బాబు – శ్రీమతి అరవింద</div>

        <div className="mt-3 mx-auto max-w-md border-t-2 border-[#7a1f1f] pt-3 text-[14px] leading-[1.8]">
          <div>పెదనాన్న-పెద్దమ్మ : మల్లిశెట్టి శ్రీనివాసరావు-శ్రీమతి రత్నకుమారి,</div>
          <div>బాబాయ్-చిన్నమ్మ : మల్లిశెట్టి సూర్యనారాయణ-శ్రీమతి నాగలక్ష్మి</div>
          <div>మరియు బంధుమిత్రుల అభినందనలతో...</div>
        </div>
      </div>

      <img src="/assets/patrika/bottom-border.svg" alt="" aria-hidden="true" className="mt-6 block w-full h-[46px] object-cover object-bottom" />
      <div className="flex justify-center px-4 pt-2 pb-3">
        <img src="/assets/patrika/emblems.jpg" alt="గరుడ, శంఖు, నామం, చక్రం, హనుమ" className="w-[260px] h-auto mix-blend-multiply" />
      </div>
    </section>
  );
}
