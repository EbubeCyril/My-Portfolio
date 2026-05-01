import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  ArrowUp,
  Github, 
  Linkedin, 
  Facebook,
  Twitter,
  Mail, 
  Menu, 
  X, 
  TrendingUp, 
  Cpu, 
  Sun,
  Activity,
  CheckCircle2
} from "lucide-react";
import React, { useState, useEffect, MouseEvent } from "react";

const ProjectCard = ({ project, index }: { project: any; index: number; key?: any }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 1, 
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1] 
      }}
      whileHover={{ y: -15 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`project-card-${index}`}
      className="group relative"
    >
      <div 
        className="aspect-video bg-white/[0.02] rounded-3xl mb-8 overflow-hidden relative border border-white/5 group-hover:border-accent/40 transition-all duration-500 flex items-center justify-center p-0 group-hover:shadow-[0_40px_80px_rgba(0,0,0,0.5),0_0_20px_rgba(99,102,241,0.1)]"
        style={{
          background: isHovered 
            ? `radial-gradient(circle 250px at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.08), transparent)`
            : ""
        }}
      >
        {project.images && project.images.length > 0 ? (
          <div className="w-full h-full flex transition-all duration-1000 ease-in-out group-hover:scale-105">
            {project.images.map((img: string, i: number) => (
              <img 
                key={i}
                src={img} 
                alt={`${project.title} - ${i + 1}`} 
                className="flex-1 w-0 h-full object-contain transition-transform duration-1000 select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
        ) : (
          <Activity className="w-12 h-12 text-zinc-800" />
        )}
        <div className="absolute top-6 right-6 px-4 py-1.5 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full text-[10px] uppercase font-bold tracking-[0.2em] text-[#F5F5F0] transition-all duration-500">
          {project.category}
        </div>
      </div>
      <motion.h3 
        initial={{ opacity: 0.8 }}
        whileHover={{ x: 5, opacity: 1 }}
        className="text-2xl font-bold mb-4 text-accent transition-colors font-display cursor-default flex items-center gap-3"
      >
        {project.title}
        <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
      </motion.h3>
      <div className="space-y-4 text-zinc-400 text-sm leading-relaxed max-w-sm">
        <p className="transition-colors group-hover:text-zinc-300"><strong className="text-zinc-300 uppercase text-[10px] tracking-widest block mb-1">The Problem:</strong> {project.problem}</p>
        <p className="transition-colors group-hover:text-zinc-300"><strong className="text-zinc-300 uppercase text-[10px] tracking-widest block mb-1">The Solution:</strong> {project.solution}</p>
      </div>
    </motion.div>
  );
};

const CountUp = ({ value, duration = 1000 }: { value: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const stepTime = Math.abs(Math.floor(duration / end));
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return (
    <motion.span onViewportEnter={() => setIsInView(true)}>
      {count < 10 ? `0${count}` : count}
    </motion.span>
  );
};

const SectionHeading = ({ subtitle, title, centered = false, marginBottom = "mb-16" }: { subtitle: string; title: string; centered?: boolean; marginBottom?: string }) => {
  return (
    <div className={`${marginBottom} ${centered ? "text-center" : ""}`}>
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        className={`h-px bg-accent/20 w-24 mb-6 ${centered ? "mx-auto" : ""}`}
      />
      <motion.span 
        initial={{ opacity: 0, x: centered ? 0 : -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-accent uppercase tracking-[0.4em] text-[10px] font-bold mb-5 block"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`text-4xl md:text-6xl font-bold tracking-tight text-white font-display ${centered ? "mx-auto" : ""}`}
      >
        {title}<span className="text-accent translate-x-1 inline-block animate-pulse">_</span>
      </motion.h2>
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const pillars = [
    {
      title: "Finance & Operations",
      description: "Systems that help businesses track revenue, manage expenses, and understand how their operations are performing.",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "bg-accent/10 text-accent"
    },
    {
      title: "Systems & Technology",
      description: "Building custom tools, dashboards, and AI-powered systems that automate processes and reduce manual work.",
      icon: <Cpu className="w-6 h-6" />,
      color: "bg-accent/10 text-accent"
    },
    {
      title: "Energy Solutions",
      description: "Solar installations that provide reliable power and reduce long-term energy costs for businesses.",
      icon: <Sun className="w-6 h-6" />,
      color: "bg-accent/10 text-accent"
    }
  ];

  const projects = [
    {
      title: "Inventory & Accounting System",
      problem: "Most online vendors and SMEs were drowning in manual paper bookkeeping leading to financial errors.",
      solution: "Engineered a centralized SQL-based inventory system for proper accounting record.",
      outcome: "Reduced inventory discrepancy by 94% and saved 20+ hours of manual reconciliation per week.",
      category: "Operations",
      images: ["https://lh3.googleusercontent.com/d/1z-0v3Jzy9nvutNpoJgfWir1iXdb-Balq"]
    },
    {
      title: "Operations Assistant",
      problem: "A School needed a system where new in-takes can be enrolled, and parents can send in feedback.",
      solution: "Developed a high-end webpage that allows parents enrol their children.",
      outcome: "Decreased internal support tickets by 65% and improved response time for end-customers.",
      category: "Technology",
      images: ["https://lh3.googleusercontent.com/d/1Nq7Ct4x1_CXjpdAUcIgWnYmNCrmmA58q"]
    },
    {
      title: "Solar Installation Project",
      problem: "A student facility required a medium-scale energy transition to meet sustainability mandates.",
      solution: "Led end-to-end design, load analysis, and implementation of a 5kWh lithium solar system.",
      outcome: "Offset 70% of peak energy costs with an estimated project ROI of less than 4 years.",
      category: "Energy",
      images: [
        "https://lh3.googleusercontent.com/d/1qXRy8wC_YbqhvxBZeeCr5cBZ9Q7sXzdC",
        "https://lh3.googleusercontent.com/d/1szls70manpcCfl7vxjFZDAo_ue-Q3iM2"
      ]
    }
  ];

  const capabilities = [
    "Financial Modeling", "Systems Design", "AI Tools", 
    "Inventory Management", "Solar Systems", "Operations Analysis", 
    "VIBECODING", "Data Visualization", "SQL", "HTML", 
    "CSS", "JAVASCRIPT", "GRAPHICS DESIGN", "EXCEL"
  ];

  return (
    <div className="bg-bg text-white min-h-screen font-sans overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=Space+Grotesk:wght@300..700&display=swap');
          img {
            user-select: none;
            -webkit-user-drag: none;
            pointer-events: none;
          }
          @keyframes pulseGlow {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.1); }
          }
          @keyframes borderPulse {
            0%, 100% { box-shadow: 0 0 0px rgba(99, 102, 241, 0); }
            50% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.4); }
          }
          .animate-pulse-glow {
            animation: pulseGlow 4s ease-in-out infinite;
          }
          .animate-border-pulse {
            animation: borderPulse 2.5s ease-in-out infinite;
          }
          .font-display { font-family: 'Space Grotesk', sans-serif; }
        `}
      </style>

      {/* Navbar */}
      <motion.nav 
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="text-2xl font-bold tracking-tighter text-white hover:opacity-80 transition-opacity font-display"
          >
            Emmanuel Ebube<span className="text-accent">.</span>
          </button>
          
          <div className="flex items-center space-x-4">
          </div>
        </div>
      </motion.nav>

      <main>
        <section className="relative min-h-screen flex items-center bg-[#050505] overflow-hidden pb-24 lg:pb-32" id="home">
          {/* Subtle Background Glows with Parallax */}
          <motion.div 
            style={{ y: scrollY * 0.2 }}
            className="absolute top-1/2 -left-1/4 w-[1000px] h-[1000px] rounded-full blur-[160px] animate-pulse-glow pointer-events-none z-0" 
            style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.04) 0%, transparent 70%)' }}
          />

          <motion.div 
            style={{ y: -scrollY * 0.1 }}
            className="absolute -top-[10%] -right-[10%] w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none z-0" 
            style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.03) 0%, transparent 70%)' }}
          />
          
          <div className="container mx-auto px-6 sm:px-12 lg:px-24 z-10 pt-20">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              
              {/* Text Column - 55% */}
              <div className="w-full lg:w-[55%] flex flex-col gap-6">
                <div className="space-y-2">
                  <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1] sm:leading-[1] font-display"
                  >
                    I Build Systems That <span className="text-accent italic font-medium">Help</span>
                  </motion.h1>
                  <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="text-accent text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl italic font-medium leading-[1.1] sm:leading-[1] font-display"
                  >
                    Businesses
                  </motion.h1>
                  <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.1] sm:leading-[1] font-display"
                  >
                    Run Better<span className="text-accent">.</span>
                  </motion.h1>
                </div>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-zinc-400 text-lg md:text-xl leading-[1.8] tracking-tight max-w-xl font-light"
                >
                  I design and build finance, operations, and energy systems that helps businesses streamline operations, scale faster, and solve real operational problems.
                </motion.p>
  
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4 sm:gap-6 pt-4"
                >
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollTo('work')}
                    className="w-full sm:w-auto px-10 py-5 bg-accent text-white rounded-full font-bold tracking-widest uppercase text-[10px] sm:text-xs flex items-center justify-center gap-3 transition-colors hover:bg-accent/90 animate-border-pulse"
                  >
                    View Systems <ArrowUpRight className="w-5 h-5" />
                  </motion.button>
                  <motion.button 
                    whileHover={{ borderColor: "rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.05)" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollTo('contact')}
                    className="w-full sm:w-auto px-10 py-5 border border-white/15 text-white rounded-full font-bold tracking-widest uppercase text-[10px] sm:text-xs transition-all text-center flex items-center justify-center"
                  >
                    Get in Touch
                  </motion.button>
                </motion.div>
              </div>

              {/* Photo Column */}
              <div className="w-full lg:w-[45%] flex items-center justify-center">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, x: 60 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ 
                      duration: 1.2, 
                      delay: 0.4, 
                      ease: [0.16, 1, 0.3, 1] 
                    }}
                    className="relative group max-w-[420px] w-full"
                  >
                    <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.8),0_0_60px_rgba(99,102,241,0.1)] bg-zinc-900 group-hover:border-accent/40 transition-all duration-700">
                      <img 
                        src="https://lh3.googleusercontent.com/d/1TNYzOEikPovR_aOXucZv_srpH_EBilkw" 
                        alt="Emmanuel Ebube" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      {/* Interactive Reveal Overlay */}
                      <motion.div 
                        initial={{ scaleY: 1 }}
                        animate={{ scaleY: 0 }}
                        transition={{ duration: 1.2, delay: 0.8, ease: [0.8, 0, 0.2, 1] }}
                        className="absolute inset-0 bg-accent z-20 origin-top"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-100 h-2/5 bottom-0 top-auto z-10" />
                    </div>
                  </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 bg-[#080808] border-y border-white/5 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-20 items-center">
              <div className="lg:w-1/2">
                <SectionHeading subtitle="BIOGRAPHY" title="The Architect Behind the Systems" />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="space-y-6 text-lg text-zinc-400 leading-relaxed font-light"
                >
                  <p>
                    Execution is only as good as the systems behind it. I work at the intersection of finance, operations, and technology. Building systems that help businesses track money, manage processes, and operate more efficiently.
                  </p>
                  <p>
                    Whether it’s an accounting tool, an operations dashboard, or a solar installation, my focus is simple: clear visibility, reliable operations, and measurable results.
                  </p>
                  <p>
                    I don’t just solve tasks, I build systems that businesses can rely on as they grow.
                  </p>
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="lg:w-1/2 flex justify-center lg:justify-end relative"
                id="about-portrait-single"
              >
                {/* Wavy Arrow Decoration pointing to portrait */}
                <motion.div 
                  initial={{ opacity: 0, x: -30, y: 20, rotate: -20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                  className="absolute -top-16 left-0 md:top-1/4 md:-left-20 pointer-events-none z-20"
                >
                  <svg width="180" height="100" viewBox="0 0 180 100" fill="none" className="text-[#F5F5F0] opacity-40 w-32 h-20 md:w-44 md:h-24 rotate-[30deg] md:rotate-0">
                    <path 
                      d="M10 50C40 30 70 80 110 50C130 35 150 40 170 55" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeDasharray="6 6" 
                    />
                    <path 
                      d="M158 52L170 55L162 65" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="text-[8px] font-bold uppercase tracking-widest text-[#F5F5F0]/60 absolute -top-4 left-4">Architect</div>
                </motion.div>

                <div className="relative group w-full max-w-md">
                  {/* Outer glow/ambience */}
                  <div className="absolute -inset-8 bg-[#7c3aed]/5 rounded-[3rem] blur-3xl group-hover:bg-[#7c3aed]/10 transition-colors duration-700" />
                  
                  {/* Decorative corner accents */}
                  <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-white/10 rounded-tl-3xl group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-white/10 rounded-br-3xl group-hover:scale-110 transition-transform duration-500" />

                  <div className="relative aspect-[4/5] bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 group-hover:shadow-[0_40px_80px_rgba(99,102,241,0.2)]">
                    <img 
                      src="https://lh3.googleusercontent.com/d/1TNYzOEikPovR_aOXucZv_srpH_EBilkw" 
                      alt="Emmanuel Ebube Portrait" 
                      className="w-full h-full object-cover transition-transform duration-1000 select-none pointer-events-none" 
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Subtle Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="py-32 overflow-hidden" id="capabilities-overview">
          <div className="container mx-auto px-6">
            <SectionHeading subtitle="WHAT I DO" title="What I Build for Businesses" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  whileHover={{ y: -12, transition: { duration: 0.4, ease: "easeOut" } }}
                  className="p-10 bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-3xl hover:border-accent/40 hover:shadow-[0_20px_50px_rgba(99,102,241,0.08)] transition-all group relative overflow-hidden flex flex-col items-center text-center"
                  id={`pillar-${index}`}
                >
                  {/* Status Dot (Cinematic Beeping Indicator) */}
                  <div className="absolute top-8 right-8 flex h-2 w-2 z-20">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-40"></span>
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-20 [animation-delay:1s]"></span>
                    <span className="absolute inline-flex h-6 w-6 -top-2 -left-2 rounded-full bg-accent/10 blur-xl animate-pulse"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent shadow-[0_0_15px_rgba(99,102,241,0.8)]"></span>
                  </div>

                  {/* Decorative Subtle Circle at Top Right */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/10 transition-colors duration-500" />
                  
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 bg-accent/5 text-accent shadow-lg shadow-accent/2 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 relative z-10`}>
                    {pillar.icon}
                  </div>
                  
                  <h3 className="text-2xl font-black mb-6 tracking-tight relative z-10">{pillar.title}</h3>
                  <p className="text-zinc-400 leading-relaxed font-light text-sm relative z-10 px-2">{pillar.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-32 bg-[#050505] relative overflow-hidden">
          <div 
            className="absolute top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full blur-[160px] animate-pulse-glow pointer-events-none z-0" 
            style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.04) 0%, transparent 70%)' }}
          />
          <div className="container mx-auto px-6 relative">
            <SectionHeading subtitle="MY WORK" title="Selected Projects" />

            {/* Decorative Arrow for Projects */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.5, rotate: 90 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 120 }}
              viewport={{ once: true }}
              className="absolute top-0 right-10 pointer-events-none"
            >
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="text-[#F5F5F0] opacity-30">
                <path d="M10 10C30 10 30 50 60 50" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeDasharray="5 5" />
                <path d="M52 42L60 50L52 58" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities Tag Cloud */}
        <section id="capabilities" className="py-32 bg-[#050505]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-20">
              <div className="md:w-1/3">
                <SectionHeading subtitle="Technical Depth" title="Core Capabilities & Tools" marginBottom="mb-8" />
                <p className="text-zinc-400 font-light leading-relaxed">
                  I combine finance, technology, and energy to build systems that improve how businesses run.
                </p>
              </div>
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  visible: {
                    transition: {
                      staggerChildren: 0.05
                    }
                  }
                }}
                className="md:w-2/3 flex flex-wrap gap-3 md:pt-12" 
                id="capabilities-tags"
              >
                {capabilities.map((cap, i) => (
                  <motion.span
                    key={cap}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { opacity: 1, scale: 1 }
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.05)", borderColor: "rgba(99, 102, 241, 0.4)" }}
                    className="px-6 py-3 bg-white/[0.02] border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-all cursor-default font-display"
                  >
                    {cap}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="py-32 bg-[#080808] border-y border-white/5" id="approach">
          <div className="container mx-auto px-6 text-center max-w-4xl">
            <SectionHeading subtitle="Methodology" title="Systems Thinking" centered />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12 relative">
              <div className="absolute top-[28px] left-[15%] right-[15%] h-px bg-white/5 hidden md:block" />
              {[
                { step: 1, label: "Diagnose", desc: "Understanding the underlying business logic and identifying the true bottlenecks." },
                { step: 2, label: "Architect", desc: "Designing a scalable system that addresses the problem without adding friction." },
                { step: 3, label: "Deploy", desc: "Implementing the solution with technical precision and ensuring operational continuity." }
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.2, duration: 0.8 }}
                  className="flex flex-col items-center z-10"
                  id={`approach-step-${i}`}
                >
                  <div className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-xl animate-border-pulse relative overflow-hidden group font-display">
                    <CountUp value={item.step} />
                  </div>
                  <motion.h4 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: i * 0.2 + 0.5 }}
                    className="text-xl font-bold mb-3 text-white font-display uppercase tracking-wider"
                  >
                    {item.label}
                  </motion.h4>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: i * 0.2 + 0.7 }}
                    className="text-zinc-500 text-sm leading-relaxed"
                  >
                    {item.desc}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-48 relative overflow-hidden bg-[#050505]">
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full blur-[200px] animate-pulse-glow pointer-events-none z-0" 
            style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%)' }}
          />
          {/* Architectural Grid Background */}
          <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-[0.9] text-white">
                Ready to Build <br /> 
                <span className="relative inline-block px-2">
                  <span className="relative z-10 italic text-accent hover:text-accent/80 transition-colors cursor-default">Something That Works</span>
                  <motion.div 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
                    className="absolute bottom-2 left-0 w-full h-[0.15em] bg-accent/10 origin-left" 
                  />
                </span>
                <span className="text-accent">?</span>
              </h2>

              <p className="text-xl md:text-2xl text-zinc-400 mb-16 font-light max-w-2xl mx-auto leading-relaxed">
                When processes are messy and systems break down, that’s where I come in. 
                Let's build the infrastructure for your success.
              </p>

              <motion.div className="flex flex-col md:flex-row items-center justify-center gap-8 relative">
                {/* Loopy Arrow Decoration */}
                <motion.div 
                  initial={{ opacity: 0, rotate: -15, y: 10 }}
                  whileInView={{ opacity: 1, rotate: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="absolute -top-16 -left-4 md:-left-20 pointer-events-none select-none z-20"
                >
                  <svg width="120" height="80" viewBox="0 0 120 80" fill="none" className="text-[#F5F5F0] opacity-30 w-24 h-16 md:w-32 md:h-20 translate-x-4 md:translate-x-12">
                    <path 
                      d="M10 70C20 75 40 70 35 50C30 30 10 35 15 55C20 75 60 75 105 10" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeDasharray="4 4" 
                    />
                    <path 
                      d="M95 15L105 10L102 22" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                    />
                  </svg>
                  <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#F5F5F0]/40 absolute -top-4 left-0 -rotate-6">Start Path</div>
                </motion.div>

                <motion.a 
                  href="https://wa.me/2349041573159?text=Hi%20Emmanuel%2C%20I'd%20like%20to%20discuss%20a%20project..."
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-14 py-7 bg-accent text-white rounded-xl text-xs font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-4 inline-flex shadow-[0_0_40px_rgba(99,102,241,0.2)]" 
                >
                  <span className="italic">Start Discussion</span>
                  <ArrowUpRight className="w-5 h-5" />
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-16 border-t border-accent/5" id="footer">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
            <div>
              <div className="text-2xl font-bold tracking-tight mb-0.5 text-white font-display">
                Emmanuel Ebube<span className="text-accent">.</span>
              </div>
              <p className="text-white/40 text-sm max-w-xs leading-relaxed font-light">
                Finance | Systems | Energy
              </p>
            </div>
            
            <div className="flex flex-col gap-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 font-display">Connect</span>
              <div className="flex gap-4">
                {[
                  { icon: <Mail className="w-5 h-5" />, href: "mailto:Cyrilebube401@gmail.com", label: "Email" },
                  { icon: <Facebook className="w-5 h-5" />, href: "https://www.facebook.com/profile.php?id=100008721303454", label: "Facebook" },
                  { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/emmanuel-ebube-180099212", label: "LinkedIn" },
                  { icon: <Twitter className="w-5 h-5" />, href: "https://x.com/Bubeson4", label: "Twitter" },
                  { icon: <Github className="w-5 h-5" />, href: "https://github.com/EbubeCyril", label: "GitHub" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.1, backgroundColor: "rgba(99, 102, 241, 0.1)", borderColor: "rgba(99, 102, 241, 0.4)" }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/5 text-zinc-400 hover:text-white transition-all shadow-sm"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-white/20 tracking-wider">
            <p className="uppercase font-display">© 2026 EMMANUEL EBUBE. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <motion.button 
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                className="relative group w-12 h-12 flex items-center justify-center bg-accent text-white rounded-full shadow-[0_0_30px_rgba(99,102,241,0.3)] transition-all"
                id="back-to-top-footer"
                aria-label="Back to top"
              >
                {/* Beeping Shadow Effect */}
                <span className="absolute inset-0 rounded-full bg-accent/40 animate-ping group-hover:animate-none opacity-75" />
                
                <ArrowUp className="w-5 h-5 relative z-10 transition-transform group-hover:-translate-y-1" />
              </motion.button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

