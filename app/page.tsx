"use client";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Clock3, Code2, Download, ExternalLink, Globe2, Layers3, Linkedin, Mail, Menu, MessageCircle, Moon, Rocket, Send, ShieldCheck, Sparkles, Star, Sun, Zap, X } from "lucide-react";
import { motion } from "framer-motion";
import { Badge, ButtonLink, Card, SectionTitle } from "@/components/ui";
import { BrandMark, CaseVisual, CreativeDevice } from "@/components/visuals";
import { Float, ProgressBar, Reveal } from "@/components/motion";
import { ContactForm } from "@/components/contact-form";
import { useTheme } from "@/components/theme-provider";
import { caseStudies, packages, process, profile, services, stats, tech, testimonials, whatsappForPackage } from "@/lib/content";
import Image from "next/image";
import { useState } from "react";


const serviceIcons = [Globe2, BarChart3, Zap, Layers3];

// function Nav() {
//   const { theme, toggle } = useTheme();
//   return (
//     <header className="fixed inset-x-0 top-4 z-50 px-4">
//       <ProgressBar />
//       <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-3 shadow-soft">
//         <a href="#home" className="flex items-center gap-3">
//   <Image
//     src="/logo1.png"
//     alt="Nxtovate Logo"
//     width={42}
//     height={42}
//     className="h-10 w-10 object-contain"
//     priority
//   />
//   <div className="flex flex-col leading-none">
//     <span className="text-lg font-bold text-ink">Nxtovate</span>
//     <span className="text-[10px] uppercase tracking-widest text-soft">
//       Build • Launch • Scale
//     </span>
//   </div>
// </a>
//         <div className="hidden items-center gap-7 text-sm font-medium text-soft md:flex">
//           <a href="#work" className="hover:text-ink">Work</a><a href="#services" className="hover:text-ink">Services</a><a href="#pricing" className="hover:text-ink">Pricing</a><a href="#contact" className="hover:text-ink">Contact</a><Link href="/admin" className="hover:text-ink">Admin</Link>
//         </div>
//         <div className="flex items-center gap-2">
//           <button onClick={toggle} className="rounded-full border border-line bg-panel p-3 text-ink transition hover:-translate-y-0.5" aria-label="Toggle theme">{theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
//           <ButtonLink href={whatsappForPackage()} className="hidden sm:inline-flex">WhatsApp <MessageCircle className="ml-2 h-4 w-4" /></ButtonLink>
//           <button className="rounded-full border border-line bg-panel p-3 text-ink md:hidden"><Menu className="h-4 w-4" /></button>
//         </div>
//       </nav>
//     </header>
//   );
// }

// Add these imports if not already added:
// import { useState } from "react";
// import { X } from "lucide-react";

// function Nav() {
//   const { theme, toggle } = useTheme();
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//     { label: "Work", href: "#work" },
//     { label: "Services", href: "#services" },
//     { label: "Pricing", href: "#pricing" },
//     { label: "Contact", href: "#contact" },
//   ];

//   const closeMenu = () => setIsOpen(false);

//   return (
//     <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5">
//       <ProgressBar />

//       <nav className="glass relative mx-auto flex max-w-7xl items-center justify-between rounded-[1.8rem] px-3 py-2.5 shadow-soft sm:rounded-full sm:px-4 lg:px-5">
//         {/* Brand */}
//         <a
//           href="#home"
//           onClick={closeMenu}
//           className="group flex min-w-0 items-center gap-3 sm:gap-4"
//         >
//           <div className="relative w-20 h-30 flex shrink-0 items-center justify-center ">
//             <Image
//               src="/logo1.png"
//               alt="NXTOVATE Logo"
//               width={200}
//               height={500}
//               className=" object-contain"
//               priority
//             />
//           </div>

//           {/* <div className="min-w-0 leading-none">
//             <span className="block bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#111827] bg-clip-text text-[1.05rem] font-semibold uppercase tracking-[-0.03em] text-transparent sm:text-xl lg:text-2xl">
//               NXTOVATE
//             </span>

//             <span className="mt-1 hidden text-[8px] font-medium uppercase tracking-[0.25em] text-soft min-[390px]:block sm:text-[10px] lg:text-[11px]">
//               Innovate • Build • Elevate
//             </span>
//           </div> */}
//         </a>

//         {/* Desktop Links */}
//         <div className="hidden items-center gap-1 rounded-full border border-line bg-panel/45 p-1 text-sm font-medium text-soft backdrop-blur-xl md:flex">
//           {navLinks.map((link) => (
//             <a
//               key={link.href}
//               href={link.href}
//               className="rounded-full px-4 py-2 transition duration-300 hover:bg-ink hover:text-canvas"
//             >
//               {link.label}
//             </a>
//           ))}

//           {/* <Link
//             href="/admin"
//             className="rounded-full px-4 py-2 transition duration-300 hover:bg-ink hover:text-canvas"
//           >
//             Admin
//           </Link> */}
//         </div>

//         {/* Right Actions */}
//         <div className="flex items-center gap-2">
//           <button
//             onClick={toggle}
//             className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-ink shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:h-12 sm:w-12"
//             aria-label="Toggle theme"
//           >
//             {theme === "dark" ? (
//               <Sun className="h-4 w-4" />
//             ) : (
//               <Moon className="h-4 w-4" />
//             )}
//           </button>

//           <ButtonLink
//             href={whatsappForPackage()}
//             className="hidden h-12 px-5 lg:inline-flex"
//           >
//             WhatsApp <MessageCircle className="ml-2 h-4 w-4" />
//           </ButtonLink>

//           <button
//             onClick={() => setIsOpen((prev) => !prev)}
//             className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ink text-canvas shadow-sm transition duration-300 hover:-translate-y-0.5 md:hidden"
//             aria-label="Toggle mobile menu"
//             aria-expanded={isOpen}
//           >
//             {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <motion.div
//           initial={false}
//           animate={
//             isOpen
//               ? {
//                   opacity: 1,
//                   y: 0,
//                   scale: 1,
//                   pointerEvents: "auto",
//                 }
//               : {
//                   opacity: 0,
//                   y: -12,
//                   scale: 0.96,
//                   pointerEvents: "none",
//                 }
//           }
//           transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
//           className="absolute left-0 right-0 top-[calc(100%+0.75rem)] origin-top overflow-hidden rounded-[1.8rem] border border-line bg-panel/95 p-3 shadow-dream backdrop-blur-2xl md:hidden"
//         >
//           <div className="grid gap-2">
//             {navLinks.map((link, index) => (
//               <motion.a
//                 key={link.href}
//                 href={link.href}
//                 onClick={closeMenu}
//                 initial={false}
//                 animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
//                 transition={{ duration: 0.25, delay: isOpen ? index * 0.04 : 0 }}
//                 className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-canvas"
//               >
//                 {link.label}
//                 <ArrowRight className="h-4 w-4" />
//               </motion.a>
//             ))}

//             <motion.div
//               initial={false}
//               animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
//               transition={{ duration: 0.25, delay: isOpen ? 0.18 : 0 }}
//             >
//               <Link
//                 href="/admin"
//                 onClick={closeMenu}
//                 className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-canvas"
//               >
//                 Admin
//                 <ArrowRight className="h-4 w-4" />
//               </Link>
//             </motion.div>

//             <div className="mt-2 grid gap-2 border-t border-line pt-3">
//               <ButtonLink
//                 href={whatsappForPackage()}
//                 onClick={closeMenu}
//                 className="w-full bg-ink text-canvas"
//               >
//                 WhatsApp Now <MessageCircle className="ml-2 h-4 w-4" />
//               </ButtonLink>

//               <ButtonLink
//                 href="/Nikhil_Pandey_Proposal.pdf"
//                 onClick={closeMenu}
//                 variant="secondary"
//                 className="w-full"
//               >
//                 Download Proposal <Download className="ml-2 h-4 w-4" />
//               </ButtonLink>
//             </div>
//           </div>
//         </motion.div>
//       </nav>
//     </header>
//   );
// }

// Required imports for these two components:
// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   Download,
//   Menu,
//   MessageCircle,
//   Moon,
//   Sun,
//   X,
// } from "lucide-react";

function Nav() {
  const { theme, toggle } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5">
      <ProgressBar />

      <nav className="glass relative mx-auto flex max-w-7xl items-center justify-between rounded-[1.8rem] px-4 py-3 shadow-soft sm:rounded-full sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="group flex shrink-0 items-center"
          aria-label="NXTOVATE Home"
        >
          <div className="relative flex h-[58px] w-[150px] items-center justify-start overflow-visible rounded-2xl transition duration-300 group-hover:scale-[1.03] sm:h-[64px] sm:w-[175px] lg:h-[70px] lg:w-[190px]">
            <Image
              src="/newlogo.png"
              alt="NXTOVATE — Innovate Build Elevate"
              width={60}
              height={60}
              className=" w-60 h-16 object-contain object-left"
              priority
            />
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 rounded-full border border-line bg-panel/45 p-1 text-sm font-medium text-soft backdrop-blur-xl md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 transition duration-300 hover:bg-ink hover:text-canvas"
            >
              {link.label}
            </a>
          ))}

          {/* <Link
            href="/admin"
            className="rounded-full px-4 py-2 transition duration-300 hover:bg-ink hover:text-canvas"
          >
            Admin
          </Link> */}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={toggle}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-ink shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md sm:h-12 sm:w-12"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <ButtonLink
            href={whatsappForPackage()}
            className="hidden h-12 px-5 lg:inline-flex"
          >
            WhatsApp <MessageCircle className="ml-2 h-4 w-4" />
          </ButtonLink>

          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-ink text-canvas shadow-sm transition duration-300 hover:-translate-y-0.5 md:hidden"
            aria-label="Toggle mobile menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={
            isOpen
              ? {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  pointerEvents: "auto",
                }
              : {
                  opacity: 0,
                  y: -12,
                  scale: 0.96,
                  pointerEvents: "none",
                }
          }
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 right-0 top-[calc(100%+0.75rem)] origin-top overflow-hidden rounded-[1.8rem] border border-line bg-panel/95 p-3 shadow-dream backdrop-blur-2xl md:hidden"
        >
          <div className="mb-3 flex items-center gap-3 rounded-2xl bg-canvas/70 p-3">
            <Image
              src="/logo1.png"
              alt="NXTOVATE Logo"
              width={170}
              height={80}
              className="h-12 w-36 object-contain object-left"
              priority
            />
          </div>

          <div className="grid gap-2">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                initial={false}
                animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{
                  duration: 0.25,
                  delay: isOpen ? index * 0.04 : 0,
                }}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-canvas"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            ))}

            {/* <motion.div
              initial={false}
              animate={isOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              transition={{ duration: 0.25, delay: isOpen ? 0.18 : 0 }}
            >
              <Link
                href="/admin"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-ink transition hover:bg-ink hover:text-canvas"
              >
                Admin
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div> */}

            <div className="mt-2 grid gap-2 border-t border-line pt-3">
              <ButtonLink
                href={whatsappForPackage()}
                onClick={closeMenu}
                className="w-full bg-ink text-canvas"
              >
                WhatsApp Now <MessageCircle className="ml-2 h-4 w-4" />
              </ButtonLink>

              <ButtonLink
                href="/Nikhil_Pandey_Proposal.pdf"
                onClick={closeMenu}
                variant="secondary"
                className="w-full"
              >
                Download Proposal <Download className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}
// function Hero() {
//   return (
//     <section id="home" className="relative overflow-hidden bg-aurora pt-36 sm:pt-44">
//       <div className="absolute inset-0 bg-dots bg-[size:22px_22px] opacity-30" />
//       <motion.div className="absolute left-[8%] top-32 h-28 w-28 rounded-full bg-accent/20 blur-2xl" animate={{ x: [0, 30, 0], y: [0, -25, 0] }} transition={{ duration: 9, repeat: Infinity }} />
//       <motion.div className="absolute right-[8%] top-48 h-36 w-36 rounded-full bg-accent2/20 blur-2xl" animate={{ x: [0, -35, 0], y: [0, 20, 0] }} transition={{ duration: 11, repeat: Infinity }} />
//       <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 sm:px-6 lg:grid-cols-[1.03fr_.97fr] lg:px-8">
//         <div>
//           <Reveal><Badge className="bg-panel/60">Available for high-quality freelance projects</Badge></Reveal>
//           <Reveal delay={.08}><h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-ink sm:text-7xl lg:text-8xl">I build <span className="text-gradient">creative websites</span> that make clients say yes.</h1></Reveal>
//           <Reveal delay={.16}><p className="mt-7 max-w-2xl text-lg leading-9 text-soft sm:text-xl">I’m <span className="font-medium text-ink">Nikhil Pandey</span>, a frontend-heavy full stack engineer from Delhi. I create premium Next.js websites, SaaS dashboards and high-performance web apps that look polished, move beautifully and convert visitors into enquiries.</p></Reveal>
//           <Reveal delay={.24}><div className="mt-9 flex flex-col gap-3 sm:flex-row"><ButtonLink href={whatsappForPackage()} className="px-7 py-4">Discuss Project <ArrowRight className="ml-2 h-4 w-4" /></ButtonLink><ButtonLink href="#work" variant="secondary" className="px-7 py-4">View Work</ButtonLink><ButtonLink href="/Nikhil_Pandey_Proposal.pdf" variant="ghost" className="px-7 py-4">Proposal PDF <Download className="ml-2 h-4 w-4" /></ButtonLink></div></Reveal>
//           <Reveal delay={.32}><div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">{stats.map(([value, label]) => <Card key={label} className="rounded-3xl p-4"><div className="text-2xl font-semibold text-ink">{value}</div><div className="mt-1 text-xs font-medium uppercase tracking-wide text-soft">{label}</div></Card>)}</div></Reveal>
//         </div>
//         <Reveal delay={.12}><Float><CreativeDevice /></Float></Reveal>
//       </div>
//       <div className="relative border-y border-line bg-panel/55 py-4 marquee-mask backdrop-blur-xl"><div className="flex w-[200%] animate-marquee gap-8 text-sm font-medium uppercase tracking-[.28em] text-soft">{[...tech, ...tech].map((t, i) => <span key={`${t}-${i}`}>{t}</span>)}</div></div>
//     </section>
//   );
// }

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-aurora pt-36 sm:pt-44"
    >
      <div className="absolute inset-0 bg-dots bg-[size:22px_22px] opacity-30" />

      <motion.div
        className="absolute left-[8%] top-32 h-28 w-28 rounded-full bg-accent/20 blur-2xl"
        animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      <motion.div
        className="absolute right-[8%] top-48 h-36 w-36 rounded-full bg-accent2/20 blur-2xl"
        animate={{ x: [0, -35, 0], y: [0, 20, 0] }}
        transition={{ duration: 11, repeat: Infinity }}
      />

      {/* Brand watermark */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-28 hidden -translate-x-1/2 opacity-[0.035] blur-[0.2px] lg:block"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.035, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/logo1.png"
          alt=""
          width={900}
          height={520}
          className="h-auto w-[760px] object-contain"
          priority
        />
      </motion.div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 sm:px-6 lg:grid-cols-[1.03fr_.97fr] lg:px-8">
        <div>
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-line bg-panel/60 px-3 py-2 shadow-sm backdrop-blur-xl">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#2563eb]/10 via-[#7c3aed]/10 to-[#20c997]/10 ring-1 ring-line">
                <Image
                  src="/logo1.png"
                  alt="NXTOVATE"
                  width={70}
                  height={70}
                  className="h-7 w-7 object-contain"
                  priority
                />
              </div>

              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-soft">
                Available for high-quality freelance projects
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-accent to-accent2" />
              <span className="text-xs font-medium uppercase tracking-[0.34em] text-soft">
                NXTOVATE
              </span>
              <div className="h-px w-10 bg-gradient-to-r from-accent2 to-warm" />
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-ink sm:text-7xl lg:text-8xl">
              I build{" "}
              <span className="text-gradient">creative websites</span> that
              make clients say yes.
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-soft sm:text-xl">
              Through{" "}
              <span className="font-medium text-ink">NXTOVATE</span>, I help
              businesses innovate, build and elevate their digital presence with
              premium Next.js websites, SaaS dashboards and high-performance web
              apps that look polished, move beautifully and convert visitors
              into enquiries.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {["Innovate", "Build", "Elevate"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-panel/65 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-soft shadow-sm backdrop-blur-xl"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={whatsappForPackage()} className="px-7 py-4">
                Discuss Project <ArrowRight className="ml-2 h-4 w-4" />
              </ButtonLink>

              <ButtonLink href="#work" variant="secondary" className="px-7 py-4">
                View Work
              </ButtonLink>

              <ButtonLink
                href="/Nikhil_Pandey_Proposal.pdf"
                variant="ghost"
                className="px-7 py-4"
              >
                Proposal PDF <Download className="ml-2 h-4 w-4" />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(([value, label]) => (
                <Card key={label} className="rounded-3xl p-4">
                  <div className="text-2xl font-semibold text-ink">{value}</div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wide text-soft">
                    {label}
                  </div>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="relative">
            {/* Brand badge on visual */}
            <motion.div
              className="absolute -left-3 -top-5 z-10 hidden rounded-[1.4rem] border border-line bg-panel/80 p-3 shadow-dream backdrop-blur-xl sm:block lg:-left-8"
              animate={{ y: [0, -8, 0], rotate: [0, -1, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/logo1.png"
                alt="NXTOVATE Logo"
                width={170}
                height={90}
                className="h-14 w-32 object-contain"
                priority
              />
            </motion.div>

            <Float>
              <CreativeDevice />
            </Float>
          </div>
        </Reveal>
      </div>

      <div className="relative border-y border-line bg-panel/55 py-4 marquee-mask backdrop-blur-xl">
        <div className="flex w-[200%] animate-marquee gap-8 text-sm font-medium uppercase tracking-[.28em] text-soft">
          {[...tech, ...tech].map((t, i) => (
            <span key={`${t}-${i}`}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return <section id="services" className="px-4 py-24 sm:px-6 lg:px-8"><Reveal><SectionTitle eyebrow="Services" title="Creative design + serious engineering">Perfect for business owners, founders and agencies who need a developer who understands visual quality, conversion and production code.</SectionTitle></Reveal><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">{services.map((s, i) => { const Icon = serviceIcons[i]; return <Reveal key={s.title} delay={i*.08}><Card className="group h-full hover:-translate-y-2 hover:shadow-dream"><div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-white shadow-mint"><Icon className="h-7 w-7" /></div><h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{s.title}</h3><p className="mt-3 text-sm leading-7 text-soft">{s.desc}</p><ul className="mt-5 space-y-2 text-sm font-medium text-ink">{s.points.map((p) => <li key={p} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent2" /> {p}</li>)}</ul></Card></Reveal>})}</div></section>;
}

function Work() {
  return <section id="work" className="relative overflow-hidden bg-ink px-4 py-24 text-canvas sm:px-6 lg:px-8"><div className="absolute inset-0 bg-mesh opacity-80" /><div className="relative"><Reveal><SectionTitle eyebrow="Proof" title="Work that tells a story"><span className="text-canvas/70">Case studies show the problem, technology, result and business impact — so clients understand why the work matters.</span></SectionTitle></Reveal><div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">{caseStudies.map((p, index) => <Reveal key={p.slug} delay={(index%2)*.08}><Link href={`/work/${p.slug}`} className={`case-card block h-full rounded-dream border border-white/10 bg-white/[.06] p-4 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:bg-white/[.09] ${index === 0 ? 'lg:col-span-2' : ''}`}><div className="grid gap-6 md:grid-cols-[.9fr_1.1fr]"><CaseVisual index={index} /><div className="p-2"><div className="mb-4 flex flex-wrap items-center gap-3"><span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-canvas/80">{p.type}</span><span className="rounded-full bg-accent2/20 px-3 py-1 text-xs font-medium uppercase tracking-widest text-accent2">{p.metric}</span></div><h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3><p className="mt-4 text-sm leading-7 text-canvas/70">{p.desc}</p><div className="mt-5 flex flex-wrap gap-2">{p.stack.slice(0,5).map((t)=><span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-canvas/75">{t}</span>)}</div><div className="mt-6 inline-flex items-center text-sm font-medium text-warm">Read case study <ArrowRight className="ml-2 h-4 w-4" /></div></div></div></Link></Reveal>)}</div></div></section>;
}

function Process() {
  return <section className="px-4 py-24 sm:px-6 lg:px-8"><Reveal><SectionTitle eyebrow="Process" title="Smooth process. Clear communication.">You know exactly what happens next, what I need from you, and when you can expect the first preview.</SectionTitle></Reveal><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">{process.map(([n, title, desc], i) => <Reveal key={n} delay={i*.08}><Card className="relative h-full overflow-hidden hover:-translate-y-2"><div className="absolute -right-5 -top-8 text-8xl font-semibold text-soft/10">{n}</div><div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/12 font-medium text-accent">{n}</div><h3 className="relative mt-6 text-xl font-semibold">{title}</h3><p className="relative mt-3 text-sm leading-7 text-soft">{desc}</p></Card></Reveal>)}</div></section>;
}

function TrustTestimonials() {
  const items = [{ icon: Rocket, title: "Fast execution", desc: "Quick demos, quick previews, quick handover." },{ icon: ShieldCheck, title: "Clean scope", desc: "Clear inclusions, timeline and revision rules." },{ icon: Code2, title: "Production mindset", desc: "Performance, maintainability and deployment quality." },{ icon: Clock3, title: "Reliable updates", desc: "Progress messages so clients feel confident." }];
  return <section className="px-4 py-24 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]"><Reveal><div><Badge>Trust layer</Badge><h2 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Professional, but still creative.</h2><p className="mt-5 text-lg leading-8 text-soft">The new design uses calmer colors, smoother typography and heavier motion so your portfolio feels premium instead of irritating.</p><div className="mt-8 grid gap-4">{testimonials.map((t)=><Card key={t.name} className="p-5"><div className="flex gap-1 text-warm">{Array.from({length:5}).map((_,i)=><Star key={i} className="h-4 w-4 fill-current" />)}</div><p className="mt-3 text-sm leading-7 text-soft">“{t.quote}”</p><p className="mt-3 text-sm font-medium text-ink">{t.name} · {t.company}</p></Card>)}</div></div></Reveal><div className="grid gap-5 sm:grid-cols-2">{items.map((item,i)=><Reveal key={item.title} delay={i*.07}><Card className="h-full"><item.icon className="h-7 w-7 text-accent"/><h3 className="mt-4 font-semibold text-ink">{item.title}</h3><p className="mt-2 text-sm leading-7 text-soft">{item.desc}</p></Card></Reveal>)}</div></div></section>;
}

function Pricing() {
  return <section id="pricing" className="bg-gradient-to-b from-transparent to-accent/10 px-4 py-24 sm:px-6 lg:px-8"><Reveal><SectionTitle eyebrow="Packages" title="One-click packages for client conversion">Clients can instantly choose a package and message you on WhatsApp with the selected service.</SectionTitle></Reveal><div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">{packages.map((p,i) => <Reveal key={p.name} delay={i*.08}><Card className={`h-full ${p.highlighted ? "border-accent/50 bg-ink text-canvas shadow-dream" : ""}`}><h3 className="text-2xl font-semibold">{p.name}</h3><div className={`mt-4 text-4xl font-semibold ${p.highlighted ? 'text-warm' : 'text-accent'}`}>{p.price}</div><p className={`mt-4 text-sm leading-7 ${p.highlighted ? 'text-canvas/70' : 'text-soft'}`}>{p.desc}</p><ul className="mt-6 space-y-3 text-sm font-medium">{p.features.map((f)=><li key={f} className="flex gap-2"><CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlighted ? 'text-accent2' : 'text-accent2'}`} />{f}</li>)}</ul><ButtonLink href={whatsappForPackage(p.name)} className={`mt-7 w-full ${p.highlighted ? 'bg-canvas text-ink' : ''}`}>Choose {p.name} <Send className="ml-2 h-4 w-4" /></ButtonLink></Card></Reveal>)}</div></section>;
}

function Contact() {
  return <section id="contact" className="px-4 pb-10 pt-20 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink text-canvas shadow-dream"><div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[1fr_.9fr] lg:p-16"><Reveal><div><Badge className="border-white/10 bg-white/10 text-canvas/70">Ready when you are</Badge><h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">Tell me your project. I’ll reply with the best plan.</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-canvas/70">Use the real contact form below, download the proposal PDF, or directly choose a WhatsApp package.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/Nikhil_Pandey_Proposal.pdf" className="bg-warm text-ink hover:bg-warm/90">Download Proposal <Download className="ml-2 h-4 w-4" /></ButtonLink><ButtonLink href={`mailto:${profile.email}`} variant="secondary">Email Me <Mail className="ml-2 h-4 w-4" /></ButtonLink></div><div className="mt-8 space-y-3 text-sm text-canvas/75"><p><b>Email:</b> {profile.email}</p><p><b>Phone:</b> {profile.phone}</p><p><b>Location:</b> {profile.location}</p><p className="flex gap-3"><Link href={profile.linkedin} className="inline-flex items-center gap-2 hover:text-warm"><Linkedin className="h-4 w-4" /> LinkedIn</Link><Link href={profile.portfolio} className="inline-flex items-center gap-2 hover:text-warm"><ExternalLink className="h-4 w-4" /> Old portfolio</Link></p></div></div></Reveal><Reveal delay={.1}><div className="rounded-dream bg-canvas p-4 text-ink sm:p-6"><ContactForm /></div></Reveal></div></div><footer className="mx-auto flex max-w-7xl flex-col gap-3 px-2 py-8 text-sm text-soft sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Nikhil Pandey.</p><p className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-accent" /> Copyright © 2026 Made with ❤️ by Nxtovate</p></footer></section>;
}

export default function Page() {
  return <main><Nav /><Hero /><Services /><Work /><Process /><TrustTestimonials /><Pricing /><Contact /></main>;
}
