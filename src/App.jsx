import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Printer, 
  Layers, 
  Sparkles, 
  Terminal, 
  Calendar, 
  Check, 
  ArrowUpRight, 
  Clock, 
  Shield, 
  ArrowRight,
  Circle,
  Quote,
  Star,
  Mail,
  Phone,
  MapPin,
  Share2,
  Globe,
  ChevronLeft,
  Video,
  Camera,
  Mic,
  Image,
  Heart
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Utility class helper
function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// 1. ELEGANT SHAPE (Floating Geometric Capsule)
function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -150,
        rotate: rotate - 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: rotate,
      }}
      transition={{
        duration: 2.4,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute pointer-events-none", className)}
    >
      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          width,
          height,
        }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r to-transparent",
            gradient,
            "backdrop-blur-[3px] border-2 border-white/[0.12]",
            "shadow-[0_8px_32px_0_rgba(255,255,255,0.06)]",
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent_70%)]"
          )}
        />
      </motion.div>
    </motion.div>
  );
}

// 2. HERO GEOMETRIC (Simplified & Desensitized)
function HeroGeometric({
  badge = "Sua Gráfica Expressa em Belo Horizonte",
  title1 = "Banners, Lonas e Adesivos",
  title2 = "Prontos em até 1 Hora",
  ctaText = "Solicitar Orçamento via WhatsApp",
  ctaLink = "https://wa.me/5531999252599?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20rápido.",
}) {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5 + i * 0.2,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.04] via-transparent to-rose-500/[0.03] blur-3xl pointer-events-none" />

      {/* Floating Geometric Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ElegantShape
          delay={0.3}
          width={600}
          height={140}
          rotate={12}
          gradient="from-indigo-500/[0.12]"
          className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]"
        />

        <ElegantShape
          delay={0.5}
          width={500}
          height={120}
          rotate={-15}
          gradient="from-rose-500/[0.12]"
          className="right-[-5%] md:right-[0%] top-[60%] md:top-[65%]"
        />

        <ElegantShape
          delay={0.4}
          width={300}
          height={80}
          rotate={-8}
          gradient="from-violet-500/[0.12]"
          className="left-[5%] md:left-[10%] bottom-[12%] md:bottom-[15%]"
        />

        <ElegantShape
          delay={0.6}
          width={200}
          height={60}
          rotate={20}
          gradient="from-amber-500/[0.12]"
          className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]"
        />

        <ElegantShape
          delay={0.7}
          width={150}
          height={40}
          rotate={-25}
          gradient="from-cyan-500/[0.10]"
          className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 md:mb-10"
        >
          <Circle className="h-2 w-2 fill-gold animate-pulse" />
          <span className="text-xs font-mono text-white/70 tracking-widest uppercase">
            {badge}
          </span>
        </motion.div>

        {/* Title */}
        <motion.div
          custom={1}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
        >
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-extrabold mb-8 md:mb-12 tracking-tight font-serif">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80 block">
              {title1}
            </span>
            <span
              className={cn(
                "bg-clip-text text-transparent bg-gradient-to-r from-gold via-white/90 to-gold block mt-2 text-2xl sm:text-5xl md:text-7xl font-light"
              )}
            >
              {title2}
            </span>
          </h1>
        </motion.div>

        {/* CTA (Single centered button) */}
        <motion.div
          custom={2}
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center items-center"
        >
          <a
            href={ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic inline-flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-slate-100 font-mono text-xs uppercase tracking-widest rounded-full transition-all duration-300 font-bold"
          >
            {ctaText}
            <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>

      {/* Shadow overlay at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />
    </div>
  );
}

// 3. FEATURE STEPS (Stepped Production Timeline)
function FeatureSteps({
  features,
  className,
  title = "Nosso Processo de Manufatura",
  autoPlayInterval = 4000,
}) {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (autoPlayInterval / 100));
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [progress, features.length, autoPlayInterval]);

  return (
    <div className={cn("p-8 md:p-20 bg-white", className)}>
      <div className="max-w-6xl mx-auto w-full">
        <span className="text-gold font-mono text-xs tracking-widest uppercase block text-center mb-3 font-semibold">DO INSUMO À GALERIA</span>
        <h2 className="text-3xl md:text-5xl font-serif text-midnight font-bold mb-16 text-center tracking-tight">
          {title}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Steps List */}
          <div className="lg:col-span-5 space-y-6">
            {features.map((feature, index) => {
              const isActive = index === currentFeature;
              return (
                <div
                  key={index}
                  onClick={() => {
                    setCurrentFeature(index);
                    setProgress(0);
                  }}
                  className="flex items-start gap-6 cursor-pointer group"
                >
                  <div className="relative shrink-0 mt-1">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                        isActive
                          ? "bg-midnight border-midnight text-white scale-105 shadow-md shadow-midnight/15"
                          : "bg-slate-50 border-slate-200 text-slate-400 group-hover:border-slate-400"
                      )}
                    >
                      {index < currentFeature ? (
                        <span className="text-sm font-bold text-gold">✓</span>
                      ) : (
                        <span className="text-xs font-mono font-semibold">0{index + 1}</span>
                      )}
                    </div>
                    
                    {/* Step connecting vertical line */}
                    {index < features.length - 1 && (
                      <div className="absolute top-10 left-5 -translate-x-1/2 w-[2px] h-16 bg-slate-100">
                        {isActive && (
                          <motion.div 
                            className="w-full bg-gold origin-top"
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: progress / 100 }}
                            style={{ height: '100%' }}
                            transition={{ ease: "linear" }}
                          />
                        )}
                        {index < currentFeature && (
                          <div className="w-full h-full bg-midnight" />
                        )}
                      </div>
                    )}
                  </div>

                  <div className="flex-1 pb-4">
                    <h3 
                      className={cn(
                        "text-lg font-bold font-sans transition-colors duration-300",
                        isActive ? "text-midnight" : "text-slate-400 group-hover:text-slate-600"
                      )}
                    >
                      {feature.title}
                    </h3>
                    <p 
                      className={cn(
                        "text-xs leading-relaxed mt-2 transition-all duration-300",
                        isActive ? "text-slate-600 font-light" : "text-slate-400 line-clamp-1 group-hover:text-slate-500"
                      )}
                    >
                      {feature.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Animated 3D image block */}
          <div className="lg:col-span-7 relative h-[280px] md:h-[420px] overflow-hidden rounded-[2.5rem] border border-slate-200/60 bg-slate-50 shadow-2xl">
            <AnimatePresence mode="wait">
              {features.map(
                (feature, index) =>
                  index === currentFeature && (
                    <motion.div
                      key={index}
                      className="absolute inset-0 w-full h-full"
                      initial={{ y: 60, opacity: 0, rotateX: -15 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -60, opacity: 0, rotateX: 15 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-full object-cover pointer-events-none"
                      />
                      {/* Gradient Bottom overlay */}
                      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-midnight/70 via-midnight/20 to-transparent pointer-events-none" />
                      
                      {/* Tag label */}
                      <div className="absolute bottom-6 left-6 z-10 bg-white/15 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                        <span className="text-[10px] font-mono tracking-widest text-white uppercase font-semibold">
                          {feature.step}
                        </span>
                      </div>
                    </motion.div>
                  ),
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// STATS COUNTER COMPONENT
function StatCounter({ end, suffix = '', label, prefix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 2200;
          const step = Math.ceil(end / (duration / 16));
          const timer = setInterval(() => {
            start += step;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-7xl font-serif font-extrabold text-midnight tracking-tight">
        {prefix}{count.toLocaleString('pt-BR')}{suffix}
      </div>
      <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mt-3">{label}</div>
    </div>
  );
}

// FAQ ITEM COMPONENT
function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200/60 py-5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="font-serif text-base md:text-lg font-bold text-midnight group-hover:text-gold transition-colors duration-200">
          {question}
        </span>
        <span className="ml-4 shrink-0 text-gold text-xl font-light">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="mt-3 text-xs md:text-sm text-slate-600 font-light leading-relaxed pr-6 whitespace-pre-line">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  const [scrollActive, setScrollActive] = useState(false);
  const protocolSectionRef = useRef(null);

  // Features data for FeatureSteps component (Expresso focused)
  const printingProcessSteps = [
    {
      step: "01 // IMPRESSÃO EXPRESSA",
      title: "Banners, Lonas e Adesivos",
      content: "Lonas para fachadas, banners promocionais e wind banners prontos em até 1 hora com tintas UV resistentes e acabamento completo (ilhós, bastão e corda).",
      image: "/placeholder.png"
    },
    {
      step: "02 // RECORTE DIGITAL MILIMÉTRICO",
      title: "Adesivos Personalizados",
      content: "Adesivos em vinil fosco ou brilho para vitrines, frotas de veículos, rótulos e sinalizações com recorte eletrônico preciso de alta durabilidade.",
      image: "/placeholder.png"
    },
    {
      step: "03 // RESOLUÇÃO DE ALTO IMPACTO",
      title: "Impressão Digital e Promocionais",
      content: "Cartões de visita, panfletos, folders, flyers e cartazes em tempo recorde com papel couchê premium e fidelidade absoluta de cores das impressoras Konica Minolta.",
      image: "/placeholder.png"
    },
    {
      step: "04 // SINALIZAÇÃO ROBUSTA",
      title: "Placas em PVC, ACM e Acrílico",
      content: "Placas de identificação, sinalizações internas, placas industriais e comunicação visual completa para dar autoridade e destaque ao seu negócio.",
      image: "/placeholder.png"
    }
  ];

  // Navbar Scroll Transition (Appears only after Hero section)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight - 150) {
        setScrollActive(true);
      } else {
        setScrollActive(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sticky Stacking Cards GSAP Animation
  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        
        gsap.to(card, {
          scale: 0.9,
          opacity: 0.4,
          filter: 'blur(16px)',
          ease: 'none',
          scrollTrigger: {
            trigger: cards[index + 1],
            start: 'top 80%',
            end: 'top 25%',
            scrub: true,
          }
        });
      });
    }, protocolSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen text-slate-900 bg-white">
      {/* Noise Overlay Global */}
      <div className="noise-overlay" />

      {/* NAVBAR — "A Ilha Flutuante" (Scroll-dependent Slide-In) */}
      <nav 
        className={cn(
          "fixed left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl rounded-full transition-all duration-500 ease-out py-3 px-6 md:px-8 mt-6 bg-white/85 border border-slate-200/50 shadow-[0_10px_30px_-10px_rgba(10,17,40,0.08)] backdrop-blur-xl", 
          scrollActive ? "translate-y-0 opacity-100 pointer-events-auto" : "-translate-y-28 opacity-0 pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-serif text-base md:text-lg font-extrabold tracking-widest text-midnight uppercase transition-colors group-hover:text-gold">
              GRÁFICA EXPRESSO
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 font-mono text-[10px] tracking-wider uppercase text-slate-600">
            <a href="#processo" className="hover:text-gold hover-lift duration-200">Serviços</a>
            <a href="#diferenciais" className="hover:text-gold hover-lift duration-200">Diferenciais</a>
            <a href="#protocolo" className="hover:text-gold hover-lift duration-200">Agilidade</a>
            <a href="#portfolio" className="hover:text-gold hover-lift duration-200">Portfólio</a>
          </div>

          <div>
            <a 
              href="https://wa.me/5531999252599?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20rápido."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic btn-slide inline-flex items-center justify-center text-[10px] font-mono tracking-widest uppercase border border-midnight px-5 py-2.5 rounded-full text-midnight hover:text-white transition-colors duration-300"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </nav>

      {/* B. HERO SECTION — HeroGeometric */}
      <HeroGeometric 
        badge="Sua Gráfica Expressa em Belo Horizonte"
        title1="Impressões Rápidas e Banners"
        title2="Prontos em até 1 Hora"
        ctaText="Falar no WhatsApp"
        ctaLink="https://wa.me/5531999252599?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20rápido."
      />

      {/* C. FEATURE STEPS SECTION (White background) */}
      <section id="processo" className="bg-white border-b border-slate-100">
        <FeatureSteps features={printingProcessSteps} />
      </section>

      {/* D. DIFFERENTIALS — Diferenciais Expresso */}
      <section id="diferenciais" className="relative bg-white py-28 md:py-36 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold font-mono text-xs tracking-widest uppercase font-semibold">POR QUE A EXPRESSO?</span>
            <h2 className="text-3xl md:text-5xl font-serif text-midnight font-bold mt-2 tracking-tight">Agilidade sem dor de cabeça</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mt-8">
            {/* Left: Standard Card */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-[2rem] p-8 md:p-12 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">Mercado Comum</span>
                </div>
                <h3 className="text-2xl font-serif text-slate-400 font-bold mb-4">Gráficas Convencionais</h3>
                <p className="text-xs text-slate-500 font-light leading-relaxed">
                  Prazos extensos de 3 a 5 dias úteis, processos burocráticos para emissão de notas e boletos B2B, falta de suporte técnico ágil e atrasos constantes que atrasam suas campanhas.
                </p>
              </div>
              <div className="mt-8 text-[10px] font-mono text-slate-400">
                01 // Demora e burocracia
              </div>
            </div>

            {/* Right: Expresso Card */}
            <div className="bg-midnight border border-slate-800 rounded-[2rem] p-8 md:p-12 flex flex-col justify-between shadow-xl text-white">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
                  <span className="text-[10px] font-mono text-gold tracking-widest uppercase">Diferencial Expresso</span>
                </div>
                <h3 className="text-2xl font-serif text-white font-bold mb-4">Produção Expressa e Segurança</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Banners, lonas e adesivos prontos em até 1 hora. Toda a documentação e certidões fiscais em dia para atender sua empresa ou evento sem complicações ou riscos contratuais.
                </p>
              </div>
              <div className="mt-8 text-[10px] font-mono text-gold font-bold">
                02 // Agilidade e Faturamento Facilitado
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. PROTOCOL — Sticky Stacking (Express Delivery Protocol) */}
      <section id="protocolo" ref={protocolSectionRef} className="relative bg-ivory-warm py-28 md:py-40 z-10 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-gold font-mono text-xs tracking-widest uppercase font-semibold">COMO TRABALHAMOS</span>
            <h2 className="text-3xl md:text-5xl font-serif text-midnight mt-4 tracking-tight font-bold">Protocolo de Agilidade</h2>
          </div>
          
          <div className="relative flex flex-col gap-20">
            {/* Step 1 */}
            <div className="protocol-card sticky top-28 bg-midnight border border-slate-800 rounded-[2.5rem] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between shadow-2xl gap-8 overflow-hidden h-[450px] text-white">
              <div className="max-w-md">
                <span className="font-mono text-gold text-xs tracking-widest uppercase">PROCESSO — 01</span>
                <h3 className="text-2xl md:text-3xl font-serif text-white mt-2 mb-4 font-bold">Envio Técnico e Validação</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Envie sua arte em PDF/X-1a ou imagem pelo WhatsApp. Nossa equipe técnica de pré-impressão faz a checagem imediata de sangrias, margens e resolução para garantir qualidade sem erros.
                </p>
              </div>
              
              {/* Rotating Helix SVG Graphic */}
              <div className="w-56 h-56 flex items-center justify-center relative shrink-0">
                <svg className="w-full h-full animate-[spin_45s_linear_infinite]" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="80" stroke="#C9A84C" strokeWidth="1" strokeDasharray="8 6" opacity="0.3"/>
                  <circle cx="100" cy="100" r="60" stroke="#FAF9F5" strokeWidth="1.5" strokeDasharray="16 10 4 10" opacity="0.6"/>
                  <circle cx="100" cy="100" r="40" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.8"/>
                </svg>
                <div className="absolute animate-[spin_20s_linear_infinite_reverse]">
                   <svg width="90" height="90" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <polygon points="50,15 85,80 15,80" stroke="#FAF9F5" strokeWidth="1.5" strokeDasharray="2 3" opacity="0.7"/>
                   </svg>
                </div>
                <span className="absolute font-mono text-gold text-sm font-bold">01</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="protocol-card sticky top-32 bg-midnight border border-slate-800 rounded-[2.5rem] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between shadow-2xl gap-8 overflow-hidden h-[450px] text-white">
              <div className="max-w-md">
                <span className="font-mono text-gold text-xs tracking-widest uppercase">PROCESSO — 02</span>
                <h3 className="text-2xl md:text-3xl font-serif text-white mt-2 mb-4 font-bold">Impressão Digital & Plotagem Express</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  O material entra imediatamente em produção. Plotters Mimaki de alta precisão rodam banners e adesivos UV, enquanto prensas digitais cuidam dos cartões e panfletos promocionais.
                </p>
              </div>
              
              {/* Laser Sweep Grid Animation */}
              <div className="w-56 h-56 flex items-center justify-center relative bg-midnight-deep/90 border border-slate-800 rounded-3xl overflow-hidden shrink-0">
                <svg className="w-full h-full opacity-35" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                     <pattern id="gridPattern" width="16" height="16" patternUnits="userSpaceOnUse">
                       <circle cx="2" cy="2" r="1.2" fill="#FAF9F5" />
                     </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#gridPattern)" />
                </svg>
                
                {/* Sweep Laser Line */}
                <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent shadow-[0_0_15px_rgba(201,168,76,0.8)] animate-scan w-full" style={{ top: 0 }} />
                
                <span className="absolute font-mono text-gold text-sm font-bold bg-midnight-deep/90 px-3 py-1.5 rounded-full border border-slate-800">02</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="protocol-card sticky top-36 bg-midnight border border-slate-800 rounded-[2.5rem] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between shadow-2xl gap-8 overflow-hidden h-[450px] text-white">
              <div className="max-w-md">
                <span className="font-mono text-gold text-xs tracking-widest uppercase">PROCESSO — 03</span>
                <h3 className="text-2xl md:text-3xl font-serif text-white mt-2 mb-4 font-bold">Acabamento Rápido & Entrega Expressa</h3>
                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  Realizamos a aplicação de ilhós, bastão ou corte eletrônico final. O material é embalado e imediatamente despachado por motoboy contratado para entrega expressa em toda BH e região.
                </p>
              </div>
              
              {/* EKG / Waveform Animation */}
              <div className="w-56 h-56 flex items-center justify-center relative bg-midnight-deep/90 border border-slate-800 rounded-3xl overflow-hidden shrink-0">
                <svg className="w-[85%] h-1/2" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 50 L40 50 L50 30 L60 70 L70 50 L110 50 L120 10 L135 90 L150 50 L200 50" stroke="#C9A84C" strokeWidth="1" opacity="0.2"/>
                  <path 
                    d="M0 50 L40 50 L50 30 L60 70 L70 50 L110 50 L120 10 L135 90 L150 50 L200 50" 
                    stroke="#FAF9F5" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="stroke-dash-glow"
                  />
                </svg>
                <span className="absolute font-mono text-gold text-sm font-bold bg-midnight-deep/90 px-3 py-1.5 rounded-full border border-slate-800">03</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. PORTFOLIO SHOWCASE — Grade de Artes Impressas */}
      <section id="portfolio" className="py-24 md:py-36 bg-ivory-warm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold font-mono text-xs tracking-widest uppercase font-semibold">PORTFÓLIO DE PROJETOS</span>
            <h2 className="text-3xl md:text-5xl font-serif text-midnight font-bold mt-2 tracking-tight">Qualidade Profissional Entregue</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { img: '/placeholder.png', cat: 'Comunicação Visual', title: 'Banners e Wind Banners Express' },
              { img: '/placeholder.png', cat: 'Recorte Digital', title: 'Adesivos de Vitrine e Decalques' },
              { img: '/placeholder.png', cat: 'Material Promocional', title: 'Folders, Panfletos e Flyers' },
              { img: '/placeholder.png', cat: 'Estruturas Rígidas', title: 'Placas em ACM e PVC Personalizadas' },
              { img: '/placeholder.png', cat: 'Identidade Corporativa', title: 'Cartões de Visita Premium e Papelaria' },
              { img: '/placeholder.png', cat: 'Sinalização e Fachada', title: 'Impressão de Lona UV com Ilhós' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="group relative overflow-hidden rounded-[2rem] aspect-[4/3] cursor-pointer shadow-sm hover:shadow-lg transition-shadow duration-300"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <span className="text-[9px] font-mono text-gold uppercase tracking-widest">{item.cat}</span>
                  <h4 className="text-sm font-serif font-bold text-white mt-1">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* H. TESTIMONIALS — Instagram Direct Mockup Style */}
      <section className="py-24 md:py-36 bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold font-mono text-xs tracking-widest uppercase font-semibold">FEEDBACK DOS CLIENTES</span>
            <h2 className="text-3xl md:text-5xl font-serif text-midnight font-bold mt-2 tracking-tight">Directs Recebidos</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            {[
              {
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
                username: 'arqbh_projetos',
                role: 'ARQBH Arquitetura',
                messages: [
                  { type: 'received', text: 'Oi equipe! O banner e os adesivos da fachada já chegaram aqui no escritório.' },
                  { type: 'received', text: 'Que velocidade surreal! Ficou pronto e foi entregue por motoboy em menos de 1h30m 😱' },
                  { type: 'sent', text: 'Maravilha! Nosso protocolo express de impressão Mimaki entra em ação no momento em que vocês fecham a arte!' },
                  { type: 'received', text: 'Sensacional, salvou a nossa entrega da proposta B2B de hoje.' }
                ]
              },
              {
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
                username: 'marketing_pratique',
                role: 'Pratique Fitness',
                messages: [
                  { type: 'received', text: 'Eai pessoal, passando pra agradecer os flyers e cartazes promocionais.' },
                  { type: 'received', text: 'Fidelidade de cores perfeita nas impressoras digitais e o papel couchê de alta gramatura dá outro nível pro panfleto.' },
                  { type: 'sent', text: 'Valeu demais! Rodamos na Konica Minolta para garantir a máxima resolução e fidelidade de cor das suas artes.' },
                  { type: 'received', text: 'Show! Vamos rodar os adesivos de vitrine das próximas unidades com vocês também.' }
                ]
              },
              {
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80',
                username: 'vilma_alimentos_oficial',
                role: 'Vilma Alimentos',
                messages: [
                  { type: 'received', text: 'Boa tarde! Chegaram os banners e as lonas para o evento institucional de hoje.' },
                  { type: 'received', text: 'Impecável. Acabamento de bastão e ilhós super resistente. Toda a documentação e faturamento B2B chegaram certinho também.' },
                  { type: 'sent', text: 'Olá! Agradecemos a confiança. Mantemos toda a documentação fiscal regularizada para atender empresas sem burocracia.' }
                ]
              }
            ].map((chat, i) => (
              <div key={i} className="w-full max-w-[340px] aspect-[9/16] bg-black border border-zinc-800 rounded-[2.5rem] flex flex-col justify-between overflow-hidden shadow-2xl p-4 text-white relative">
                
                {/* Header do Direct */}
                <div className="flex items-center justify-between pb-3 border-b border-zinc-900 shrink-0">
                  <div className="flex items-center gap-3">
                    <ChevronLeft size={20} className="text-white cursor-pointer" />
                    <img src={chat.avatar} alt={chat.username} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold font-mono tracking-tight blur-[2.5px] select-none opacity-85">{chat.username}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      </div>
                      <span className="text-[9px] text-zinc-500 font-light block leading-none">{chat.role}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-zinc-400">
                    <Phone size={14} className="hover:text-white cursor-pointer" />
                    <Video size={14} className="hover:text-white cursor-pointer" />
                  </div>
                </div>

                {/* Área de Conversa */}
                <div className="flex-1 overflow-y-auto py-4 space-y-3 flex flex-col justify-end min-h-0">
                  {chat.messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        "text-[11px] px-3.5 py-2.5 rounded-2xl max-w-[78%] leading-relaxed",
                        msg.type === 'received' 
                          ? "bg-[#262626] text-white self-start rounded-tl-sm"
                          : "bg-[#3797f0] text-white self-end rounded-tr-sm"
                      )}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>

                {/* Footer do Direct Input */}
                <div className="pt-3 border-t border-zinc-900 shrink-0">
                  <div className="flex items-center justify-between bg-zinc-950 border border-zinc-850 rounded-full px-4 py-2.5 text-zinc-500 text-[10px]">
                    <div className="flex items-center gap-2">
                      <Camera size={14} className="text-white shrink-0" />
                      <span>Enviar mensagem...</span>
                    </div>
                    <div className="flex items-center gap-3 text-zinc-400">
                      <Mic size={14} className="cursor-pointer hover:text-white" />
                      <Image size={14} className="cursor-pointer hover:text-white" />
                      <Heart size={14} className="cursor-pointer hover:text-rose-500" />
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. ORCAMENTO / CTA */}
      <section id="orcamento" className="py-28 bg-midnight text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-gold font-mono text-xs tracking-widest uppercase block mb-4">INICIAR BRIEFING</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-6 text-white leading-tight font-bold">
            Precisa de impressões
            <br /><span className="italic font-light text-gold">em tempo recorde?</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto mb-12 leading-relaxed font-light">
            Banners, lonas e adesivos prontos em até 1 hora. Fale diretamente com nossa equipe no WhatsApp, envie sua arte e garanta sua entrega expressa sem atrasos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="https://wa.me/5531999252599?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20rápido."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic px-8 py-4 bg-white text-black hover:bg-slate-100 font-mono text-xs uppercase tracking-widest rounded-full font-bold shadow-xl flex items-center gap-3"
            >
              Falar no WhatsApp
              <ArrowRight size={14} />
            </a>
            <a 
              href="mailto:arte@graficaexpresso.com.br"
              className="btn-magnetic px-8 py-4 border border-slate-700 hover:border-slate-500 text-slate-300 font-mono text-xs uppercase tracking-widest rounded-full"
            >
              arte@graficaexpresso.com.br
            </a>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 md:py-36 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-gold font-mono text-xs tracking-widest uppercase font-semibold">DÚVIDAS FREQUENTES</span>
            <h2 className="text-3xl md:text-5xl font-serif text-midnight font-bold mt-2 tracking-tight">Perguntas Frequentes</h2>
          </div>

          <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-slate-200/50">
            {[
              {
                q: "Qual o prazo para a produção expressa em Belo Horizonte?",
                a: "Materiais como banners promocionais, lonas com ilhós e adesivos recortados em vinil podem ser produzidos em até 1 hora, desde que o arquivo de arte seja enviado fechado e validado pela nossa equipe de pré-impressão via WhatsApp."
              },
              {
                q: "A Gráfica Expresso atende empresas e realiza faturamento corporativo?",
                a: "Sim! Somos focados no atendimento B2B e corporativo. Oferecemos faturamento mensal facilitado para empresas parceiras e mantemos toda a documentação, certidões fiscais e relatórios contratuais rigorosamente regularizados."
              },
              {
                q: "Como é realizada a entrega dos materiais em BH?",
                a: "Realizamos envios diários expressos via motoboy contratado para toda a região metropolitana de Belo Horizonte, ou você pode optar por retirar o material diretamente no nosso balcão."
              },
              {
                q: "Quais formatos de arquivos são recomendados para envio?",
                a: "Para garantir agilidade de produção e fidelidade máxima de cores, recomendamos o envio de arquivos fechados em PDF/X-1a, imagens em JPG/PNG em alta resolução, ou artes em CorelDraw/Illustrator convertidas em curvas."
              },
              {
                q: "A Gráfica Expresso faz adesivo recortado e wind banners?",
                a: "Sim, fazemos recorte digital preciso milimétrico para adesivos e rótulos personalizados, além de wind banners completos em tecidos especiais com suportes resistentes para campanhas externas e internas."
              }
            ].map((item, idx) => (
              <FAQItem key={idx} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* J. FOOTER — Editorial Redesign Simplificado */}
      <footer className="bg-[#030303] text-slate-500 py-12 border-t border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
            <div>
              <span className="font-serif text-white text-xl tracking-widest font-extrabold block">
                GRÁFICA EXPRESSO
              </span>
              <span className="text-[10px] font-mono text-zinc-500 block mt-1">Sua gráfica expressa em Belo Horizonte</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-xs font-mono tracking-widest uppercase">
              {['processo', 'diferenciais', 'protocolo', 'portfolio'].map((item, i) => (
                <a key={i} href={`#${item}`} className="hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>

          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-mono text-slate-700">
            <div className="flex flex-col gap-1.5 text-center md:text-left">
              <span>© {new Date().getFullYear()} Gráfica Expresso. Todos os direitos reservados.</span>
              <span>Rua João Magela Luz, 42 - Céu Azul, Belo Horizonte - MG | Seg - Sex: 9h às 18h</span>
            </div>
            <div className="flex flex-col gap-1 text-center md:text-right">
              <span>(31) 9 9925-2599 | arte@graficaexpresso.com.br</span>
              <span>Equipamentos Mimaki & Konica Minolta · Calibração de Cores Espectral</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
