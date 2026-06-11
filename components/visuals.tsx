import { Sparkles } from "lucide-react";

export function BrandMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-10 w-10" fill="none" aria-hidden="true">
      <rect width="120" height="120" rx="34" fill="url(#g)" />
      <path d="M31 78V33h12l34 45V33h12v45H77L43 33v45H31Z" fill="white" />
      <circle cx="92" cy="28" r="10" fill="#F8C46B" />
      <defs><linearGradient id="g" x1="0" y1="0" x2="120" y2="120"><stop stopColor="#7C68EE"/><stop offset=".55" stopColor="#20C997"/><stop offset="1" stopColor="#F8C46B"/></linearGradient></defs>
    </svg>
  );
}

export function CreativeDevice() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -left-10 top-8 h-28 w-28 animate-blob rounded-full bg-accent/30 blur-2xl" />
      <div className="absolute -right-6 bottom-10 h-36 w-36 animate-blob rounded-full bg-accent2/25 blur-2xl [animation-delay:1.8s]" />
      <div className="relative rotate-1 rounded-[2.4rem] border border-line bg-panel/70 p-3 shadow-dream backdrop-blur-xl transition duration-700 hover:rotate-0">
        <div className="overflow-hidden rounded-[1.8rem] border border-line bg-canvas">
          <div className="flex items-center gap-2 border-b border-line bg-panel/75 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-[#FF7A90]" />
            <span className="h-3 w-3 rounded-full bg-warm" />
            <span className="h-3 w-3 rounded-full bg-accent2" />
            <span className="ml-auto rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-ink">client preview</span>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-accent/16 via-panel to-accent2/10 p-5">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[.22em] text-soft"><Sparkles className="h-4 w-4 text-accent" /> creative build</div>
              <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-.04em] text-ink">Premium pages with smooth motion and sharp conversion flow.</h3>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {['SEO', 'Speed', 'CTA'].map((x) => <div key={x} className="rounded-2xl bg-panel/70 p-3 text-center text-xs font-medium text-soft shadow-sm">{x}</div>)}
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-[1.5rem] bg-ink p-4 text-canvas">
                <div className="flex justify-between text-xs"><span>Conversion score</span><span>94%</span></div>
                <div className="mt-4 h-2 rounded-full bg-canvas/15"><div className="h-2 w-[94%] rounded-full bg-gradient-to-r from-accent2 to-warm" /></div>
                <div className="mt-5 grid grid-cols-5 gap-1">{Array.from({length:25}).map((_,i)=><span key={i} className="h-8 rounded-lg bg-canvas/15" style={{opacity:(i%5+3)/8}} />)}</div>
              </div>
              <div className="rounded-[1.5rem] border border-line bg-panel/80 p-4">
                <div className="mb-3 h-3 w-24 rounded bg-soft/20" />
                {[82,64,92].map((w,i)=><div key={i} className="mb-2 h-3 rounded bg-soft/10"><div className="h-3 rounded bg-accent/50" style={{width:`${w}%`}} /></div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseVisual({ index }: { index: number }) {
  const palettes = ["from-accent/40 to-accent2/20", "from-warm/35 to-accent/20", "from-accent2/35 to-warm/20", "from-accent/25 to-warm/30", "from-accent2/25 to-accent/25"];
  return (
    <div className={`case-visual h-56 rounded-[1.8rem] bg-gradient-to-br ${palettes[index % palettes.length]} p-4 transition duration-700`}>
      <div className="h-full rounded-[1.3rem] border border-white/30 bg-panel/60 p-4 backdrop-blur-xl">
        <div className="flex gap-2"><span className="h-2.5 w-2.5 rounded-full bg-accent"/><span className="h-2.5 w-2.5 rounded-full bg-warm"/><span className="h-2.5 w-2.5 rounded-full bg-accent2"/></div>
        <div className="mt-6 grid grid-cols-3 gap-2">
          <div className="col-span-2 h-24 rounded-2xl bg-ink/10" />
          <div className="h-24 rounded-2xl bg-panel/80" />
          <div className="h-14 rounded-2xl bg-panel/80" />
          <div className="col-span-2 h-14 rounded-2xl bg-ink/10" />
        </div>
      </div>
    </div>
  );
}
