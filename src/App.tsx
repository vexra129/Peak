import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Building2, Palette, PenTool, Camera, BarChart3, ShieldCheck, Mail, Phone, MapPin, ExternalLink, Quote } from 'lucide-react';

const SlideWrapper = ({ children, isActive }: { children: React.ReactNode, isActive: boolean }) => (
  <motion.div
    initial={{ opacity: 0, x: 40 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -40 }}
    transition={{ duration: 0.5, ease: 'easeOut' }}
    className={`absolute inset-0 w-full h-full flex flex-col overflow-hidden ${isActive ? 'pointer-events-auto' : 'pointer-events-none'}`}
  >
    <div className="flex-1 overflow-y-auto custom-scrollbar pt-8 pb-24 px-8 md:px-16 lg:px-24">
      {children}
    </div>
  </motion.div>
);

const Label = ({ children, color = 'rust' }: { children: React.ReactNode, color?: string }) => (
  <div className={`font-accent text-[10px] tracking-[0.24em] uppercase text-${color}`}>
    {children}
  </div>
);

const Divider = ({ color = 'rust' }: { color?: string }) => (
  <div className={`w-11 h-[2px] my-4 bg-${color}`} />
);

const Tag = ({ children, type = 'gold' }: { children: React.ReactNode, type?: 'gold' | 'red' | 'orange' | 'aqua' | 'sage' }) => {
  const styles = {
    gold: 'bg-rust/10 border-rust/30 text-rust',
    red: 'bg-red/10 border-red/30 text-red',
    orange: 'bg-orange/10 border-orange/30 text-orange',
    aqua: 'bg-aqua/10 border-aqua/30 text-aqua',
    sage: 'bg-sage/10 border-sage/30 text-sage',
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-sm font-accent text-[10px] tracking-wider uppercase border ${styles[type]}`}>
      {children}
    </span>
  );
};

const StatCard = ({ num, label, color = 'rust' }: { num: string, label: React.ReactNode, color?: string }) => (
  <div className={`flex items-center gap-5 p-5 rounded-sm bg-ghost border border-line relative overflow-hidden`}>
    <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${color}`} />
    <div className={`font-display font-bold text-4xl lg:text-5xl tracking-tight leading-none text-${color}`}>
      {num}
    </div>
    <div className="font-accent text-[11px] lg:text-xs tracking-wider uppercase text-charcoal/70 leading-relaxed">
      {label}
    </div>
  </div>
);

const PointCard = ({ children, border = 'red' }: { children: React.ReactNode, border?: string }) => (
  <div className={`flex gap-3 items-start p-4 rounded-sm bg-sage/5 border border-sage/20`}>
    <div className={`w-1.5 h-1.5 rounded-full bg-sage mt-1.5 shrink-0`} />
    <div className="text-xs lg:text-sm text-charcoal/80 leading-relaxed font-sans">
      {children}
    </div>
  </div>
);

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 15;

  const navigate = (dir: number) => {
    setCurrentSlide(prev => Math.max(0, Math.min(totalSlides - 1, prev + dir)));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') navigate(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') navigate(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return (
          <SlideWrapper key="s1" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full -mx-8 md:-mx-16 lg:-mx-24 -my-8 md:-my-24">
              <div className="flex flex-col justify-center p-12 lg:p-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #050e1d 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                <Label>Rebrand Solutions — R&D Division</Label>
                <Divider />
                <h1 className="font-display font-bold text-7xl lg:text-9xl leading-[0.9] tracking-tighter mb-4">
                  Brand<br /><span className="text-rust">Audit</span>
                </h1>
                <p className="font-serif italic text-xl lg:text-2xl text-charcoal/60 tracking-wide mb-8">
                  Growth Opportunities — 2025
                </p>
                <div className="flex flex-col gap-2 font-accent text-xs tracking-widest text-charcoal/50">
                  <div>CLIENT — PEAK VENTURES</div>
                  <div>MARKET — KINGDOM OF SAUDI ARABIA</div>
                  <div>CONFIDENTIAL — NOT FOR DISTRIBUTION</div>
                </div>
              </div>
              <div className="hidden lg:flex bg-sage/10 relative overflow-hidden flex-col items-center justify-center border-l border-line">
                <div className="absolute inset-0 opacity-5">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.1" />
                    <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.1" />
                  </svg>
                </div>
                <div className="relative z-10 text-center">
                  <div className="w-48 h-48 rounded-full border border-rust/20 flex items-center justify-center mb-6 mx-auto">
                    <div className="w-24 h-24 rounded-full border border-rust/40 flex items-center justify-center bg-sand/50 backdrop-blur-sm">
                      <Building2 className="w-10 h-10 text-rust opacity-80" />
                    </div>
                  </div>
                  <div className="font-display font-bold text-xs tracking-[0.3em] uppercase text-rust/40">PEAK VENTURES</div>
                </div>
                <div className="absolute top-12 right-12 text-right">
                  <div className="font-display font-bold text-sm tracking-widest uppercase">Rebrand</div>
                  <div className="font-accent text-[10px] tracking-widest uppercase text-rust">Solutions</div>
                </div>
              </div>
            </div>
          </SlideWrapper>
        );

      case 1:
        return (
          <SlideWrapper key="s2" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 h-full items-center">
              <div>
                <Label>Introduction</Label>
                <h2 className="font-display font-bold text-5xl lg:text-7xl leading-tight tracking-tight my-6">
                  We Reviewed<br />Your Entire<br />Brand Presence
                </h2>
                <Divider />
                <p className="text-base lg:text-lg text-charcoal/70 max-w-md leading-relaxed">
                  A complete forensic review of the PEAK Ventures company profile — every page, every image, every line of copy.
                </p>
                <div className="flex flex-wrap gap-2 mt-8">
                  <Tag type="gold">21 Pages Reviewed</Tag>
                  <Tag type="red">4 Critical Issues</Tag>
                  <Tag type="orange">4 High-Priority Items</Tag>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <Label color="charcoal opacity-40">Review Scope</Label>
                <StatCard num="21" label={<>Pages Analyzed<br />Cover to Cover</>} color="rust" />
                <StatCard num="14" label={<>Distinct Issues<br />Identified & Mapped</>} color="sage" />
                <StatCard num="35+" label={<>AI-Flagged Phrases<br />Found in Body Copy</>} color="charcoal" />
              </div>
            </div>
          </SlideWrapper>
        );

      case 2:
        return (
          <SlideWrapper key="s3" isActive={true}>
            <div className="mb-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <Label>Current Brand Overview</Label>
                  <h2 className="font-display font-bold text-4xl lg:text-6xl tracking-tight mt-2 italic">PEAK Ventures — Snapshot</h2>
                </div>
                <div className="flex items-center gap-4">
                  <Building2 className="w-8 h-8 text-charcoal/20" />
                  <Tag type="orange">Pre-Optimization State</Tag>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "🏢", title: "Three-Division Structure", desc: "Strategic Advisory · Creative Studio · Investment & Real Estate. Only two divisions are actually developed." },
                { icon: "🇸🇦", title: "Saudi Market Focus", desc: "Vision 2030 positioning with Riyadh presence. The strategy is credible — the execution contradicts it." },
                { icon: "🎨", title: "Visual Identity", desc: "Strong logo. Three competing design languages across 21 pages. No unified system applied consistently." },
                { icon: "✍️", title: "Written Copy", desc: "35+ AI-signature phrases. Authenticity is a stated core value — the copy directly contradicts it." },
                { icon: "📸", title: "Photography", desc: "AI-generated images with broken Arabic text on pages 5, 18, 19. A Saudi client will see this immediately." },
                { icon: "📊", title: "Proof of Results", desc: "Zero case studies. No client numbers. No metrics about PEAK. Every strong claim is unsupported." }
              ].map((item, i) => (
                <div key={i} className="bg-white/50 border border-line p-6 rounded-md flex flex-col gap-4">
                  <span className="text-3xl">{item.icon}</span>
                  <h3 className="font-display font-bold text-lg text-charcoal">{item.title}</h3>
                  <p className="font-accent text-xs leading-relaxed text-charcoal/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </SlideWrapper>
        );

      case 3:
        return (
          <SlideWrapper key="s4" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 h-full items-center">
              <div className="bg-sage/5 p-12 lg:p-20 rounded-md relative overflow-hidden border border-line">
                <span className="absolute bottom-[-20px] right-[-10px] font-display font-bold text-[180px] text-sage/5 leading-none select-none italic">4</span>
                <Label color="sage">Critical Findings</Label>
                <h2 className="font-display font-bold text-4xl lg:text-6xl tracking-tight my-6">Where the<br />Profile<br /><span className="text-rust">Falls Short</span></h2>
                <Divider color="sage" />
                <p className="text-sm lg:text-base text-charcoal/60 leading-relaxed max-w-sm">
                  Not aesthetic preferences. These are the exact points where a serious client pauses and moves on.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {[
                  "AI Images with Broken Arabic Text",
                  "Third Division Never Developed",
                  "Zero Proof of Work or Results",
                  "AI-Generated Copy — No Brand Voice"
                ].map((title, i) => (
                  <div key={i} className="flex gap-4 items-center p-5 border border-line rounded-sm bg-white/40 hover:border-rust/30 transition-colors group">
                    <span className="font-display font-bold text-2xl text-rust/30 group-hover:text-rust/80 transition-colors">0{i+1}</span>
                    <div className="flex-1">
                      <div className="font-display font-bold text-sm lg:text-base">{title}</div>
                      <div className="font-accent text-[9px] uppercase tracking-widest text-charcoal/40 mt-1">Priority: Critical State</div>
                    </div>
                    <Tag type="red">Critical</Tag>
                  </div>
                ))}
              </div>
            </div>
          </SlideWrapper>
        );

      case 4:
        return (
          <SlideWrapper key="s5" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-24 items-center">
              <div className="flex flex-col">
                <Label color="red">Issue One · Critical</Label>
                <h2 className="font-display font-bold text-5xl lg:text-7xl leading-tight tracking-tight my-6">AI Imagery<br />with Broken<br /><span className="text-red">Arabic Text</span></h2>
                <Divider color="red" />
                <p className="text-base text-charcoal/70 leading-relaxed max-w-md">
                  Claims deep cultural understanding of Saudi Arabia — then shows AI images with garbled, unreadable Arabic text throughout.
                </p>
                <div className="flex flex-col gap-2 mt-8 max-w-fit">
                   <Tag type="red">Pages 5 · 18 · 19</Tag>
                   <Tag type="orange">Immediate Trust Loss</Tag>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="bg-charcoal p-8 rounded-md border border-line">
                  <Label color="red">AI Image Failure Points</Label>
                  <ul className="mt-6 flex flex-col gap-6 font-accent text-xs">
                    {[
                      { l: "Garbled Arabic wall text", v: "90%", p: "P.18" },
                      { l: "Deformed figure + text", v: "85%", p: "P.5" },
                      { l: "AI-fabricated globe labels", v: "80%", p: "P.19" },
                      { l: "3 conflicting visual styles", v: "95%", p: "Doc-wide" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="w-32 uppercase text-sand/40">{item.l}</div>
                        <div className="flex-1 h-1 bg-sand/10 rounded-full overflow-hidden">
                           <div className="h-full bg-red" style={{ width: item.v }} />
                        </div>
                        <div className="text-sand/30 font-bold">{item.p}</div>
                      </div>
                    ))}
                  </ul>
                </div>
                <PointCard><strong>The core contradiction:</strong> A cultural intelligence firm cannot present a Saudi client with broken Arabic. First thing they notice — last thing they forget.</PointCard>
              </div>
            </div>
          </SlideWrapper>
        );

      case 5:
        return (
          <SlideWrapper key="s6" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-24 items-center">
              <div className="flex flex-col">
                <Label color="red">Issue Two · Critical</Label>
                <h2 className="font-display font-bold text-5xl lg:text-7xl leading-tight tracking-tight my-6">Building<br /><span className="line-through opacity-40">The Third</span><br />Division</h2>
                <Divider color="red" />
                <p className="text-base text-charcoal/70 leading-relaxed max-w-md">
                  Investment & Real Estate is named as a core division on page 2. It receives exactly three lines across the entire 21-page document.
                </p>
                <div className="flex flex-col gap-2 mt-8 max-w-fit">
                   <Tag type="red">Strategic Neglect</Tag>
                   <Tag type="orange">Looks Unfinished</Tag>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                 <div className="bg-sage/10 border border-sage/20 p-8 rounded-md">
                    <Label color="sage">Coverage Disparity</Label>
                    <div className="space-y-6 mt-8">
                       <div className="flex justify-between items-end mb-2">
                         <span className="font-display font-bold text-sm">Strategic Advisory</span>
                         <span className="font-accent text-[10px] text-sage">4 PAGES</span>
                       </div>
                       <div className="w-full h-2 bg-sage/10 rounded-full"><div className="w-[85%] h-full bg-sage" /></div>
                       
                       <div className="flex justify-between items-end mb-2">
                         <span className="font-display font-bold text-sm">Creative Studio</span>
                         <span className="font-accent text-[10px] text-sage">3 PAGES</span>
                       </div>
                       <div className="w-full h-2 bg-sage/10 rounded-full"><div className="w-[60%] h-full bg-sage" /></div>
                       
                       <div className="flex justify-between items-end mb-2 text-red">
                         <span className="font-display font-bold text-sm">Real Estate</span>
                         <span className="font-accent text-[10px]">3 LINES</span>
                       </div>
                       <div className="w-full h-2 bg-red/10 rounded-full"><div className="w-[4%] h-full bg-red" /></div>
                    </div>
                 </div>
                 <PointCard><strong>Assumption of Absence:</strong> Real estate clients assume the offering doesn't exist if it lacks methodology, process, or evidence beyond a title.</PointCard>
              </div>
            </div>
          </SlideWrapper>
        );

      case 6:
        return (
          <SlideWrapper key="s7" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-24 items-center">
              <div className="flex flex-col">
                <Label color="red">Issue Three · Critical</Label>
                <h2 className="font-display font-bold text-5xl lg:text-7xl leading-tight tracking-tight my-6">Strong Claims.<br /><span className="text-red">Zero Evidence.</span></h2>
                <Divider color="red" />
                <p className="text-base text-charcoal/70 leading-relaxed max-w-md">
                  World-class, proven, validated — these words appear throughout. Not one is backed by a number, a name, or a client result.
                </p>
                <div className="flex flex-col gap-2 mt-8 max-w-fit">
                   <Tag type="red">Execution Gap</Tag>
                   <Tag type="orange">Smart Clients Walk Away</Tag>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="bg-charcoal p-8 rounded-md border border-line">
                  <Label color="red">Evidence Scan — Full Document</Label>
                  <ul className="mt-6 flex flex-col gap-6 font-accent text-xs">
                    {[
                      { l: "Claims made about PEAK", v: "95%", p: "High" },
                      { l: "Specific metrics / numbers", v: "2%", p: "Zero" },
                      { l: "Case studies provided", v: "2%", p: "Zero" },
                      { l: "Client references named", v: "2%", p: "Zero" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-4 text-sand">
                        <div className="w-32 uppercase opacity-40">{item.l}</div>
                        <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                           <div className="h-full bg-red" style={{ width: item.v }} />
                        </div>
                        <div className="opacity-30 font-bold">{item.p}</div>
                      </div>
                    ))}
                  </ul>
                </div>
                <PointCard><strong>Adjectives vs. Facts:</strong> "World-class advisory" carries no weight without a project volume or success metric. The Saudi context gets numbers; PEAK gets adjectives.</PointCard>
              </div>
            </div>
          </SlideWrapper>
        );

      case 7:
        return (
          <SlideWrapper key="s8" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-24 items-center">
              <div className="flex flex-col">
                <Label color="red">Issue Four · Critical</Label>
                <h2 className="font-display font-bold text-5xl lg:text-7xl leading-tight tracking-tight my-6">The Copy Has<br /><span className="text-red">No Human Voice</span></h2>
                <Divider color="red" />
                <p className="text-base text-charcoal/70 leading-relaxed max-w-md">
                  Authenticity is Core Value #1. Yet the body copy across all 21 pages reads as if generated by a standard LLM prompt in under a minute.
                </p>
                <div className="flex flex-col gap-2 mt-8 max-w-fit">
                   <Tag type="red">Identity Conflict</Tag>
                   <Tag type="orange">Immediate Tone Failure</Tag>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="bg-charcoal p-8 rounded-md border border-line">
                  <Label color="red">AI Signature Phrases Found</Label>
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    {[
                      "“Seamless” ×2", "“Rigorous” ×4", "“Strategic” ×10+", "“Precision” ×3", 
                      "“Ecosystem” ×2", "“End-to-end” ×2", "“On-the-ground” ×3", "“Orchestrate” ×1"
                    ].map((p, i) => (
                      <div key={i} className="bg-sand/5 border border-sand/10 p-3 rounded font-display text-xs text-sand/60">
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
                <PointCard><strong>The Creative Betrayal:</strong> A company selling brand voice cannot have its own voice feel machine-made. It undermines the very agency of the Creative Studio.</PointCard>
              </div>
            </div>
          </SlideWrapper>
        );

      case 8:
        return (
          <SlideWrapper key="s9" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 h-full items-center">
              <div className="flex flex-col">
                <Label color="orange">High Priority · Issues 5–8</Label>
                <h2 className="font-display font-bold text-5xl lg:text-7xl leading-none my-8 italic">The <span className="text-orange">Trust Tax</span></h2>
                <Divider color="orange" />
                <p className="text-lg text-charcoal/70 leading-relaxed font-serif italic max-w-md">
                  These secondary gaps make the profile feel like a template rather than a bespoke advisory document.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  "Three conflicting visual systems in one PDF.",
                  "Founders' page lacks professional context or LinkedIn links.",
                  "Contact page is missing phone numbers or office address.",
                  "90-Day Roadmap has no clear visual hierarchy."
                ].map((text, i) => (
                  <div key={i} className="flex gap-4 items-start p-5 bg-orange/5 border border-orange/20 rounded-md">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange mt-2 shrink-0" />
                    <span className="text-sm font-display font-bold text-charcoal/80">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </SlideWrapper>
        );

      case 9:
        return (
          <SlideWrapper key="s10" isActive={true}>
            <div className="flex flex-col items-center justify-center text-center h-full max-w-4xl mx-auto">
              <Label color="red">Cumulative Impact</Label>
              <h2 className="font-display font-bold text-6xl lg:text-8xl tracking-tighter my-8 leading-[0.9]">
                This <span className="text-red">Limits</span> Your Growth
              </h2>
              <p className="text-xl text-charcoal/60 max-w-2xl font-serif italic mb-12">
                Every critical issue compounds the others. Together, they prevent the profile from performing its primary job: earning trust at first read.
              </p>
              <div className="grid grid-cols-3 gap-8 w-full">
                {[
                  { n: "0", l: "Case Studies To Build Trust" },
                  { n: "3", l: "Competing Visual Languages" },
                  { n: "35+", l: "AI-Signature Phrases detected" }
                ].map((stat, i) => (
                  <div key={i} className="text-center p-8 border border-line bg-white/40">
                    <div className="font-display font-bold text-5xl lg:text-7xl text-charcoal mb-4">{stat.n}</div>
                    <div className="font-accent text-[10px] tracking-widest uppercase text-charcoal/50 leading-relaxed">{stat.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </SlideWrapper>
        );

      case 10:
        return (
          <SlideWrapper key="s11" isActive={true}>
            <div className="flex flex-col h-full overflow-hidden">
               <div className="mb-12">
                <Label color="orange">High Priority Detail</Label>
                <h1 className="font-display font-bold text-5xl lg:text-7xl mt-4">Addressing the <span className="text-orange">Friction</span></h1>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
                {[
                  { t: "90-Day Roadmap Logic", d: "Phase sequence moves sideways but arrows point down. No clear starting point for a busy reader." },
                  { t: "Contact Info Deficit", d: "No phone, WhatsApp, or address. In Saudi business, WhatsApp is the primary portal for trust." },
                  { t: "Incomplete Team Bio", d: "Co-founder bio mentions a full-time role elsewhere. Implies PEAK is a side-project." },
                  { t: "Typography Overuse", d: "The serif cursive font is used on 6+ slides. It goes from a style choice to visual fatigue." }
                ].map((item, i) => (
                  <div key={i} className="p-8 border border-line bg-white/50 rounded-md">
                     <h3 className="font-display font-bold text-xl mb-4 italic leading-tight">{item.t}</h3>
                     <p className="text-sm text-charcoal/60 leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </SlideWrapper>
        );

      case 11:
        return (
          <SlideWrapper key="s12" isActive={true}>
             <div className="flex flex-col h-full overflow-hidden">
               <div className="mb-12">
                <Label color="aqua">Medium Priority</Label>
                <h1 className="font-display font-bold text-5xl lg:text-7xl mt-4">Visible, But <span className="text-aqua">Fixable</span></h1>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
                {[
                  { t: "Navigation Gap", d: "No table of contents in the main profile. Reader has no map of the content." },
                  { t: "Ghost Pages", d: "Three divider slides carry a single word. 14% of the deck provides zero data." },
                  { t: "Disconnected Pillars", d: "Strategic pillars are split across pages 7 and 8. The logic is fragmented." },
                  { t: "Handle Deficit", d: "Social icons shown with no handles. Most readers view this on mobile where icons aren't clickable." },
                  { t: "Wall of Text", d: "Page 21 summarizes everything in 15 bullet points. Too much friction to read to the end." },
                  { t: "Layout Variety", d: "Padding ranges from 5px to 80px randomly. Creates a feeling of instability." }
                ].map((item, i) => (
                  <div key={i} className="p-6 border border-line bg-white/20 rounded-sm">
                     <div className="font-display font-bold text-3xl opacity-20 mb-4">{i+9}</div>
                     <h3 className="font-display font-bold text-base mb-2">{item.t}</h3>
                     <p className="font-accent text-[11px] text-charcoal/60 leading-relaxed">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </SlideWrapper>
        );

      case 12:
        return (
           <SlideWrapper key="s13" isActive={true}>
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full gap-12 lg:gap-24 items-center">
              <div className="flex flex-col">
                <Label color="rust">AI Forensic Scan</Label>
                <h2 className="font-display font-bold text-5xl lg:text-7xl leading-tight tracking-tight my-6 italic">The Three Writing Patterns</h2>
                <Divider color="rust" />
                <p className="text-base text-charcoal/70 leading-relaxed max-w-md font-sans">
                  A machine voice follows rigid structural templates. We found all three classic AI markers in the PEAK profile copy.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                 {[
                   { t: "Pattern 1 — The List of Three", d: "AI defaults to lists of three adjectives. Found 8 times. \"Analysis, strategy, and activation.\"" },
                   { t: "Pattern 2 — The Standard Verb", d: "Sentences start with 'Ensure', 'Foster', or 'Leverage'. Used doc-wide without variation." },
                   { t: "Pattern 3 — Structural Density", d: "All paragraphs have nearly identical character counts. No human variation in rhythm." }
                 ].map((item, i) => (
                   <div key={i} className="p-6 bg-rust/5 border border-rust/10 rounded-md">
                      <div className="font-accent text-[9px] uppercase text-rust tracking-widest mb-2">Forensic Marker 0{i+1}</div>
                      <div className="font-display font-bold text-sm mb-1">{item.t}</div>
                      <div className="text-xs text-charcoal/60 leading-relaxed">{item.d}</div>
                   </div>
                 ))}
              </div>
            </div>
           </SlideWrapper>
        );

      case 13:
        return (
          <SlideWrapper key="s14" isActive={true}>
             <div className="flex flex-col h-full overflow-hidden">
               <div className="mb-8">
                <Label color="rust">Audit Summary</Label>
                <h1 className="font-display font-bold text-4xl lg:text-6xl mt-4 leading-none">Full Priority Map</h1>
              </div>
              <div className="flex-1 border border-line rounded-lg overflow-hidden flex flex-col bg-white">
                 <div className="grid grid-cols-3 p-4 bg-sand border-b border-line font-accent text-[10px] tracking-widest uppercase opacity-40">
                    <span>Issue</span><span>State</span><span>Priority</span>
                 </div>
                 <div className="divide-y divide-line overflow-y-auto custom-scrollbar">
                    {[
                      { i: "Broken Arabic AI Text", s: "Pages 5, 18, 19", p: "Critical", c: "red" },
                      { i: "Missing Division Detail", s: "Real Estate", p: "Critical", c: "red" },
                      { i: "No Proof or Evidence", s: "Doc-wide", p: "Critical", c: "red" },
                      { i: "Machine Copy Voice", s: "Doc-wide", p: "Critical", c: "red" },
                      { i: "Visual System Clash", s: "3 Templates", p: "High", c: "orange" },
                      { i: "Roadmap Logic", s: "No direction", p: "High", c: "orange" }
                    ].map((row, i) => (
                      <div key={i} className="grid grid-cols-3 p-4 items-center hover:bg-sand/30 transition-colors group">
                         <span className="font-display font-bold text-xs lg:text-sm">{row.i}</span>
                         <span className="font-accent text-[10px] opacity-40 uppercase">{row.s}</span>
                         <div><span className={`px-2 py-1 bg-${row.c}/10 text-${row.c} text-[9px] font-bold rounded uppercase`}>{row.p}</span></div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          </SlideWrapper>
        );

      case 14:
        return (
          <SlideWrapper key="s15" isActive={true}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 h-full items-center">
              <div className="relative overflow-hidden p-8 lg:p-20">
                  <div className="absolute bottom-[-80px] left-[-80px] w-64 h-64 border border-rust/10 rounded-full" />
                  <Label>Ready to Begin</Label>
                  <h2 className="font-display font-bold text-5xl lg:text-7xl leading-none my-6">Let's <span className="text-sage">Elevate</span><br />Your Brand</h2>
                  <Divider color="sage" />
                  <p className="text-sm lg:text-base text-charcoal/60 leading-relaxed max-w-sm mb-10 font-serif italic text-lg">
                    The strategy is sound. The Saudi market positioning is specific and credible. What this profile needs is execution that matches the ambition.
                  </p>
                  <button className="bg-rust text-sand px-8 py-4 rounded-sm font-display font-bold uppercase tracking-widest text-xs hover:bg-sage transition-all transform hover:-translate-y-1 shadow-lg shadow-rust/10 cursor-pointer">
                    Schedule a Working Session
                  </button>
              </div>
              <div className="flex flex-col gap-6">
                <Label color="charcoal/30">Next Steps</Label>
                <div className="p-6 rounded-md bg-white border border-line shadow-sm">
                  <Label>Your Point of Contact</Label>
                  <div className="flex items-center gap-4 my-4">
                    <div className="w-12 h-12 bg-sage/20 rounded-full flex items-center justify-center">
                      <Building2 className="text-sage w-6 h-6" />
                    </div>
                    <div className="font-display font-bold text-lg">Rebrand Solutions</div>
                  </div>
                  <p className="text-xs text-charcoal/60 leading-relaxed">
                    Research & Development Division<br />Brand Audit & Optimization<br />Saudi Arabia Market Specialists
                  </p>
                </div>
                <div className="p-6 rounded-md bg-sage/5 border border-sage/20">
                  <Label color="sage">Proposed Engagement</Label>
                  <div className="flex flex-col gap-4 mt-6">
                    {[
                      "Strategy & scope alignment session",
                      "4–5 week full profile rebuild",
                      "Print-ready + digital masters delivered"
                    ].map((step, i) => (
                      <div key={i} className="flex gap-4 items-center">
                        <span className="w-6 h-6 rounded-full bg-sage/20 flex items-center justify-center text-[10px] font-bold text-sage border border-sage/40">{i+1}</span>
                        <span className="text-xs text-charcoal/80 font-accent tracking-wide">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SlideWrapper>
        );

      default:
        return (
          <SlideWrapper key={`s${currentSlide}`} isActive={true}>
            <div className="mb-12">
              <Label>Brand Audit 2025</Label>
              <h2 className="font-display font-bold text-4xl lg:text-6xl tracking-tight mt-2 italic">Slide {currentSlide + 1}</h2>
              <Divider />
              <div className="bg-sage/10 p-24 text-center rounded-md border border-line">
                <p className="font-serif italic text-2xl text-charcoal opacity-40">Full content mapping in progress for this section.</p>
              </div>
            </div>
          </SlideWrapper>
        );
    }
  };

  return (
    <div className="w-screen h-screen bg-sand relative font-sans overflow-hidden">
      {/* Progress */}
      <div 
        className="fixed top-0 left-0 h-1 bg-sage transition-all duration-500 ease-out z-[1000]" 
        style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
      />

      {/* Deck */}
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          {renderSlide()}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 z-[1000] bg-white/90 backdrop-blur-md border border-line px-8 py-3 rounded-full shadow-xl shadow-charcoal/5">
        <button 
          onClick={() => navigate(-1)} 
          disabled={currentSlide === 0}
          className="p-2 hover:bg-sage/10 rounded-full disabled:opacity-20 transition-all text-rust cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-accent text-[10px] tracking-[0.18em] text-charcoal min-w-[60px] text-center">
          {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </span>
        <button 
          onClick={() => navigate(1)} 
          disabled={currentSlide === totalSlides - 1}
          className="p-2 hover:bg-sage/10 rounded-full disabled:opacity-20 transition-all text-rust cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
