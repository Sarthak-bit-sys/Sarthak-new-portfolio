import React from "react";
import { motion } from "motion/react";
import { ArrowRight, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../constants";
import { EditableText, SpacingSlider, HorizontalSpacingSlider } from "./ProjectDetail";
import { get, set } from "idb-keyval";

export const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
};

export const Home = () => {
  const [spacing, setSpacing] = React.useState<Record<string, number>>({});
  const [generalContent, setGeneralContent] = React.useState<Record<string, string>>({});
  const [typography, setTypography] = React.useState<Record<string, { size: number, weight: number, lineHeight: number, letterSpacing: number }>>({});
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    const loadSavedState = async () => {
      try {
        const savedGeneral = await get('home-general');
        const savedSpacing = await get('home-spacing');
        const savedTypography = await get('home-typography');

        if (savedGeneral) setGeneralContent(savedGeneral);
        if (savedSpacing) setSpacing(savedSpacing);
        if (savedTypography) setTypography(savedTypography);
        setIsLoaded(true);
      } catch (error) {
        console.error("Failed to load state", error);
        setIsLoaded(true);
      }
    };
    loadSavedState();
  }, []);

  const handleGeneralUpdate = async (key: string, value: string) => {
    const newGeneral = { ...generalContent, [key]: value };
    setGeneralContent(newGeneral);
    await set('home-general', newGeneral);
  };

  const handleSpacingUpdate = async (key: string, value: number) => {
    const newSpacing = { ...spacing, [key]: value };
    setSpacing(newSpacing);
    await set('home-spacing', newSpacing);
  };

  const handleTypographyUpdate = async (key: string, size: number, weight: number, lineHeight: number, letterSpacing: number) => {
    const newTypography = { ...typography, [key]: { size, weight, lineHeight, letterSpacing } };
    setTypography(newTypography);
    await set('home-typography', newTypography);
  };

  const getSpacing = (key: string, defaultValue: number) => {
    return spacing[key] || defaultValue;
  };

  const getContent = (key: string, defaultValue: string) => {
    return generalContent[key] || defaultValue;
  };

  const getTypography = (key: string, defaultSize: number, defaultWeight: number, defaultLineHeight: number = 1.2, defaultLetterSpacing: number = 0) => {
    return typography[key] || { size: defaultSize, weight: defaultWeight, lineHeight: defaultLineHeight, letterSpacing: defaultLetterSpacing };
  };

  if (!isLoaded) return null;

  return (
    <>
      {/* HERO */}
      <section 
        className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        style={{ marginBottom: `${getSpacing("hero-bottom", 0)}px` }}
      >
        <div className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)] pointer-events-none" />
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-accent/10 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight max-w-[1000px] px-4"
          style={{ marginBottom: `${getSpacing("hero-cta-gap", 48)}px` }}
        >
          <EditableText 
            multiline
            value={getContent("heroTitle", "Product & UX Designer with 1+ year of experience designing AI-driven products and B2B platforms for real-world problems.")} 
            onSave={(v) => handleGeneralUpdate("heroTitle", v)}
            fontSize={getTypography("heroTitle", 60, 800).size}
            fontWeight={getTypography("heroTitle", 60, 800).weight}
            lineHeight={getTypography("heroTitle", 60, 800).lineHeight}
            letterSpacing={getTypography("heroTitle", 60, 800).letterSpacing}
            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroTitle", s, w, lh, ls)}
          />
        </motion.h1>

        <SpacingSlider 
          value={getSpacing("hero-cta-gap", 48)} 
          onChange={(v) => handleSpacingUpdate("hero-cta-gap", v)} 
          label="Hero Title-CTA Gap" 
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <a href="#projects" className="btn-explore">
            <EditableText 
              value={getContent("heroCta", "Explore Works")} 
              onSave={(v) => handleGeneralUpdate("heroCta", v)}
              fontSize={getTypography("heroCta", 16, 600).size}
              fontWeight={getTypography("heroCta", 16, 600).weight}
              lineHeight={getTypography("heroCta", 16, 600).lineHeight}
              letterSpacing={getTypography("heroCta", 16, 600).letterSpacing}
              onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroCta", s, w, lh, ls)}
            />
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </section>

      <SpacingSlider 
        value={getSpacing("hero-about-gap", 96)} 
        onChange={(v) => handleSpacingUpdate("hero-about-gap", v)} 
        label="Hero-About Gap" 
      />

      {/* ABOUT */}
      <section 
        id="about-me" 
        className="px-6 md:px-16 max-w-7xl mx-auto flex flex-col md:flex-row items-center"
        style={{ 
          paddingTop: `${getSpacing("hero-about-gap", 96)}px`, 
          marginBottom: `${getSpacing("about-bottom", 96)}px`,
          gap: `${getSpacing("about-horizontal-gap", 64)}px`
        }}
      >
        <Reveal>
          <div className="max-w-md flex-1">
            <h2 className="font-display text-4xl md:text-6xl font-extrabold leading-tight" style={{ marginBottom: `${getSpacing("about-desc-gap", 32)}px` }}>
              <EditableText 
                multiline
                value={getContent("aboutTitle", "Let's get to know about me closer")} 
                onSave={(v) => handleGeneralUpdate("aboutTitle", v)}
                fontSize={getTypography("aboutTitle", 60, 800).size}
                fontWeight={getTypography("aboutTitle", 60, 800).weight}
                lineHeight={getTypography("aboutTitle", 60, 800).lineHeight}
                letterSpacing={getTypography("aboutTitle", 60, 800).letterSpacing}
                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("aboutTitle", s, w, lh, ls)}
              />
            </h2>
            <SpacingSlider 
              value={getSpacing("about-desc-gap", 32)} 
              onChange={(v) => handleSpacingUpdate("about-desc-gap", v)} 
              label="About Title-Desc Gap" 
            />
            <div className="text-brand-muted text-lg leading-relaxed font-light" style={{ marginBottom: `${getSpacing("about-cta-gap", 40)}px` }}>
              <EditableText 
                multiline
                value={getContent("aboutDesc", "Aaronn is a New York-based visual designer focusing on branding and visual identity. Her portfolio showcases her wide range of work, spanning books, posters and web design.")} 
                onSave={(v) => handleGeneralUpdate("aboutDesc", v)}
                fontSize={getTypography("aboutDesc", 18, 300).size}
                fontWeight={getTypography("aboutDesc", 18, 300).weight}
                lineHeight={getTypography("aboutDesc", 18, 300).lineHeight}
                letterSpacing={getTypography("aboutDesc", 18, 300).letterSpacing}
                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("aboutDesc", s, w, lh, ls)}
              />
            </div>
            <SpacingSlider 
              value={getSpacing("about-cta-gap", 40)} 
              onChange={(v) => handleSpacingUpdate("about-cta-gap", v)} 
              label="About Desc-CTA Gap" 
            />
            <a href="#" className="btn-secondary">
              <EditableText 
                value={getContent("aboutCta", "Discover More About Me")} 
                onSave={(v) => handleGeneralUpdate("aboutCta", v)}
                fontSize={getTypography("aboutCta", 16, 600).size}
                fontWeight={getTypography("aboutCta", 16, 600).weight}
                lineHeight={getTypography("aboutCta", 16, 600).lineHeight}
                letterSpacing={getTypography("aboutCta", 16, 600).letterSpacing}
                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("aboutCta", s, w, lh, ls)}
              />
            </a>
          </div>
        </Reveal>

        <div className="hidden md:block self-stretch">
          <HorizontalSpacingSlider 
            value={getSpacing("about-horizontal-gap", 64)} 
            onChange={(v) => handleSpacingUpdate("about-horizontal-gap", v)} 
            label="About Horizontal Gap" 
          />
        </div>

        <Reveal delay={0.2}>
          <div className="relative group flex justify-center md:justify-end flex-1">
            <div className="w-[320px] h-[400px] bg-gradient-to-br from-brand-border to-brand-surface rounded-2xl flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
              <svg width="140" height="160" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="60" cy="45" r="28" fill="#333" />
                <ellipse cx="60" cy="105" rx="40" ry="28" fill="#333" />
              </svg>
            </div>
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-10 w-8 h-16 border-2 border-brand-accent rounded-full opacity-60" 
            />
          </div>
        </Reveal>
      </section>

      <SpacingSlider 
        value={getSpacing("about-projects-gap", 96)} 
        onChange={(v) => handleSpacingUpdate("about-projects-gap", v)} 
        label="About-Projects Gap" 
      />

      {/* PROJECTS */}
      <section 
        id="my-works" 
        className="px-6 md:px-16 max-w-7xl mx-auto"
        style={{ paddingTop: `${getSpacing("about-projects-gap", 96)}px`, marginBottom: `${getSpacing("projects-bottom", 96)}px` }}
      >
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 text-white" style={{ marginBottom: `${getSpacing("projects-grid-gap", 64)}px` }}>
            <h2 className="font-display text-4xl md:text-6xl font-extrabold">
              <EditableText 
                value={getContent("projectsTitle", "My Projects Highlight")} 
                onSave={(v) => handleGeneralUpdate("projectsTitle", v)}
                fontSize={getTypography("projectsTitle", 60, 800).size}
                fontWeight={getTypography("projectsTitle", 60, 800).weight}
                lineHeight={getTypography("projectsTitle", 60, 800).lineHeight}
                letterSpacing={getTypography("projectsTitle", 60, 800).letterSpacing}
                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("projectsTitle", s, w, lh, ls)}
              />
            </h2>
            <a href="#" className="btn-outline">
              <EditableText 
                value={getContent("projectsCta", "Explore More")} 
                onSave={(v) => handleGeneralUpdate("projectsCta", v)}
                fontSize={getTypography("projectsCta", 14, 600).size}
                fontWeight={getTypography("projectsCta", 14, 600).weight}
                lineHeight={getTypography("projectsCta", 14, 600).lineHeight}
                letterSpacing={getTypography("projectsCta", 14, 600).letterSpacing}
                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("projectsCta", s, w, lh, ls)}
              />
              <MoveRight size={16} />
            </a>
          </div>
        </Reveal>

        <SpacingSlider 
          value={getSpacing("projects-grid-gap", 64)} 
          onChange={(v) => handleSpacingUpdate("projects-grid-gap", v)} 
          label="Projects Header-Grid Gap" 
        />

        <div id="projects" className="grid grid-cols-1 md:grid-cols-2 gap-8 scroll-mt-24">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <SpacingSlider 
        value={getSpacing("projects-testimonial-gap", 128)} 
        onChange={(v) => handleSpacingUpdate("projects-testimonial-gap", v)} 
        label="Projects-Testimonial Gap" 
      />

      {/* TESTIMONIAL */}
      <section 
        className="px-6 md:px-16 max-w-7xl mx-auto"
        style={{ paddingTop: `${getSpacing("projects-testimonial-gap", 128)}px`, marginBottom: `${getSpacing("testimonial-bottom", 128)}px` }}
      >
        <Reveal>
          <div 
            className="flex flex-col md:flex-row items-start"
            style={{ gap: `${getSpacing("testimonial-horizontal-gap", 64)}px` }}
          >
            <div className="flex-1">
              <h2 className="font-display text-5xl md:text-7xl font-extrabold text-white" style={{ marginBottom: `${getSpacing("testimonial-text-gap", 40)}px` }}>
                <EditableText 
                  value={getContent("testimonialTitle", "Testimonial")} 
                  onSave={(v) => handleGeneralUpdate("testimonialTitle", v)}
                  fontSize={getTypography("testimonialTitle", 72, 800).size}
                  fontWeight={getTypography("testimonialTitle", 72, 800).weight}
                  lineHeight={getTypography("testimonialTitle", 72, 800).lineHeight}
                  letterSpacing={getTypography("testimonialTitle", 72, 800).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("testimonialTitle", s, w, lh, ls)}
                />
              </h2>
              <SpacingSlider 
                value={getSpacing("testimonial-text-gap", 40)} 
                onChange={(v) => handleSpacingUpdate("testimonial-text-gap", v)} 
                label="Testimonial Title-Text Gap" 
              />
              <blockquote className="text-brand-muted text-lg md:text-xl leading-relaxed font-light italic max-w-2xl" style={{ marginBottom: `${getSpacing("testimonial-author-gap", 40)}px` }}>
                <EditableText 
                  multiline
                  value={getContent("testimonialText", "\"Aaronn was fantastic to work with from start to finish. We were looking for a simple, stand-out logo and he delivered. I tried designing the logo myself thinking I wouldn't need to pay the money for a professional graphic designer but I was very wrong. Working with Aaronn was worth every penny and was surprisingly affordable!\"")} 
                  onSave={(v) => handleGeneralUpdate("testimonialText", v)}
                  fontSize={getTypography("testimonialText", 20, 300).size}
                  fontWeight={getTypography("testimonialText", 20, 300).weight}
                  lineHeight={getTypography("testimonialText", 20, 300).lineHeight}
                  letterSpacing={getTypography("testimonialText", 20, 300).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("testimonialText", s, w, lh, ls)}
                />
              </blockquote>
              <SpacingSlider 
                value={getSpacing("testimonial-author-gap", 40)} 
                onChange={(v) => handleSpacingUpdate("testimonial-author-gap", v)} 
                label="Testimonial Text-Author Gap" 
              />
              <div className="text-white font-semibold text-lg md:text-xl">
                 <EditableText 
                  value={getContent("testimonialAuthor", "— Martin Lee")} 
                  onSave={(v) => handleGeneralUpdate("testimonialAuthor", v)}
                  fontSize={getTypography("testimonialAuthor", 20, 600).size}
                  fontWeight={getTypography("testimonialAuthor", 20, 600).weight}
                  lineHeight={getTypography("testimonialAuthor", 20, 600).lineHeight}
                  letterSpacing={getTypography("testimonialAuthor", 20, 600).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("testimonialAuthor", s, w, lh, ls)}
                />
              </div>
            </div>
            
            <div className="hidden md:block self-stretch">
              <HorizontalSpacingSlider 
                value={getSpacing("testimonial-horizontal-gap", 64)} 
                onChange={(v) => handleSpacingUpdate("testimonial-horizontal-gap", v)} 
                label="Testimonial Horizontal Gap" 
              />
            </div>

            <div className="hidden md:block">
              <svg className="w-24 h-24 text-brand-accent opacity-40" viewBox="0 0 80 60" fill="currentColor">
                <path d="M0 60 C0 40 12 20 32 0 L40 8 C28 20 22 32 24 40 C30 40 36 44 36 52 C36 56.4 32.4 60 28 60 H0Z" />
                <path d="M44 60 C44 40 56 20 76 0 L84 8 C72 20 66 32 68 40 C74 40 80 44 80 52 C80 56.4 76.4 60 72 60 H44Z" />
              </svg>
            </div>
          </div>
        </Reveal>
      </section>

      <SpacingSlider 
        value={getSpacing("testimonial-contact-gap", 128)} 
        onChange={(v) => handleSpacingUpdate("testimonial-contact-gap", v)} 
        label="Testimonial-Contact Gap" 
      />

      {/* CONTACT STRIP */}
      <section 
        id="contact" 
        className="border-t border-brand-border bg-brand-bg2/50 backdrop-blur-sm text-center px-6"
        style={{ paddingTop: `${getSpacing("testimonial-contact-gap", 128)}px`, paddingBottom: `${getSpacing("testimonial-contact-gap", 128)}px` }}
      >
        <Reveal>
          <div className="text-brand-accent uppercase tracking-[0.2em] text-xs font-bold" style={{ marginBottom: `${getSpacing("contact-email-gap", 24)}px` }}>
            <EditableText 
              value={getContent("contactLabel", "Get in Touch With Us")} 
              onSave={(v) => handleGeneralUpdate("contactLabel", v)}
              fontSize={getTypography("contactLabel", 12, 700).size}
              fontWeight={getTypography("contactLabel", 12, 700).weight}
              lineHeight={getTypography("contactLabel", 12, 700).lineHeight}
              letterSpacing={getTypography("contactLabel", 12, 700).letterSpacing}
              onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("contactLabel", s, w, lh, ls)}
            />
          </div>
          <SpacingSlider 
            value={getSpacing("contact-email-gap", 24)} 
            onChange={(v) => handleSpacingUpdate("contact-email-gap", v)} 
            label="Contact Label-Email Gap" 
          />
          <a 
            href="mailto:info@aaronn.com" 
            className="font-display text-4xl md:text-7xl font-extrabold text-white underline decoration-brand-accent underline-offset-[12px] hover:text-brand-accent transition-colors duration-300"
          >
            <EditableText 
              value={getContent("contactEmail", "info@aaronn.com")} 
              onSave={(v) => handleGeneralUpdate("contactEmail", v)}
              fontSize={getTypography("contactEmail", 72, 800).size}
              fontWeight={getTypography("contactEmail", 72, 800).weight}
              lineHeight={getTypography("contactEmail", 72, 800).lineHeight}
              letterSpacing={getTypography("contactEmail", 72, 800).letterSpacing}
              onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("contactEmail", s, w, lh, ls)}
            />
          </a>
        </Reveal>
      </section>
    </>
  );
};

function ProjectCard({ project }: any) {
  const colorMap: any = {
    green: "from-[#0d3d2e] to-[#071a14] shadow-[0_0_40px_rgba(0,255,136,0.1)]",
    yellow: "from-[#2d2500] to-[#1a1400] shadow-[0_0_40px_rgba(255,204,0,0.1)]",
    orange: "from-[#1a1000] to-[#0d0800] shadow-[0_0_40px_rgba(255,136,0,0.1)]",
    purple: "from-[#1a0030] to-[#0a0015] shadow-[0_0_40px_rgba(204,68,255,0.1)]",
  };

  const icons: any = {
    'ai-study-paths': <ProjectIcon1 />,
    'textile-inventory': <ProjectIcon2 />,
    'booking-efficiency': <ProjectIcon3 />,
    'landing-conversions': <ProjectIcon4 />,
  };

  return (
    <Reveal>
      <Link to={`/project/${project.id}`}>
        <motion.div 
          whileHover={{ y: -8 }}
          className="bg-brand-surface rounded-[20px] overflow-hidden group h-full"
        >
          <div className={`w-full aspect-[4/3] bg-gradient-to-br transition-all duration-500 flex items-center justify-center ${colorMap[project.color]}`}>
            <div className="scale-75 md:scale-100 transition-transform duration-700 group-hover:scale-110">
              {icons[project.id]}
            </div>
          </div>
          <div className="p-8">
            <div className="flex items-center gap-4 mb-4">
              <h3 className="font-display text-xl font-bold line-clamp-2">{project.title}</h3>
              <div className="h-0.5 w-12 bg-brand-accent shrink-0" />
            </div>
            <div className="space-y-1">
              <p className="text-[11px] text-brand-muted uppercase tracking-widest">
                <span className="font-bold text-white mr-2">Client:</span> {project.client}
              </p>
              <p className="text-[11px] text-brand-muted uppercase tracking-widest">
                <span className="font-bold text-white mr-2">Work:</span> {project.work}
              </p>
            </div>
          </div>
        </motion.div>
      </Link>
    </Reveal>
  );
}

const ProjectIcon1 = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 10 L95 35 L95 85 L60 110 L25 85 L25 35 Z" fill="none" stroke="#00cc66" strokeWidth="3" opacity="0.9" />
    <path d="M60 22 L85 40 L85 80 L60 98 L35 80 L35 40 Z" fill="none" stroke="#00ee88" strokeWidth="2.5" opacity="0.7" />
    <path d="M60 34 L75 46 L75 74 L60 86 L45 74 L45 46 Z" fill="rgba(0,200,100,0.15)" stroke="#00ff99" strokeWidth="2" opacity="0.8" />
    <path d="M55 44 L65 44 L70 60 L65 76 L55 76 L50 60 Z" fill="rgba(0,255,150,0.3)" stroke="none" />
  </svg>
);

const ProjectIcon2 = () => (
  <svg width="110" height="110" viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
    <polygon points="55,10 90,45 75,90 35,90 20,45" fill="rgba(180,140,0,0.4)" stroke="#ddaa00" strokeWidth="2" />
    <polygon points="55,22 80,48 67,82 43,82 30,48" fill="rgba(220,170,0,0.5)" stroke="#ffcc00" strokeWidth="1.5" />
    <polygon points="55,34 70,52 61,74 49,74 40,52" fill="rgba(255,200,0,0.35)" stroke="#ffee44" strokeWidth="1" />
    <path d="M55 38 L75 55 L65 55 L65 72 L45 72 L45 55 L35 55 Z" fill="rgba(255,220,0,0.5)" stroke="#ffdd00" strokeWidth="1" />
  </svg>
);

const ProjectIcon3 = () => (
  <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="78" rx="30" ry="14" fill="url(#chrome1)" opacity="0.9" />
    <ellipse cx="60" cy="72" rx="25" ry="20" fill="url(#chrome2)" opacity="0.85" />
    <rect x="38" y="42" width="10" height="32" rx="5" fill="url(#chrome3)" opacity="0.9" />
    <rect x="50" y="36" width="10" height="36" rx="5" fill="url(#chrome3)" opacity="0.9" />
    <rect x="62" y="38" width="10" height="34" rx="5" fill="url(#chrome3)" opacity="0.9" />
    <rect x="74" y="44" width="10" height="28" rx="5" fill="url(#chrome3)" opacity="0.9" />
    <defs>
      <linearGradient id="chrome1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffaa22" />
        <stop offset="50%" stopColor="#ff6600" />
        <stop offset="100%" stopColor="#cc3300" />
      </linearGradient>
      <linearGradient id="chrome2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffdd88" />
        <stop offset="100%" stopColor="#ff8800" />
      </linearGradient>
      <linearGradient id="chrome3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#cccccc" />
        <stop offset="30%" stopColor="#888" />
        <stop offset="70%" stopColor="#aaaaaa" />
        <stop offset="100%" stopColor="#555" />
      </linearGradient>
    </defs>
  </svg>
);

const ProjectIcon4 = () => (
  <svg width="100" height="120" viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg">
    <text x="50" y="90" fontFamily="serif" fontSize="88" fontWeight="900" textAnchor="middle" fill="url(#purpleGrad)" opacity="0.95">ꜩ</text>
    <defs>
      <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff66ff" />
        <stop offset="40%" stopColor="#aa44ff" />
        <stop offset="100%" stopColor="#6622cc" />
      </linearGradient>
    </defs>
  </svg>
);
