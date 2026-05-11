import React from "react";
import { useParams, Link } from "react-router-dom";
import { PROJECTS } from "../constants";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Wrench, Briefcase, User, MoveRight, Plus, Minus, Type, Image as ImageIcon, LayoutGrid, X, Settings2 } from "lucide-react";
import { Reveal } from "./Home";

export const ProjectDetail = () => {
  const { id } = useParams();
  const project = PROJECTS.find((p) => p.id === id);

  const [spacing, setSpacing] = React.useState<Record<string, number>>({});
  const [generalContent, setGeneralContent] = React.useState<Record<string, string>>({});
  const [typography, setTypography] = React.useState<Record<string, { size: number, weight: number, lineHeight: number, letterSpacing: number }>>({});
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    if (!project) return;
    const loadSavedState = async () => {
      try {
        const savedGeneral = await get(`project-${project.id}-general`);
        const savedSpacing = await get(`project-${project.id}-spacing`);
        const savedTypography = await get(`project-${project.id}-typography`);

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
  }, [project]);

  const handleUpdate = async (key: string, value: string) => {
    if (!project) return;
    const newGeneral = { ...generalContent, [key]: value };
    setGeneralContent(newGeneral);
    await set(`project-${project.id}-general`, newGeneral);
  };

  const handleSpacingUpdate = async (key: string, value: number) => {
    if (!project) return;
    const newSpacing = { ...spacing, [key]: value };
    setSpacing(newSpacing);
    await set(`project-${project.id}-spacing`, newSpacing);
  };

  const handleTypographyUpdate = async (key: string, size: number, weight: number, lineHeight: number, letterSpacing: number) => {
    if (!project) return;
    const newTypography = { ...typography, [key]: { size, weight, lineHeight, letterSpacing } };
    setTypography(newTypography);
    await set(`project-${project.id}-typography`, newTypography);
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

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display font-bold mb-4">Project Not Found</h1>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </div>
    );
  }

  // Custom high-fidelity view for the first case study
  if (id === "ai-study-paths") {
    return <AIStudyPathsCaseStudy project={project} />;
  }

  const colorMap: any = {
    green: "from-[#0d3d2e] to-[#071a14]",
    yellow: "from-[#2d2500] to-[#1a1400]",
    orange: "from-[#1a1000] to-[#0d0800]",
    purple: "from-[#1a0030] to-[#0a0015]",
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 pb-20 font-body"
    >
      <div className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)] pointer-events-none opacity-50 h-[800px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <Link to="/" className="inline-flex items-center gap-2 text-brand-muted hover:text-white transition-colors mb-12 uppercase text-xs tracking-widest font-bold">
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {/* HEADER */}
        <div 
          className="flex flex-col lg:flex-row items-start"
          style={{ 
            marginBottom: `${getSpacing("header-bottom", 80)}px`,
            gap: `${getSpacing("header-horizontal-gap", 64)}px` 
          }}
        >
          <div className="flex-1">
            <Reveal>
              <h1 className="font-display text-5xl md:text-7xl font-black leading-[1.1] mb-6">
                <EditableText 
                  value={getContent("title", project.title)} 
                  onSave={(v) => handleUpdate("title", v)}
                  fontSize={getTypography("title", 72, 900).size}
                  fontWeight={getTypography("title", 72, 900).weight}
                  lineHeight={getTypography("title", 72, 900).lineHeight}
                  letterSpacing={getTypography("title", 72, 900).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("title", s, w, lh, ls)}
                />
              </h1>
              <div className="text-brand-muted text-xl leading-relaxed mb-8 font-light">
                <EditableText 
                  multiline
                  value={getContent("description", project.description)} 
                  onSave={(v) => handleUpdate("description", v)}
                  fontSize={getTypography("description", 20, 300).size}
                  fontWeight={getTypography("description", 20, 300).weight}
                  lineHeight={getTypography("description", 20, 300).lineHeight}
                  letterSpacing={getTypography("description", 20, 300).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("description", s, w, lh, ls)}
                />
              </div>
            </Reveal>
            
            <div 
              className="grid grid-cols-2 border-t border-brand-border pt-8"
              style={{ gap: `${getSpacing("header-details-gap", 32)}px` }}
            >
              <div className="flex flex-col" style={{ gap: `${getSpacing("metadata-row1-gap", 32)}px` }}>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-2">
                    <EditableText 
                      value={getContent("roleLabel", "Role")} 
                      onSave={(v) => handleUpdate("roleLabel", v)}
                      fontSize={getTypography("roleLabel", 12, 700).size}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("roleLabel", s, w, lh, ls)}
                    />
                  </p>
                  <div className="flex items-center text-white" style={{ gap: `${getSpacing("role-icon-gap", 8)}px` }}>
                    <User size={14} className="text-brand-muted" />
                    <span className="text-sm">
                      <EditableText 
                        value={getContent("roleValue", project.role)} 
                        onSave={(v) => handleUpdate("roleValue", v)}
                        fontSize={getTypography("roleValue", 14, 400).size}
                        fontWeight={getTypography("roleValue", 14, 400).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("roleValue", s, w, lh, ls)}
                      />
                    </span>
                    <SpacingSlider 
                      value={getSpacing("role-icon-gap", 8)} 
                      onChange={(v) => handleSpacingUpdate("role-icon-gap", v)} 
                      label="Icon Gap" 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-2">
                    <EditableText 
                      value={getContent("durationLabel", "Duration")} 
                      onSave={(v) => handleUpdate("durationLabel", v)}
                      fontSize={getTypography("durationLabel", 12, 700).size}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("durationLabel", s, w, lh, ls)}
                    />
                  </p>
                  <div className="flex items-center text-white" style={{ gap: `${getSpacing("duration-icon-gap", 8)}px` }}>
                    <Clock size={14} className="text-brand-muted" />
                    <span className="text-sm">
                      <EditableText 
                        value={getContent("durationValue", project.duration)} 
                        onSave={(v) => handleUpdate("durationValue", v)}
                        fontSize={getTypography("durationValue", 14, 400).size}
                        fontWeight={getTypography("durationValue", 14, 400).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("durationValue", s, w, lh, ls)}
                      />
                    </span>
                    <SpacingSlider 
                      value={getSpacing("duration-icon-gap", 8)} 
                      onChange={(v) => handleSpacingUpdate("duration-icon-gap", v)} 
                      label="Icon Gap" 
                    />
                  </div>
                </div>
                <SpacingSlider 
                  value={getSpacing("metadata-row1-gap", 32)} 
                  onChange={(v) => handleSpacingUpdate("metadata-row1-gap", v)} 
                  label="Role-Duration Gap" 
                />
              </div>

              <div className="flex flex-col" style={{ gap: `${getSpacing("metadata-row2-gap", 32)}px` }}>
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-2">
                    <EditableText 
                      value={getContent("clientLabel", "Client")} 
                      onSave={(v) => handleUpdate("clientLabel", v)}
                      fontSize={getTypography("clientLabel", 12, 700).size}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("clientLabel", s, w, lh, ls)}
                    />
                  </p>
                  <div className="flex items-center text-white" style={{ gap: `${getSpacing("client-icon-gap", 8)}px` }}>
                    <Briefcase size={14} className="text-brand-muted" />
                    <span className="text-sm">
                      <EditableText 
                        value={getContent("clientValue", project.client)} 
                        onSave={(v) => handleUpdate("clientValue", v)}
                        fontSize={getTypography("clientValue", 14, 400).size}
                        fontWeight={getTypography("clientValue", 14, 400).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("clientValue", s, w, lh, ls)}
                      />
                    </span>
                    <SpacingSlider 
                      value={getSpacing("client-icon-gap", 8)} 
                      onChange={(v) => handleSpacingUpdate("client-icon-gap", v)} 
                      label="Icon Gap" 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-brand-accent font-bold mb-2">
                    <EditableText 
                      value={getContent("toolsLabel", "Tools")} 
                      onSave={(v) => handleUpdate("toolsLabel", v)}
                      fontSize={getTypography("toolsLabel", 12, 700).size}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("toolsLabel", s, w, lh, ls)}
                    />
                  </p>
                  <div className="flex items-center text-white" style={{ gap: `${getSpacing("tools-icon-gap", 8)}px` }}>
                    <Wrench size={14} className="text-brand-muted" />
                    <div className="flex flex-wrap" style={{ gap: `${getSpacing("tools-chip-gap", 8)}px` }}>
                      {project.tools.map((tool, i) => (
                        <span key={tool} className="text-[10px] bg-brand-surface border border-brand-border px-2 py-0.5 rounded text-brand-muted uppercase tracking-tighter">
                          <EditableText 
                            value={getContent(`toolValue${i}`, tool)} 
                            onSave={(v) => handleUpdate(`toolValue${i}`, v)}
                            fontSize={getTypography(`toolValue${i}`, 10, 400).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`toolValue${i}`, s, w, lh, ls)}
                          />
                        </span>
                      ))}
                      <SpacingSlider 
                        value={getSpacing("tools-chip-gap", 8)} 
                        onChange={(v) => handleSpacingUpdate("tools-chip-gap", v)} 
                        label="Chips Gap" 
                      />
                    </div>
                  </div>
                </div>
                <SpacingSlider 
                  value={getSpacing("metadata-row2-gap", 32)} 
                  onChange={(v) => handleSpacingUpdate("metadata-row2-gap", v)} 
                  label="Client-Tools Gap" 
                />
              </div>

              <div className="col-span-2 mt-8 flex justify-center">
                <HorizontalSpacingSlider 
                  value={getSpacing("header-details-gap", 32)} 
                  onChange={(v) => handleSpacingUpdate("header-details-gap", v)} 
                  label="Details Grid Gap" 
                />
              </div>
            </div>
          </div>

          <div className="hidden lg:block self-stretch">
            <HorizontalSpacingSlider 
              value={getSpacing("header-horizontal-gap", 64)} 
              onChange={(v) => handleSpacingUpdate("header-horizontal-gap", v)} 
              label="Header Horizontal Gap" 
            />
          </div>

          <Reveal delay={0.2}>
            <div className={`w-full aspect-square rounded-[32px] bg-gradient-to-br ${colorMap[project.color]} border border-white/5 flex items-center justify-center p-12 relative overflow-hidden group lg:flex-1`}>
               <div className="absolute inset-0 bg-dots opacity-20" />
               <div className="w-full h-full bg-brand-bg/40 rounded-2xl backdrop-blur-md border border-white/10 flex items-center justify-center text-brand-muted italic font-light z-10 transition-transform duration-700 group-hover:scale-105">
                 [ Project Showcase Visual ]
               </div>
            </div>
          </Reveal>
        </div>

        <SpacingSlider 
          value={getSpacing("header-content-gap", 128)} 
          onChange={(v) => handleSpacingUpdate("header-content-gap", v)} 
          label="Header-Content Gap" 
        />

        {/* CONTENT */}
        <div 
          className="max-w-4xl"
          style={{ gap: `${getSpacing("content-gap", 128)}px`, display: 'flex', flexDirection: 'column' }}
        >
          <Reveal>
            <div className="space-y-6">
              <div className="flex items-center gap-4" style={{ marginBottom: `${getSpacing("challenge-title-text-gap", 24)}px` }}>
                <h2 className="font-display text-3xl font-bold uppercase tracking-tight">
                  <EditableText 
                    value={getContent("challengeTitle", "The Challenge")} 
                    onSave={(v) => handleUpdate("challengeTitle", v)}
                    fontSize={getTypography("challengeTitle", 30, 700).size}
                    fontWeight={getTypography("challengeTitle", 30, 700).weight}
                    lineHeight={getTypography("challengeTitle", 30, 700).lineHeight}
                    letterSpacing={getTypography("challengeTitle", 30, 700).letterSpacing}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("challengeTitle", s, w, lh, ls)}
                  />
                </h2>
                <div className="h-0.5 w-12 bg-brand-accent" />
              </div>
              <SpacingSlider 
                value={getSpacing("challenge-title-text-gap", 24)} 
                onChange={(v) => handleSpacingUpdate("challenge-title-text-gap", v)} 
                label="Challenge Title-Text Gap" 
              />
              <div className="text-brand-muted text-lg leading-relaxed">
                <EditableText 
                  multiline
                  value={getContent("challenge", project.challenge)} 
                  onSave={(v) => handleUpdate("challenge", v)}
                  fontSize={getTypography("challenge", 18, 400).size}
                  fontWeight={getTypography("challenge", 18, 400).weight}
                  lineHeight={getTypography("challenge", 18, 400).lineHeight}
                  letterSpacing={getTypography("challenge", 18, 400).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("challenge", s, w, lh, ls)}
                />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="space-y-6">
              <div className="flex items-center gap-4" style={{ marginBottom: `${getSpacing("solution-title-text-gap", 24)}px` }}>
                <h2 className="font-display text-3xl font-bold uppercase tracking-tight">
                  <EditableText 
                    value={getContent("solutionTitle", "The Solution")} 
                    onSave={(v) => handleUpdate("solutionTitle", v)}
                    fontSize={getTypography("solutionTitle", 30, 700).size}
                    fontWeight={getTypography("solutionTitle", 30, 700).weight}
                    lineHeight={getTypography("solutionTitle", 30, 700).lineHeight}
                    letterSpacing={getTypography("solutionTitle", 30, 700).letterSpacing}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("solutionTitle", s, w, lh, ls)}
                  />
                </h2>
                <div className="h-0.5 w-12 bg-brand-accent" />
              </div>
              <SpacingSlider 
                value={getSpacing("solution-title-text-gap", 24)} 
                onChange={(v) => handleSpacingUpdate("solution-title-text-gap", v)} 
                label="Solution Title-Text Gap" 
              />
              <div className="text-brand-muted text-lg leading-relaxed">
                <EditableText 
                  multiline
                  value={getContent("solution", project.solution)} 
                  onSave={(v) => handleUpdate("solution", v)}
                  fontSize={getTypography("solution", 18, 400).size}
                  fontWeight={getTypography("solution", 18, 400).weight}
                  lineHeight={getTypography("solution", 18, 400).lineHeight}
                  letterSpacing={getTypography("solution", 18, 400).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("solution", s, w, lh, ls)}
                />
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-brand-surface p-12 rounded-[40px] border border-brand-border space-y-6">
              <div className="flex items-center gap-4" style={{ marginBottom: `${getSpacing("outcome-title-text-gap", 24)}px` }}>
                <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-white">
                  <EditableText 
                    value={getContent("outcomeTitle", "The Outcome")} 
                    onSave={(v) => handleUpdate("outcomeTitle", v)}
                    fontSize={getTypography("outcomeTitle", 30, 700).size}
                    fontWeight={getTypography("outcomeTitle", 30, 700).weight}
                    lineHeight={getTypography("outcomeTitle", 30, 700).lineHeight}
                    letterSpacing={getTypography("outcomeTitle", 30, 700).letterSpacing}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("outcomeTitle", s, w, lh, ls)}
                  />
                </h2>
              </div>
              <SpacingSlider 
                value={getSpacing("outcome-title-text-gap", 24)} 
                onChange={(v) => handleSpacingUpdate("outcome-title-text-gap", v)} 
                label="Outcome Title-Text Gap" 
              />
              <div className="text-brand-accent text-2xl font-display font-medium leading-relaxed">
                <EditableText 
                  multiline
                  value={getContent("outcome", project.outcome)} 
                  onSave={(v) => handleUpdate("outcome", v)}
                  fontSize={getTypography("outcome", 24, 500).size}
                  fontWeight={getTypography("outcome", 24, 500).weight}
                  lineHeight={getTypography("outcome", 24, 500).lineHeight}
                  letterSpacing={getTypography("outcome", 24, 500).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("outcome", s, w, lh, ls)}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </motion.div>
  );
};

import { get, set } from "idb-keyval";

const interactionScreens = [
  {
    number: "01",
    title: "Screen 1 — Intent Detection & Confirmation",
    description: "The student mentions difficulty in natural conversation — not a formal request. The Coach detects the revision keyword and responds with a simple Yes/No confirmation before acting. Not every mention of difficulty means the student wants a full revision session — this single step keeps them in control without friction.",
    insight: "One decision that runs across the entire flow — edit appears on hover but only on structured inputs that build the revision plan, not on conversational messages. This is goal-driven interaction, not exploratory like ChatGPT and other (AI Tools). Edit is scoped to where it actually matters."
  },
  {
    number: "02",
    title: "Screen 2 — Flow Selection",
    description: "The Coach checks the backend for an existing learning path and surfaces the right options — revise from current path or start fresh. Two options, clearly labelled, no ambiguity. The student knows exactly where each choice leads before they tap anything."
  },
  {
    number: "03",
    title: "Screen 3 — Subject Selection",
    description: "Multi-select is allowed because revision rarely covers just one subject — especially close to exams. All selections happen upfront in one step, giving the Coach everything it needs to plan the full revision scope before going deeper into each subject sequentially."
  },
  {
    number: "04",
    title: "Screen 4 — Syllabus Selection",
    description: "Knowing a student's board alone isn't enough in India — many schools follow CBSE rules but use private publisher books with completely different chapter structures and topic names. Two options handle this: CBSE/NCERT students get the standard path instantly since chapters are already in the system. Students on private syllabi upload their syllabus index — the system reads it and builds the topic questions around exactly what's in their book."
  },
  {
    number: "05",
    title: "Screen 5 — Topic Selection",
    description: "The Coach handles one subject at a time sequentially — preventing the student from feeling overwhelmed. Within each subject, specific topics are selected rather than the whole subject broadly. Forcing specificity ensures the revision plan is focused and actionable rather than a generic overview."
  },
  {
    number: "06",
    title: "Screen 6 — Weak Area Identification",
    description: "The Coach asks the student to describe what they find difficult in their own words. This is the most important question in the entire flow — instead of assuming what the student struggles with, they define it themselves. That input directly prioritises difficult concepts in the revision plan, ensuring time is spent on what actually needs attention not what feels comfortable."
  },
  {
    number: "07",
    title: "Screen 7 — Scheduling",
    description: "The student sets a date and time per topic not per subject. This forces realistic thinking about how much time each area needs and gives the dashboard the data it needs to surface specific upcoming alerts tied to exactly what the student said they'd revise."
  },
  {
    number: "08",
    title: "Screen 8 — Move to Next Subject",
    description: "Once one subject is complete the Coach asks \"Would you like to move to the next subject?\" — Yes or No I'll do it later. A student under time pressure completes everything in one go. A student who wants to start immediately can stop and return later. Nothing is blocked either way."
  },
  {
    number: "09",
    title: "Screen 9 — Generating the Revision Path",
    description: "A full screen loading state appears with a progress indicator — \"Generating your revision path.\" The full screen treatment signals a clear transition — planning is over, something real is being built. When complete the student lands on the dashboard where actual revision begins."
  }
];

export const EditableText = ({ 
  value, 
  onSave, 
  fontSize,
  fontWeight,
  lineHeight,
  letterSpacing,
  onTypographySave,
  className = "", 
  multiline = false,
  placeholder = "Edit text...",
  as: Component = "span" 
}: { 
  value: string; 
  onSave: (val: string) => void; 
  fontSize?: number;
  fontWeight?: number;
  lineHeight?: number;
  letterSpacing?: number;
  onTypographySave?: (size: number, weight: number, lh: number, ls: number) => void;
  className?: string;
  multiline?: boolean;
  placeholder?: string;
  as?: any;
}) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [showTypography, setShowTypography] = React.useState(false);
  const [tempValue, setTempValue] = React.useState(value);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setTempValue(value);
  }, [value]);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowTypography(false);
        if (isEditing) {
          handleBlur();
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isEditing, tempValue]);

  const handleBlur = () => {
    if (tempValue !== value) {
      onSave(tempValue);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      handleBlur();
    }
    if (e.key === 'Escape') {
      setTempValue(value);
      setIsEditing(false);
    }
  };

  const style = {
    fontSize: fontSize ? `${fontSize}px` : undefined,
    fontWeight: fontWeight ? fontWeight : undefined,
    lineHeight: lineHeight !== undefined ? lineHeight : undefined,
    letterSpacing: letterSpacing !== undefined ? `${letterSpacing}px` : undefined
  };

  if (isEditing) {
    return (
      <div ref={containerRef} className={`inline-block w-full ${className}`} style={style}>
        {multiline ? (
          <textarea
            autoFocus
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="w-full bg-brand-accent/5 border-b border-brand-accent p-1 text-inherit focus:outline-none resize-none font-inherit"
            rows={Math.max(1, tempValue.split('\n').length)}
            style={style}
          />
        ) : (
          <input
            autoFocus
            type="text"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            className="w-full bg-brand-accent/5 border-b border-brand-accent p-1 text-inherit focus:outline-none font-inherit"
            style={style}
          />
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative group/editable inline-block ${className}`}>
      <Component 
        onClick={() => setIsEditing(true)}
        className={`cursor-text hover:bg-brand-accent/5 transition-colors rounded px-1 -mx-1`}
        style={style}
      >
        {value || <span className="opacity-30 italic">{placeholder}</span>}
      </Component>
      
      {!isEditing && (
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-0 group-hover/editable:opacity-100 transition-opacity z-50">
          <div 
            className="p-1 bg-brand-accent/20 rounded cursor-pointer hover:bg-brand-accent/40 transition-colors" 
            onClick={() => setIsEditing(true)}
          >
            <Plus size={10} className="text-brand-accent" />
          </div>
          {onTypographySave && (
            <div 
              className={`p-1 rounded cursor-pointer transition-colors ${showTypography ? 'bg-brand-accent text-white' : 'bg-white/10 text-brand-muted hover:text-white'}`}
              onClick={(e) => { e.stopPropagation(); setShowTypography(!showTypography); }}
            >
              <Type size={10} />
            </div>
          )}
        </div>
      )}

      {showTypography && onTypographySave && (
        <div 
          className="absolute top-full left-0 mt-2 z-[100] bg-[#111]/95 backdrop-blur-xl border border-brand-accent/30 p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] min-w-[220px]"
          onClick={e => e.stopPropagation()}
        >
          <div className="space-y-4">
             <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                   <span>Font Size</span>
                   <span className="text-brand-accent font-mono">{fontSize || 16}px</span>
                </div>
                <input 
                  type="range" min="8" max="120" step="1" 
                  value={fontSize || 16} 
                  onChange={(e) => onTypographySave(parseInt(e.target.value), fontWeight || 400, lineHeight || 1.2, letterSpacing || 0)}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-ew-resize accent-brand-accent"
                />
             </div>
             <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                   <span>Font Weight</span>
                   <span className="text-brand-accent font-mono">{fontWeight || 400}</span>
                </div>
                <input 
                  type="range" min="100" max="900" step="100" 
                  value={fontWeight || 400} 
                  onChange={(e) => onTypographySave(fontSize || 16, parseInt(e.target.value), lineHeight || 1.2, letterSpacing || 0)}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-ew-resize accent-brand-accent"
                />
             </div>
             <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                   <span>Line Height</span>
                   <span className="text-brand-accent font-mono">{lineHeight || 1.2}</span>
                </div>
                <input 
                  type="range" min="0.8" max="3" step="0.1" 
                  value={lineHeight || 1.2} 
                  onChange={(e) => onTypographySave(fontSize || 16, fontWeight || 400, parseFloat(e.target.value), letterSpacing || 0)}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-ew-resize accent-brand-accent"
                />
             </div>
             <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                   <span>Letter Spacing</span>
                   <span className="text-brand-accent font-mono">{letterSpacing || 0}px</span>
                </div>
                <input 
                  type="range" min="-5" max="20" step="0.5" 
                  value={letterSpacing || 0} 
                  onChange={(e) => onTypographySave(fontSize || 16, fontWeight || 400, lineHeight || 1.2, parseFloat(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-ew-resize accent-brand-accent"
                />
             </div>
             <button 
               onClick={() => setShowTypography(false)}
               className="w-full py-1.5 bg-brand-accent/10 hover:bg-brand-accent/20 text-brand-accent text-[10px] font-bold uppercase tracking-widest rounded-lg transition-colors border border-brand-accent/20"
             >
               Close
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const SpacingSlider = ({ value, onChange, label }: { value: number; onChange: (val: number) => void; label: string }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  return (
    <div 
      ref={containerRef}
      className="relative group/spacing flex items-center justify-center py-0 -my-2 h-4 transition-all"
      onMouseEnter={() => setIsVisible(true)}
      onClick={() => setIsVisible(true)}
    >
      <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-brand-accent/20 to-transparent opacity-0 group-hover/spacing:opacity-100 transition-opacity" />
      
      <div className={`relative z-50 flex items-center gap-4 bg-[#111] backdrop-blur-xl border border-brand-accent/30 px-5 py-2 rounded-full shadow-[0_0_30px_rgba(255,106,78,0.2)] transition-all duration-300 scale-90 md:scale-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">{label}</span>
          <span className="text-[10px] font-mono bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded ml-1">{value}px</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="150" 
          step="1" 
          value={value} 
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-32 h-1 bg-white/10 rounded-lg appearance-none cursor-ew-resize accent-brand-accent"
        />
        <button 
          onClick={() => onChange(value - 1)}
          className="p-1 hover:bg-white/10 rounded text-brand-muted hover:text-white transition-colors"
        >
          <Minus size={10} />
        </button>
        <button 
          onClick={() => onChange(value + 1)}
          className="p-1 hover:bg-white/10 rounded text-brand-muted hover:text-white transition-colors"
        >
          <Plus size={10} />
        </button>
      </div>
    </div>
  );
};

export const HorizontalSpacingSlider = ({ value, onChange, label }: { value: number; onChange: (val: number) => void; label: string }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  return (
    <div 
      ref={containerRef}
      className="relative group/h-spacing flex flex-col items-center justify-center px-0 -mx-2 w-4 h-full transition-all"
      onMouseEnter={() => setIsVisible(true)}
      onClick={() => setIsVisible(true)}
    >
      <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-brand-accent/20 to-transparent opacity-0 group-hover/h-spacing:opacity-100 transition-opacity" />
      
      <div className={`fixed z-[150] flex flex-col items-center gap-4 bg-[#111] backdrop-blur-xl border border-brand-accent/30 px-4 py-5 rounded-3xl shadow-[0_0_30px_rgba(255,106,78,0.2)] transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-90 pointer-events-none'}`} 
           style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
        <div className="flex flex-col items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">{label}</span>
          <span className="text-[10px] font-mono bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded">{value}px</span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="200" 
          step="4" 
          value={value} 
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-32 h-1 bg-white/10 rounded-lg appearance-none cursor-ew-resize accent-brand-accent"
        />
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onChange(Math.max(0, value - 4))}
            className="p-2 hover:bg-white/10 rounded-xl text-brand-muted hover:text-white transition-colors border border-white/5"
          >
            <Minus size={12} />
          </button>
          <button 
            onClick={() => onChange(Math.min(200, value + 4))}
            className="p-2 hover:bg-white/10 rounded-xl text-brand-muted hover:text-white transition-colors border border-white/5"
          >
            <Plus size={12} />
          </button>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-[9px] uppercase tracking-widest text-brand-muted hover:text-white transition-colors mt-2"
        >
          Close
        </button>
      </div>
    </div>
  );
};

function AIStudyPathsCaseStudy({ project }: { project: any }) {
  const [approachImage, setApproachImage] = React.useState<string | null>(null);
  const [interactionImages, setInteractionImages] = React.useState<Record<string, string>>({});
  const [editableScreens, setEditableScreens] = React.useState(interactionScreens);
  const [spacing, setSpacing] = React.useState<Record<string, number>>({});
  const [generalContent, setGeneralContent] = React.useState<Record<string, string>>({});
  const [typography, setTypography] = React.useState<Record<string, { size: number, weight: number, lineHeight: number, letterSpacing: number }>>({});
  const [isLoaded, setIsLoaded] = React.useState(false);

  // Initial Load
  React.useEffect(() => {
    const loadSavedState = async () => {
      try {
        const savedApproach = await get("ai-study-paths-approach");
        const savedInteractions = await get("ai-study-paths-interactions");
        const savedScreens = await get("ai-study-paths-screens");
        const savedGeneral = await get("ai-study-paths-general");
        const savedSpacing = await get("ai-study-paths-spacing");
        const savedTypography = await get("ai-study-paths-typography");

        if (savedApproach) setApproachImage(savedApproach);
        if (savedInteractions) setInteractionImages(savedInteractions);
        if (savedScreens) setEditableScreens(savedScreens);
        if (savedGeneral) setGeneralContent(savedGeneral);
        if (savedSpacing) setSpacing(savedSpacing);
        if (savedTypography) setTypography(savedTypography);
        
        setIsLoaded(true);
      } catch (error) {
        console.error("Failed to load saved state:", error);
        setIsLoaded(true);
      }
    };
    loadSavedState();
  }, []);

  const handleApproachUpload = async (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const b64 = e.target?.result as string;
      setApproachImage(b64);
      await set("ai-study-paths-approach", b64);
    };
    reader.readAsDataURL(file);
  };

  const handleInteractionUpload = async (screenNumber: string, file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const b64 = e.target?.result as string;
      const newImages = {
        ...interactionImages,
        [screenNumber]: b64
      };
      setInteractionImages(newImages);
      await set("ai-study-paths-interactions", newImages);
    };
    reader.readAsDataURL(file);
  };

  const handleScreenUpdate = async (index: number, field: string, value: string) => {
    const newScreens = [...editableScreens];
    newScreens[index] = { ...newScreens[index], [field]: value };
    setEditableScreens(newScreens);
    await set("ai-study-paths-screens", newScreens);
  };

  const handleGeneralUpdate = async (key: string, value: string) => {
    const newGeneral = { ...generalContent, [key]: value };
    setGeneralContent(newGeneral);
    await set("ai-study-paths-general", newGeneral);
  };

  const handleSpacingUpdate = async (key: string, value: number) => {
    const newSpacing = { ...spacing, [key]: value };
    setSpacing(newSpacing);
    await set("ai-study-paths-spacing", newSpacing);
  };

  const handleTypographyUpdate = async (key: string, size: number, weight: number, lineHeight: number, letterSpacing: number) => {
    const newTypography = { ...typography, [key]: { size, weight, lineHeight, letterSpacing } };
    setTypography(newTypography);
    await set("ai-study-paths-typography", newTypography);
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

  if (!isLoaded) {
    return <div className="min-h-screen bg-brand-bg flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-brand-accent border-t-transparent rounded-full animate-spin" />
    </div>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-16 pb-12"
    >
      <div className="absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)] pointer-events-none opacity-50 h-[800px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <Link to="/" className="inline-flex items-center gap-2 text-brand-muted hover:text-white transition-colors mb-12 uppercase text-xs tracking-widest font-bold">
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {/* HERO */}
        <section 
          className="relative"
          style={{ marginBottom: `${getSpacing("hero", 32)}px` }}
        >
          <div className="absolute -top-48 -left-48 w-96 h-96 bg-brand-accent/5 blur-[120px] pointer-events-none" />
          <Reveal>
            <h1 className="font-display text-4xl md:text-7xl font-extrabold leading-[1.1] max-w-5xl" style={{ marginBottom: `${getSpacing("hero-stats-gap", 40)}px` }}>
              <EditableText 
                value={getContent("heroTitle", project.title)} 
                onSave={(v) => handleGeneralUpdate("heroTitle", v)}
                fontSize={getTypography("heroTitle", 72, 800).size}
                fontWeight={getTypography("heroTitle", 72, 800).weight}
                lineHeight={getTypography("heroTitle", 72, 800).lineHeight}
                letterSpacing={getTypography("heroTitle", 72, 800).letterSpacing}
                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroTitle", s, w, lh, ls)}
              />
            </h1>
            <SpacingSlider 
              value={getSpacing("hero-stats-gap", 40)} 
              onChange={(v) => handleSpacingUpdate("hero-stats-gap", v)} 
              label="Stats-Title Gap" 
            />
            <div className="flex flex-wrap gap-4" style={{ marginBottom: `${getSpacing("hero-stats-bottom", 48)}px` }}>
               <div className="bg-brand-accent/20 px-6 py-3 rounded-full border border-brand-accent/30 flex items-center gap-3">
                  <span className="text-brand-accent font-bold text-2xl">
                    <EditableText 
                      value={getContent("heroStat1Val", "7.5X")} 
                      onSave={(v) => handleGeneralUpdate("heroStat1Val", v)}
                      fontSize={getTypography("heroStat1Val", 24, 700).size}
                      fontWeight={getTypography("heroStat1Val", 24, 700).weight}
                      lineHeight={getTypography("heroStat1Val", 24, 700).lineHeight}
                      letterSpacing={getTypography("heroStat1Val", 24, 700).letterSpacing}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroStat1Val", s, w, lh, ls)}
                    />
                  </span>
                  <span className="text-[10px] uppercase tracking-widest leading-none text-brand-accent">
                    <EditableText 
                      multiline
                      value={getContent("heroStat1Label", "Increase in\nAdoption")} 
                      onSave={(v) => handleGeneralUpdate("heroStat1Label", v)}
                      fontSize={getTypography("heroStat1Label", 10, 700).size}
                      fontWeight={getTypography("heroStat1Label", 10, 700).weight}
                      lineHeight={getTypography("heroStat1Label", 10, 700).lineHeight}
                      letterSpacing={getTypography("heroStat1Label", 10, 700).letterSpacing}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroStat1Label", s, w, lh, ls)}
                    />
                  </span>
               </div>
               <div className="bg-white/5 px-6 py-3 rounded-full border border-white/10 flex items-center gap-3">
                  <span className="text-white font-bold text-2xl">
                    <EditableText 
                      value={getContent("heroStat2Val", "26%")} 
                      onSave={(v) => handleGeneralUpdate("heroStat2Val", v)}
                      fontSize={getTypography("heroStat2Val", 24, 700).size}
                      fontWeight={getTypography("heroStat2Val", 24, 700).weight}
                      lineHeight={getTypography("heroStat2Val", 24, 700).lineHeight}
                      letterSpacing={getTypography("heroStat2Val", 24, 700).letterSpacing}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroStat2Val", s, w, lh, ls)}
                    />
                  </span>
                  <span className="text-[10px] uppercase tracking-widest leading-none text-brand-muted">
                    <EditableText 
                      multiline
                      value={getContent("heroStat2Label", "User\nRetention")} 
                      onSave={(v) => handleGeneralUpdate("heroStat2Label", v)}
                      fontSize={getTypography("heroStat2Label", 10, 700).size}
                      fontWeight={getTypography("heroStat2Label", 10, 700).weight}
                      lineHeight={getTypography("heroStat2Label", 10, 700).lineHeight}
                      letterSpacing={getTypography("heroStat2Label", 10, 700).letterSpacing}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroStat2Label", s, w, lh, ls)}
                    />
                  </span>
               </div>
               <div className="bg-white/5 px-6 py-3 rounded-full border border-white/10 flex items-center gap-3">
                  <span className="text-white font-bold text-2xl">
                    <EditableText 
                      value={getContent("heroStat3Val", "10-13m")} 
                      onSave={(v) => handleGeneralUpdate("heroStat3Val", v)}
                      fontSize={getTypography("heroStat3Val", 24, 700).size}
                      fontWeight={getTypography("heroStat3Val", 24, 700).weight}
                      lineHeight={getTypography("heroStat3Val", 24, 700).lineHeight}
                      letterSpacing={getTypography("heroStat3Val", 24, 700).letterSpacing}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroStat3Val", s, w, lh, ls)}
                    />
                  </span>
                  <span className="text-[10px] uppercase tracking-widest leading-none text-brand-muted">
                    <EditableText 
                      multiline
                      value={getContent("heroStat3Label", "Average\nSession")} 
                      onSave={(v) => handleGeneralUpdate("heroStat3Label", v)}
                      fontSize={getTypography("heroStat3Label", 10, 700).size}
                      fontWeight={getTypography("heroStat3Label", 10, 700).weight}
                      lineHeight={getTypography("heroStat3Label", 10, 700).lineHeight}
                      letterSpacing={getTypography("heroStat3Label", 10, 700).letterSpacing}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("heroStat3Label", s, w, lh, ls)}
                    />
                  </span>
               </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div 
              className="flex flex-col lg:flex-row items-start mt-16"
              style={{ gap: `${getSpacing("about-horizontal-gap", 64)}px` }}
            >
              <div className="lg:w-2/3">
                <h2 className="font-display text-3xl font-bold text-white uppercase tracking-tight" style={{ marginBottom: `${getSpacing("about-text-gap", 32)}px` }}>
                  <EditableText 
                    value={getContent("aboutTitle", "About YoLearn")} 
                    onSave={(v) => handleGeneralUpdate("aboutTitle", v)}
                    fontSize={getTypography("aboutTitle", 30, 700).size}
                    fontWeight={getTypography("aboutTitle", 30, 700).weight}
                    lineHeight={getTypography("aboutTitle", 30, 700).lineHeight}
                    letterSpacing={getTypography("aboutTitle", 30, 700).letterSpacing}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("aboutTitle", s, w, lh, ls)}
                  />
                </h2>
                <SpacingSlider 
                  value={getSpacing("about-text-gap", 32)} 
                  onChange={(v) => handleSpacingUpdate("about-text-gap", v)} 
                  label="Title-Text Gap" 
                />
                <div className="text-brand-muted text-xl font-light leading-relaxed" style={{ marginBottom: `${getSpacing("about-mission-gap", 32)}px` }}>
                  <EditableText 
                    multiline
                    value={getContent("aboutYoLearn", "YoLearn is an AI-native learning platform building hyper-personalized, emotionally adaptive AI tutors that help students learn through real-time conversations and structured learning paths. The startup is part of YourStory’s Tech30 2025 and the NVIDIA Inception Program 2026, with over 100K+ learners globally, showcasing strong early traction in AI-driven education.")} 
                    onSave={(v) => handleGeneralUpdate("aboutYoLearn", v)}
                    fontSize={getTypography("aboutYoLearn", 20, 300).size}
                    fontWeight={getTypography("aboutYoLearn", 20, 300).weight}
                    lineHeight={getTypography("aboutYoLearn", 20, 300).lineHeight}
                    letterSpacing={getTypography("aboutYoLearn", 20, 300).letterSpacing}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("aboutYoLearn", s, w, lh, ls)}
                  />
                </div>
                <SpacingSlider 
                  value={getSpacing("about-mission-gap", 32)} 
                  onChange={(v) => handleSpacingUpdate("about-mission-gap", v)} 
                  label="Text-Mission Gap" 
                />
                <h3 className="text-brand-accent font-bold uppercase text-xs tracking-widest" style={{ marginBottom: `${getSpacing("mission-text-gap", 16)}px` }}>
                  <EditableText 
                    value={getContent("missionTitle", "The Mission")} 
                    onSave={(v) => handleGeneralUpdate("missionTitle", v)}
                    fontSize={getTypography("missionTitle", 12, 700).size}
                    fontWeight={getTypography("missionTitle", 12, 700).weight}
                    lineHeight={getTypography("missionTitle", 12, 700).lineHeight}
                    letterSpacing={getTypography("missionTitle", 12, 700).letterSpacing}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("missionTitle", s, w, lh, ls)}
                  />
                </h3>
                <SpacingSlider 
                  value={getSpacing("mission-text-gap", 16)} 
                  onChange={(v) => handleSpacingUpdate("mission-text-gap", v)} 
                  label="Mission Title-Text Gap" 
                />
                <div className="text-brand-muted text-lg font-light leading-relaxed">
                  <EditableText 
                    multiline
                    value={getContent("mission", "The mission is ambitious. It has a goal of building 1 billion AI Tutor by 2030 — a world where every student, regardless of background, has access to their own personal AI tutor, coach, and study buddy. The kind of 1:1 attention that was previously only available to students whose families could afford private tutoring.")} 
                    onSave={(v) => handleGeneralUpdate("mission", v)}
                    fontSize={getTypography("mission", 18, 300).size}
                    fontWeight={getTypography("mission", 18, 300).weight}
                    lineHeight={getTypography("mission", 18, 300).lineHeight}
                    letterSpacing={getTypography("mission", 18, 300).letterSpacing}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("mission", s, w, lh, ls)}
                  />
                </div>
              </div>
              
              <div className="hidden lg:block self-stretch">
                <HorizontalSpacingSlider 
                  value={getSpacing("about-horizontal-gap", 64)} 
                  onChange={(v) => handleSpacingUpdate("about-horizontal-gap", v)} 
                  label="About Horizontal Gap" 
                />
              </div>

              <div className="bg-brand-surface p-10 rounded-[32px] border border-brand-border lg:w-1/3 flex flex-col" style={{ gap: `${getSpacing("side-meta-gap", 32)}px` }}>
                 <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-bold">
                      <EditableText 
                        value={getContent("roleLabel", "Role")} 
                        onSave={(v) => handleGeneralUpdate("roleLabel", v)}
                        fontSize={getTypography("roleLabel", 10, 700).size}
                        fontWeight={getTypography("roleLabel", 10, 700).weight}
                        lineHeight={getTypography("roleLabel", 10, 700).lineHeight}
                        letterSpacing={getTypography("roleLabel", 10, 700).letterSpacing}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("roleLabel", s, w, lh, ls)}
                      />
                    </div>
                    <div className="text-white font-medium">
                      <EditableText 
                        value={getContent("roleValue", "AI Product Designer")} 
                        onSave={(v) => handleGeneralUpdate("roleValue", v)}
                        fontSize={getTypography("roleValue", 16, 500).size}
                        fontWeight={getTypography("roleValue", 16, 500).weight}
                        lineHeight={getTypography("roleValue", 16, 500).lineHeight}
                        letterSpacing={getTypography("roleValue", 16, 500).letterSpacing}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("roleValue", s, w, lh, ls)}
                      />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-bold">
                      <EditableText 
                        value={getContent("durationLabel", "Duration")} 
                        onSave={(v) => handleGeneralUpdate("durationLabel", v)}
                        fontSize={getTypography("durationLabel", 10, 700).size}
                        fontWeight={getTypography("durationLabel", 10, 700).weight}
                        lineHeight={getTypography("durationLabel", 10, 700).lineHeight}
                        letterSpacing={getTypography("durationLabel", 10, 700).letterSpacing}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("durationLabel", s, w, lh, ls)}
                      />
                    </div>
                    <div className="text-white font-medium">
                      <EditableText 
                        value={getContent("durationValue", "1 Months (Nov 2025 - Dec 2026)")} 
                        onSave={(v) => handleGeneralUpdate("durationValue", v)}
                        fontSize={getTypography("durationValue", 16, 500).size}
                        fontWeight={getTypography("durationValue", 16, 500).weight}
                        lineHeight={getTypography("durationValue", 16, 500).lineHeight}
                        letterSpacing={getTypography("durationValue", 16, 500).letterSpacing}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("durationValue", s, w, lh, ls)}
                      />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-brand-accent font-bold">
                      <EditableText 
                        value={getContent("toolsLabel", "Tools")} 
                        onSave={(v) => handleGeneralUpdate("toolsLabel", v)}
                        fontSize={getTypography("toolsLabel", 10, 700).size}
                        fontWeight={getTypography("toolsLabel", 10, 700).weight}
                        lineHeight={getTypography("toolsLabel", 10, 700).lineHeight}
                        letterSpacing={getTypography("toolsLabel", 10, 700).letterSpacing}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("toolsLabel", s, w, lh, ls)}
                      />
                    </div>
                    <div className="flex flex-wrap" style={{ gap: `${getSpacing("side-tools-chip-gap", 8)}px` }}>
                       {getContent("toolsValue", "Figma, Google AI Studio, Notion").split(",").map((tool, i) => (
                         <span key={tool} className="text-[10px] bg-brand-accent/5 border border-brand-accent/20 px-2 py-0.5 rounded text-brand-accent uppercase tracking-tighter">
                            {tool.trim()}
                         </span>
                       ))}
                       <SpacingSlider 
                        value={getSpacing("side-tools-chip-gap", 8)} 
                        onChange={(v) => handleSpacingUpdate("side-tools-chip-gap", v)} 
                        label="Chips Gap" 
                      />
                    </div>
                 </div>
                 <SpacingSlider 
                    value={getSpacing("side-meta-gap", 32)} 
                    onChange={(v) => handleSpacingUpdate("side-meta-gap", v)} 
                    label="Side Metadata Gap" 
                  />
              </div>
            </div>
          </Reveal>
        </section>
        
        <SpacingSlider 
          value={getSpacing("hero-personas-gap", 48)} 
          onChange={(v) => handleSpacingUpdate("hero-personas-gap", v)} 
          label="Hero-Personas Gap" 
        />
        
        <SectionDivider 
          id="hero-divider" 
          spacingValue={getSpacing("hero-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("hero-divider", v)} 
          getSpacing={getSpacing}
          handleSpacingUpdate={handleSpacingUpdate}
          getContent={getContent}
          handleGeneralUpdate={handleGeneralUpdate}
          getTypography={getTypography}
          handleTypographyUpdate={handleTypographyUpdate}
        />

        {/* AI PERSONAS */}
        <section 
          className="relative"
          style={{ marginBottom: `${getSpacing("personas", 32)}px` }}
        >
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-brand-accent/[0.02] blur-[150px] pointer-events-none" />
           <Reveal>
             <h2 className="font-display text-3xl font-bold uppercase tracking-tight" style={{ marginBottom: `${getSpacing("personas-grid-gap", 48)}px` }}>
               <EditableText 
                  value={getContent("personasTitle", "Three Distinct AI Personas")} 
                  onSave={(v) => handleGeneralUpdate("personasTitle", v)}
                  fontSize={getTypography("personasTitle", 30, 700).size}
                  fontWeight={getTypography("personasTitle", 30, 700).weight}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("personasTitle", s, w, lh, ls)}
                />
             </h2>
             <SpacingSlider 
                value={getSpacing("personas-grid-gap", 48)} 
                onChange={(v) => handleSpacingUpdate("personas-grid-gap", v)} 
                label="Title-Grid Gap" 
             />
             <div 
                className="grid grid-cols-1 md:grid-cols-3" 
                style={{ gap: `${getSpacing("personas-horizontal-gap", 48)}px` }}
              >
                <div className="flex flex-col">
                   <div className="w-16 h-16 bg-brand-bg border border-brand-accent rounded-2xl flex items-center justify-center font-display text-2xl font-bold text-brand-accent mb-6">1</div>
                   <h3 className="text-xl font-bold text-white font-display uppercase tracking-tight" style={{ marginBottom: `${getSpacing("persona-text-gap", 24)}px` }}>
                     <EditableText 
                        value={getContent("persona1Title", "AI Tutor")} 
                        onSave={(v) => handleGeneralUpdate("persona1Title", v)}
                        fontSize={getTypography("persona1Title", 20, 700).size}
                        fontWeight={getTypography("persona1Title", 20, 700).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("persona1Title", s, w, lh, ls)}
                      />
                   </h3>
                   <SpacingSlider 
                      value={getSpacing("persona-text-gap", 24)} 
                      onChange={(v) => handleSpacingUpdate("persona-text-gap", v)} 
                      label="Persona Title-Text Gap" 
                   />
                   <div className="text-brand-muted font-light leading-relaxed">
                     <EditableText 
                        multiline
                        value={getContent("persona1Desc", "Helps students understand and learn new concepts through real-time conversation.")} 
                        onSave={(v) => handleGeneralUpdate("persona1Desc", v)}
                        fontSize={getTypography("persona1Desc", 16, 300).size}
                        fontWeight={getTypography("persona1Desc", 16, 300).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("persona1Desc", s, w, lh, ls)}
                      />
                   </div>
                </div>
                <div className="flex flex-col">
                   <div className="w-16 h-16 bg-brand-bg border border-brand-accent rounded-2xl flex items-center justify-center font-display text-2xl font-bold text-white mb-6">2</div>
                   <h3 className="text-xl font-bold text-white font-display uppercase tracking-tight" style={{ marginBottom: `${getSpacing("persona2-text-gap", 24)}px` }}>
                     <EditableText 
                        value={getContent("persona2Title", "AI Coach")} 
                        onSave={(v) => handleGeneralUpdate("persona2Title", v)}
                        fontSize={getTypography("persona2Title", 20, 700).size}
                        fontWeight={getTypography("persona2Title", 20, 700).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("persona2Title", s, w, lh, ls)}
                      />
                   </h3>
                   <SpacingSlider 
                      value={getSpacing("persona2-text-gap", 24)} 
                      onChange={(v) => handleSpacingUpdate("persona2-text-gap", v)} 
                      label="Persona 2 Title-Text Gap" 
                   />
                   <div className="text-brand-muted font-light leading-relaxed">
                     <EditableText 
                        multiline
                        value={getContent("persona2Desc", "Plans, guides, and strategizes a student's learning journey, acting as a personal academic advisor.")} 
                        onSave={(v) => handleGeneralUpdate("persona2Desc", v)}
                        fontSize={getTypography("persona2Desc", 16, 300).size}
                        fontWeight={getTypography("persona2Desc", 16, 300).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("persona2Desc", s, w, lh, ls)}
                      />
                   </div>
                </div>
                <div className="flex flex-col">
                   <div className="w-16 h-16 bg-brand-bg border border-brand-accent rounded-2xl flex items-center justify-center font-display text-2xl font-bold text-brand-muted mb-6">3</div>
                   <h3 className="text-xl font-bold text-white font-display uppercase tracking-tight" style={{ marginBottom: `${getSpacing("persona3-text-gap", 24)}px` }}>
                     <EditableText 
                        value={getContent("persona3Title", "AI Buddy")} 
                        onSave={(v) => handleGeneralUpdate("persona3Title", v)}
                        fontSize={getTypography("persona3Title", 20, 700).size}
                        fontWeight={getTypography("persona3Title", 20, 700).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("persona3Title", s, w, lh, ls)}
                      />
                   </h3>
                   <SpacingSlider 
                      value={getSpacing("persona3-text-gap", 24)} 
                      onChange={(v) => handleSpacingUpdate("persona3-text-gap", v)} 
                      label="Persona 3 Title-Text Gap" 
                   />
                   <div className="text-brand-muted font-light leading-relaxed">
                     <EditableText 
                        multiline
                        value={getContent("persona3Desc", "Keeps students motivated, engaged, and emotionally supported throughout their studies.")} 
                        onSave={(v) => handleGeneralUpdate("persona3Desc", v)}
                        fontSize={getTypography("persona3Desc", 16, 300).size}
                        fontWeight={getTypography("persona3Desc", 16, 300).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("persona3Desc", s, w, lh, ls)}
                      />
                   </div>
                </div>
             </div>
          </Reveal>
        </section>
        <SectionDivider 
          id="personas-divider" 
          spacingValue={getSpacing("personas-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("personas-divider", v)} 
          getSpacing={getSpacing}
          handleSpacingUpdate={handleSpacingUpdate}
          getContent={getContent}
          handleGeneralUpdate={handleGeneralUpdate}
          getTypography={getTypography}
          handleTypographyUpdate={handleTypographyUpdate}
        />

        {/* GAP */}
        <section 
          className="bg-white/[0.02] p-8 md:p-12 rounded-[60px] border border-white/5 relative overflow-hidden"
          style={{ marginBottom: `${getSpacing("gap-section", 32)}px` }}
        >
           <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-brand-accent/[0.03] to-transparent pointer-events-none" />
           <div className="max-w-4xl mx-auto relative z-10">
             <Reveal>
                <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight" style={{ marginBottom: `${getSpacing("gap-title-bottom", 40)}px` }}>
                  <EditableText 
                    multiline
                    value={getContent("gapTitle", "The Gap Nobody\nHad Solved Yet")} 
                    onSave={(v) => handleGeneralUpdate("gapTitle", v)}
                    fontSize={getTypography("gapTitle", 60, 700).size}
                    fontWeight={getTypography("gapTitle", 60, 700).weight}
                    onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("gapTitle", s, w, lh, ls)}
                  />
                </h2>
                <div className="text-brand-muted text-xl font-light leading-relaxed" style={{ gap: `${getSpacing("gap-content-gap", 32)}px`, display: 'flex', flexDirection: 'column' }}>
                   <div>
                     <EditableText 
                        multiline
                        value={getContent("gapPara1", "YoLearn was already strong at helping students learn new concepts through the AI Tutor and structured Learning Paths. But the moment a student shifted into exam mode — when the goal changed from understanding to recalling under pressure — the platform had nothing structured to offer them.")} 
                        onSave={(v) => handleGeneralUpdate("gapPara1", v)}
                        fontSize={getTypography("gapPara1", 20, 300).size}
                        fontWeight={getTypography("gapPara1", 20, 300).weight}
                        lineHeight={getTypography("gapPara1", 20, 300).lineHeight}
                        letterSpacing={getTypography("gapPara1", 20, 300).letterSpacing}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("gapPara1", s, w, lh, ls)}
                      />
                   </div>
                   <SpacingSlider 
                      value={getSpacing("gap-para1-quote-gap", 32)} 
                      onChange={(v) => handleSpacingUpdate("gap-para1-quote-gap", v)} 
                      label="Para 1-Quote Gap" 
                   />
                   <div className="p-8 border-l-4 border-brand-accent bg-brand-surface">
                     <div className="text-white font-medium italic">
                        <EditableText 
                          multiline
                          value={getContent("gapQuote", "\"This wasn't a minor edge case. Exam revision is one of the highest-stress, highest-stakes moments in a student's lifecycle.\"")} 
                          onSave={(v) => handleGeneralUpdate("gapQuote", v)}
                          fontSize={getTypography("gapQuote", 18, 500).size}
                          fontWeight={getTypography("gapQuote", 18, 500).weight}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("gapQuote", s, w, lh, ls)}
                        />
                     </div>
                   </div>
                   <SpacingSlider 
                      value={getSpacing("gap-quote-para2-gap", 32)} 
                      onChange={(v) => handleSpacingUpdate("gap-quote-para2-gap", v)} 
                      label="Quote-Para 2 Gap" 
                   />
                   <div>
                     <EditableText 
                        multiline
                        value={getContent("gapPara2", "Learning Paths were the closest thing we had. But they were built for mastery, not for the sprint of exam prep. This prioritized depth and progression. Revision demands speed and ruthless prioritization. These are fundamentally different mindsets, and the same tool couldn't serve both well.")} 
                        onSave={(v) => handleGeneralUpdate("gapPara2", v)}
                        fontSize={getTypography("gapPara2", 20, 300).size}
                        fontWeight={getTypography("gapPara2", 20, 300).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("gapPara2", s, w, lh, ls)}
                      />
                   </div>
                   <SpacingSlider 
                      value={getSpacing("gap-para2-para3-gap", 32)} 
                      onChange={(v) => handleSpacingUpdate("gap-para2-para3-gap", v)} 
                      label="Para 2-Para 3 Gap" 
                   />
                   <div>
                     <EditableText 
                        multiline
                        value={getContent("gapPara3", "And there was another problem. The Learning Path external tool itself had low adoption. Students weren't gravitating toward standalone tools — they were spending their time somewhere else entirely. Only 4% of users ever used it.")} 
                        onSave={(v) => handleGeneralUpdate("gapPara3", v)}
                        fontSize={getTypography("gapPara3", 20, 300).size}
                        fontWeight={getTypography("gapPara3", 20, 300).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("gapPara3", s, w, lh, ls)}
                      />
                   </div>
                </div>
             </Reveal>
           </div>
        </section>
        <SectionDivider 
          id="intro-divider" 
          spacingValue={getSpacing("intro-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("intro-divider", v)} 
          getSpacing={getSpacing}
          handleSpacingUpdate={handleSpacingUpdate}
          getContent={getContent}
          handleGeneralUpdate={handleGeneralUpdate}
          getTypography={getTypography}
          handleTypographyUpdate={handleTypographyUpdate}
        />

        {/* RESEARCH */}
        <section 
          className="px-6"
          style={{ marginBottom: `${getSpacing("research", 32)}px` }}
        >
           <Reveal>
             <h2 className="font-display text-3xl font-bold uppercase tracking-tight" style={{ marginBottom: `${getSpacing("research-title-bottom", 48)}px` }}>
               <EditableText 
                  value={getContent("researchTitle", "Understanding the Problem")} 
                  onSave={(v) => handleGeneralUpdate("researchTitle", v)}
                  fontSize={getTypography("researchTitle", 30, 700).size}
                  fontWeight={getTypography("researchTitle", 30, 700).weight}
                  lineHeight={getTypography("researchTitle", 30, 700).lineHeight}
                  letterSpacing={getTypography("researchTitle", 30, 700).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("researchTitle", s, w, lh, ls)}
                />
             </h2>
             <SpacingSlider 
                value={getSpacing("research-intro-gap", 48)} 
                onChange={(v) => handleSpacingUpdate("research-intro-gap", v)} 
                label="Title-Intro Gap" 
             />
             <div className="text-brand-muted text-xl max-w-3xl leading-relaxed" style={{ marginBottom: `${getSpacing("research-intro-bottom", 48)}px` }}>
                <EditableText 
                  multiline
                  value={getContent("researchIntro", "Before jumping into solutions, I needed to understand how students actually revise — not how we assumed they did. I spoke with 5 students across classes 8 to 12. I kept the sessions open-ended, focusing on behavior over opinion.")} 
                  onSave={(v) => handleGeneralUpdate("researchIntro", v)}
                  fontSize={getTypography("researchIntro", 20, 300).size}
                  fontWeight={getTypography("researchIntro", 20, 300).weight}
                  lineHeight={getTypography("researchIntro", 20, 300).lineHeight}
                  letterSpacing={getTypography("researchIntro", 20, 300).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("researchIntro", s, w, lh, ls)}
                />
             </div>
             <SpacingSlider 
                value={getSpacing("research-grid-gap", 48)} 
                onChange={(v) => handleSpacingUpdate("research-grid-gap", v)} 
                label="Intro-Grid Gap" 
             />
             <div 
                className="flex flex-col lg:flex-row items-start" 
                style={{ gap: `${getSpacing("research-horizontal-gap", 32)}px` }}
              >
                <div className="lg:w-1/3 space-y-4">
                  <h3 className="text-brand-accent uppercase text-xs tracking-widest font-bold">
                    <EditableText 
                      value={getContent("testimonialsTitle", "User Testimonials")} 
                      onSave={(v) => handleGeneralUpdate("testimonialsTitle", v)}
                      fontSize={getTypography("testimonialsTitle", 12, 700).size}
                      fontWeight={getTypography("testimonialsTitle", 12, 700).weight}
                      lineHeight={getTypography("testimonialsTitle", 12, 700).lineHeight}
                      letterSpacing={getTypography("testimonialsTitle", 12, 700).letterSpacing}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("testimonialsTitle", s, w, lh, ls)}
                    />
                  </h3>
                   {[
                    { key: "t1", grade: "Class 8", quote: "I just revise whatever I remember first." },
                    { key: "t2", grade: "Class 9", quote: "I mostly do the topics I already understand." },
                    { key: "t3", grade: "Class 10", quote: "I start revising just a few days before exams." },
                    { key: "t4", grade: "Class 11", quote: "I switch between videos and notes depending on what I feel like doing." },
                    { key: "t5", grade: "Class 12", quote: "I try to cover everything quickly, but I’m not sure what’s important." }
                  ].map((item, i) => (
                    <div key={i} className="p-6 bg-brand-surface border border-brand-border rounded-2xl">
                       <div className="text-brand-accent text-[10px] font-bold uppercase tracking-widest mb-2">
                         <EditableText 
                            value={getContent(`testimonialGrade${i}`, item.grade)} 
                            onSave={(v) => handleGeneralUpdate(`testimonialGrade${i}`, v)}
                            fontSize={getTypography(`testimonialGrade${i}`, 10, 700).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`testimonialGrade${i}`, s, w, lh, ls)}
                          />
                       </div>
                       <div className="text-white italic text-sm">
                         <EditableText 
                            multiline
                            value={getContent(`testimonialQuote${i}`, `"${item.quote}"`)} 
                            onSave={(v) => handleGeneralUpdate(`testimonialQuote${i}`, v)}
                            fontSize={getTypography(`testimonialQuote${i}`, 14, 400).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`testimonialQuote${i}`, s, w, lh, ls)}
                          />
                       </div>
                    </div>
                  ))}
               </div>

               <div className="hidden lg:block self-stretch">
                <HorizontalSpacingSlider 
                  value={getSpacing("research-horizontal-gap", 32)} 
                  onChange={(v) => handleSpacingUpdate("research-horizontal-gap", v)} 
                  label="Research Horizontal Gap" 
                />
               </div>

               <div className="lg:w-2/3 space-y-8">
                  <h3 className="text-brand-accent uppercase text-xs tracking-widest font-bold" style={{ marginBottom: `${getSpacing("insights-title-gap", 24)}px` }}>
                    <EditableText 
                      value={getContent("insightsTitle", "Key Insights")} 
                      onSave={(v) => handleGeneralUpdate("insightsTitle", v)}
                      fontSize={getTypography("insightsTitle", 12, 700).size}
                      onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insightsTitle", s, w, lh, ls)}
                    />
                  </h3>
                  <SpacingSlider 
                    value={getSpacing("insights-title-gap", 24)} 
                    onChange={(v) => handleSpacingUpdate("insights-title-gap", v)} 
                    label="Insights Title Gap" 
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <h4 className="text-white font-bold text-lg underline decoration-brand-accent underline-offset-4 decoration-2">
                         <EditableText 
                            value={getContent("insight1Title", "Revision is unstructured")} 
                            onSave={(v) => handleGeneralUpdate("insight1Title", v)}
                            fontSize={getTypography("insight1Title", 18, 700).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight1Title", s, w, lh, ls)}
                          />
                       </h4>
                       <div className="text-brand-muted text-sm font-light leading-relaxed">
                         <EditableText 
                            multiline
                            value={getContent("insight1Desc", "Students decide what to revise based on what they recall in the moment, rather than following a clear plan.")} 
                            onSave={(v) => handleGeneralUpdate("insight1Desc", v)}
                            fontSize={getTypography("insight1Desc", 14, 300).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight1Desc", s, w, lh, ls)}
                          />
                       </div>
                    </div>
                    <div className="space-y-4">
                       <h4 className="text-white font-bold text-lg underline decoration-brand-accent underline-offset-4 decoration-2">
                         <EditableText 
                            value={getContent("insight2Title", "Preference for familiar topics")} 
                            onSave={(v) => handleGeneralUpdate("insight2Title", v)}
                            fontSize={getTypography("insight2Title", 18, 700).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight2Title", s, w, lh, ls)}
                          />
                       </h4>
                       <div className="text-brand-muted text-sm font-light leading-relaxed">
                         <EditableText 
                            multiline
                            value={getContent("insight2Desc", "Learners revisit concepts they already understand while avoiding topics where they lack clarity.")} 
                            onSave={(v) => handleGeneralUpdate("insight2Desc", v)}
                            fontSize={getTypography("insight2Desc", 14, 300).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight2Desc", s, w, lh, ls)}
                          />
                       </div>
                    </div>
                    <div className="space-y-4">
                       <h4 className="text-white font-bold text-lg underline decoration-brand-accent underline-offset-4 decoration-2">
                         <EditableText 
                            value={getContent("insight3Title", "Revision starts too late")} 
                            onSave={(v) => handleGeneralUpdate("insight3Title", v)}
                            fontSize={getTypography("insight3Title", 18, 700).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight3Title", s, w, lh, ls)}
                          />
                       </h4>
                       <div className="text-brand-muted text-sm font-light leading-relaxed">
                         <EditableText 
                            multiline
                            value={getContent("insight3Desc", "Most students begin revising only a few days before exams, leading to rushed preparation.")} 
                            onSave={(v) => handleGeneralUpdate("insight3Desc", v)}
                            fontSize={getTypography("insight3Desc", 14, 300).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight3Desc", s, w, lh, ls)}
                          />
                       </div>
                    </div>
                    <div className="space-y-4">
                       <h4 className="text-white font-bold text-lg underline decoration-brand-accent underline-offset-4 decoration-2">
                         <EditableText 
                            value={getContent("insight4Title", "Lack of prioritization")} 
                            onSave={(v) => handleGeneralUpdate("insight4Title", v)}
                            fontSize={getTypography("insight4Title", 18, 700).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight4Title", s, w, lh, ls)}
                          />
                       </h4>
                       <div className="text-brand-muted text-sm font-light leading-relaxed">
                         <EditableText 
                            multiline
                            value={getContent("insight4Desc", "Students are unsure which topics matter most, resulting in unfocused revision.")} 
                            onSave={(v) => handleGeneralUpdate("insight4Desc", v)}
                            fontSize={getTypography("insight4Desc", 14, 300).size}
                            onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insight4Desc", s, w, lh, ls)}
                          />
                       </div>
                    </div>
                  </div>
                  <div className="p-8 bg-brand-accent/5 border border-brand-accent/20 rounded-3xl mt-8">
                     <h4 className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4">
                       <EditableText 
                          value={getContent("patternsTitle", "Emerging Patterns")} 
                          onSave={(v) => handleGeneralUpdate("patternsTitle", v)}
                          fontSize={getTypography("patternsTitle", 12, 700).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("patternsTitle", s, w, lh, ls)}
                        />
                     </h4>
                     <div 
                        className="grid grid-cols-1 md:grid-cols-2"
                        style={{ gap: `${getSpacing("patterns-horizontal-gap", 32)}px` }}
                      >
                        <div>
                           <div className="text-white font-bold mb-2">
                             <EditableText 
                                value={getContent("pattern1Title", "Reactive Revisers")} 
                                onSave={(v) => handleGeneralUpdate("pattern1Title", v)}
                                fontSize={getTypography("pattern1Title", 16, 700).size}
                                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("pattern1Title", s, w, lh, ls)}
                              />
                           </div>
                           <div className="text-brand-muted text-sm italic">
                             <EditableText 
                                multiline
                                value={getContent("pattern1Desc", "Start late and struggle with time constraints.")} 
                                onSave={(v) => handleGeneralUpdate("pattern1Desc", v)}
                                fontSize={getTypography("pattern1Desc", 14, 400).size}
                                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("pattern1Desc", s, w, lh, ls)}
                              />
                           </div>
                        </div>
                        <div>
                           <div className="text-white font-bold mb-2">
                             <EditableText 
                                value={getContent("pattern2Title", "Comfort Revisers")} 
                                onSave={(v) => handleGeneralUpdate("pattern2Title", v)}
                                fontSize={getTypography("pattern2Title", 16, 700).size}
                                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("pattern2Title", s, w, lh, ls)}
                              />
                           </div>
                           <div className="text-brand-muted text-sm italic">
                             <EditableText 
                                multiline
                                value={getContent("pattern2Desc", "Focus on familiar topics instead of weaker areas.")} 
                                onSave={(v) => handleGeneralUpdate("pattern2Desc", v)}
                                fontSize={getTypography("pattern2Desc", 14, 400).size}
                                onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("pattern2Desc", s, w, lh, ls)}
                              />
                           </div>
                        </div>
                     </div>
                     <div className="mt-8 flex justify-center">
                        <HorizontalSpacingSlider 
                          value={getSpacing("patterns-horizontal-gap", 32)} 
                          onChange={(v) => handleSpacingUpdate("patterns-horizontal-gap", v)} 
                          label="Patterns Spacing" 
                        />
                     </div>
                  </div>
               </div>
            </div>
          </Reveal>
        </section>
        <SectionDivider 
          id="research-divider" 
          spacingValue={getSpacing("research-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("research-divider", v)} 
          getSpacing={getSpacing}
          handleSpacingUpdate={handleSpacingUpdate}
          getContent={getContent}
          handleGeneralUpdate={handleGeneralUpdate}
          getTypography={getTypography}
          handleTypographyUpdate={handleTypographyUpdate}
        />

        {/* PROBLEM TO APPROACH */}
        <section 
          className="flex flex-col lg:flex-row items-start relative gap-12"
          style={{ 
            marginBottom: `${getSpacing("problem-approach", 32)}px`,
            gap: `${getSpacing("problem-approach-horizontal-gap", 48)}px`
          }}
        >
           <div className="absolute top-1/2 -right-48 w-96 h-96 bg-brand-accent/[0.05] blur-[120px] pointer-events-none" />
           <div className="flex-1">
             <Reveal>
               <h2 className="font-display text-4xl font-bold mb-10 leading-tight">
               <EditableText 
                  value={getContent("problemToApproachTitle", "From Problem to Approach")} 
                  onSave={(v) => handleGeneralUpdate("problemToApproachTitle", v)}
                  fontSize={getTypography("problemToApproachTitle", 40, 700).size}
                  fontWeight={getTypography("problemToApproachTitle", 40, 700).weight}
                  lineHeight={getTypography("problemToApproachTitle", 40, 700).lineHeight}
                  letterSpacing={getTypography("problemToApproachTitle", 40, 700).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("problemToApproachTitle", s, w, lh, ls)}
                />
             </h2>
             <div className="space-y-8 text-brand-muted text-lg font-light leading-relaxed">
                <div>
                  <EditableText 
                    multiline
                    value={getContent("problemIntro", "When we looked at where students were actually spending their time on the platform, the answer was clear — chat. Not tools, not external features. Chat was the primary product experience, accounting for 70–85% of all user sessions.")} 
                    onSave={(v) => handleGeneralUpdate("problemIntro", v)}
                  />
                </div>
                <div className="p-8 border-l-4 border-brand-accent bg-brand-surface">
                   <div className="text-white italic">
                      <EditableText 
                        multiline
                        value={getContent("problemQuote", "\"Even the right solution fails if it exists outside the user’s primary workflow.\"")} 
                        onSave={(v) => handleGeneralUpdate("problemQuote", v)}
                      />
                   </div>
                </div>
                <div>
                  <EditableText 
                    multiline
                    value={getContent("problemOutro", "If we wanted students to actually use it, it couldn’t be another external feature. It had to live inside the experience they were already engaging with. The AI Coach was the natural fit.")} 
                    onSave={(v) => handleGeneralUpdate("problemOutro", v)}
                  />
                </div>
             </div>
           </Reveal>
          </div>

          <div className="hidden lg:block self-stretch">
            <HorizontalSpacingSlider 
              value={getSpacing("problem-approach-horizontal-gap", 48)} 
              onChange={(v) => handleSpacingUpdate("problem-approach-horizontal-gap", v)} 
              label="Approach Horizontal Gap" 
            />
          </div>

          <Reveal delay={0.2}>
            <div className="relative group lg:flex-1 w-full">
                 {approachImage ? (
                    <div className="relative w-full h-auto bg-brand-surface rounded-[40px] border border-brand-border overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] group/approach-img">
                       <img 
                          src={approachImage} 
                          className="w-full h-auto block transition-all duration-700 group-hover/approach-img:scale-[1.02]" 
                          alt="Approach Visual" 
                       />
                       <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/approach-img:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                          <input 
                             type="file" 
                             accept="image/*"
                             className="absolute inset-0 opacity-0 cursor-pointer z-10"
                             onChange={(e) => e.target.files?.[0] && handleApproachUpload(e.target.files[0])}
                          />
                          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                             <ImageIcon size={24} className="text-white" />
                          </div>
                          <p className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Replace Approach Visual</p>
                       </div>
                    </div>
                 ) : (
                    <div className="w-full min-h-[400px] bg-brand-surface rounded-[40px] border border-dashed border-brand-border/50 flex flex-col items-center justify-center p-12 overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)] group-hover:border-brand-accent/50 transition-all duration-500 relative">
                       <div className="absolute inset-0 bg-dots opacity-5" />
                       <input 
                          type="file" 
                          accept="image/*"
                          className="absolute inset-0 opacity-0 cursor-pointer z-20"
                          onChange={(e) => e.target.files?.[0] && handleApproachUpload(e.target.files[0])}
                       />
                       <div className="text-brand-muted/10 font-display text-7xl font-extrabold rotate-[-12deg] absolute top-10 left-10 select-none">CHAT</div>
                       <div className="text-brand-accent/10 font-display text-7xl font-extrabold rotate-[15deg] absolute bottom-10 right-10 select-none">COACH</div>
                       
                       <div className="relative z-10 flex flex-col items-center text-center">
                          <div className="w-16 h-16 bg-white/[0.05] rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-accent/20 transition-all duration-500">
                             <Plus size={32} className="text-brand-accent group-hover:rotate-90 transition-transform" />
                          </div>
                          <p className="text-brand-muted uppercase tracking-[0.3em] text-[10px] font-black mb-2">Upload visual</p>
                          <p className="text-brand-muted/40 text-[9px] uppercase tracking-widest">Click or drag & drop</p>
                       </div>
                    </div>
                 )}
              </div>
           </Reveal>
        </section>
        <SectionDivider 
          id="problem-divider" 
          spacingValue={getSpacing("problem-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("problem-divider", v)} 
          getSpacing={getSpacing}
          handleSpacingUpdate={handleSpacingUpdate}
          getContent={getContent}
          handleGeneralUpdate={handleGeneralUpdate}
          getTypography={getTypography}
          handleTypographyUpdate={handleTypographyUpdate}
        />

        {/* AI INTERACTION */}
        <section 
          className="relative"
          style={{ marginBottom: `${getSpacing("ai-interaction", 32)}px` }}
        >
           <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-brand-accent/[0.03] to-transparent opacity-50 pointer-events-none" />
           <Reveal>
             <h2 className="font-display text-3xl font-bold uppercase tracking-tight underline decoration-brand-accent decoration-2 underline-offset-8 font-extrabold" style={{ marginBottom: `${getSpacing("ai-interaction-title-bottom", 48)}px` }}>
                <EditableText 
                  value={getContent("aiInteractionTitle", "Designing the AI Interaction")} 
                  onSave={(v) => handleGeneralUpdate("aiInteractionTitle", v)}
                  fontSize={getTypography("aiInteractionTitle", 30, 800).size}
                  fontWeight={getTypography("aiInteractionTitle", 30, 800).weight}
                  lineHeight={getTypography("aiInteractionTitle", 30, 800).lineHeight}
                  letterSpacing={getTypography("aiInteractionTitle", 30, 800).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("aiInteractionTitle", s, w, lh, ls)}
                />
             </h2>
             <SpacingSlider 
                value={getSpacing("ai-interaction-intro-gap", 48)} 
                onChange={(v) => handleSpacingUpdate("ai-interaction-intro-gap", v)} 
                label="Title-Intro Gap" 
             />
             <div className="max-w-4xl text-brand-muted text-lg font-light leading-relaxed" style={{ gap: `${getSpacing("ai-interaction-content-gap", 48)}px`, display: 'flex', flexDirection: 'column' }}>
                <div>
                  <EditableText 
                    multiline
                    value={getContent("aiInteractionIntro", "I started by brainstorming how students naturally talk about revision — exploring the kinds of words and phrases they use when they're thinking about exam prep. In Gemini, saying the word \"image\" within a message automatically activates the tool. No formal command needed — the word itself carries the intent and the tool responds to it. That pattern clicked immediately. We didn't need to wait for a perfectly structured request — we just needed to listen for the right signals.")} 
                    onSave={(v) => handleGeneralUpdate("aiInteractionIntro", v)}
                  />
                </div>
                
                <div className="bg-brand-bg2 p-10 rounded-[32px] border border-brand-border">
                   <h3 className="text-white font-bold text-sm uppercase tracking-widest" style={{ marginBottom: `${getSpacing("stage-title-bottom", 24)}px` }}>
                     <EditableText 
                        value={getContent("stage1Title", "Stage 1 — Intent detection")} 
                        onSave={(v) => handleGeneralUpdate("stage1Title", v)}
                        fontSize={getTypography("stage1Title", 14, 700).size}
                        fontWeight={getTypography("stage1Title", 14, 700).weight}
                        lineHeight={getTypography("stage1Title", 14, 700).lineHeight}
                        letterSpacing={getTypography("stage1Title", 14, 700).letterSpacing}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("stage1Title", s, w, lh, ls)}
                      />
                   </h3>
                   <SpacingSlider 
                      value={getSpacing("stage1-text-gap", 24)} 
                      onChange={(v) => handleSpacingUpdate("stage1-text-gap", v)} 
                      label="Stage 1 Title-Text Gap" 
                   />
                   <div className="text-brand-muted text-sm font-light leading-relaxed">
                     <EditableText 
                        multiline
                        value={getContent("stage1Desc", "The AI Coach listens for keywords within a student's natural message (e.g. \"revise,\" \"difficulty,\" \"prepare\"). When detected, rather than immediately launching into a workflow, it confirms the student's intent first. This keeps the experience controlled without feeling robotic — the Coach is used for many things, and not every message that contains the word \"revise\" means the student wants to start a full revision session.")} 
                        onSave={(v) => handleGeneralUpdate("stage1Desc", v)}
                        fontSize={getTypography("stage1Desc", 14, 300).size}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("stage1Desc", s, w, lh, ls)}
                      />
                   </div>
                </div>

                <div className="bg-brand-bg2 p-10 rounded-[32px] border border-brand-border">
                   <h3 className="text-white font-bold text-sm uppercase tracking-widest" style={{ marginBottom: `${getSpacing("stage2-title-bottom", 24)}px` }}>
                     <EditableText 
                        value={getContent("stage2Title", "Stage 2 — Context check")} 
                        onSave={(v) => handleGeneralUpdate("stage2Title", v)}
                        fontSize={getTypography("stage2Title", 14, 700).size}
                        fontWeight={getTypography("stage2Title", 14, 700).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("stage2Title", s, w, lh, ls)}
                      />
                   </h3>
                   <SpacingSlider 
                      value={getSpacing("stage2-title-bottom", 24)} 
                      onChange={(v) => handleSpacingUpdate("stage2-title-bottom", v)} 
                      label="Stage 2 Title-Text Gap" 
                   />
                   <div className="text-brand-muted text-sm font-light leading-relaxed">
                     <EditableText 
                        multiline
                        value={getContent("stage2Desc", "Once intent is confirmed, the system silently checks the backend for an existing learning path for that subject. The student sees nothing — no loading state, no waiting. The check happens in the background and the next step surfaces naturally in the conversation, powered by a pre-defined question set served via API.")} 
                        onSave={(v) => handleGeneralUpdate("stage2Desc", v)}
                        fontSize={getTypography("stage2Desc", 14, 300).size}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("stage2Desc", s, w, lh, ls)}
                      />
                   </div>
                </div>
             </div>
           </Reveal>
        </section>
        <SectionDivider 
          id="interaction-divider" 
          spacingValue={getSpacing("interaction-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("interaction-divider", v)} 
          getSpacing={getSpacing}
          handleSpacingUpdate={handleSpacingUpdate}
          getContent={getContent}
          handleGeneralUpdate={handleGeneralUpdate}
          getTypography={getTypography}
          handleTypographyUpdate={handleTypographyUpdate}
        />

        {/* INTERACTION MODEL SCREENS */}
        <section 
          className="relative px-6 md:px-0"
          style={{ marginBottom: `${getSpacing("interaction-screens", 32)}px` }}
        >
           <Reveal>
              <h2 className="font-display text-4xl font-bold uppercase tracking-tight mb-12 text-center text-white">
                <EditableText 
                  value={getContent("screensTitle", "The Full Interaction Model (Screens 1-9)")} 
                  onSave={(v) => handleGeneralUpdate("screensTitle", v)}
                  fontSize={getTypography("screensTitle", 36, 700).size}
                  fontWeight={getTypography("screensTitle", 36, 700).weight}
                  lineHeight={getTypography("screensTitle", 36, 700).lineHeight}
                  letterSpacing={getTypography("screensTitle", 36, 700).letterSpacing}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("screensTitle", s, w, lh, ls)}
                />
              </h2>
              <div className="space-y-12">
                 {editableScreens.map((screen, idx) => (
                   <div key={screen.number} className="group/screen border-b border-white/5 pb-12 last:border-0 last:pb-0">
                     {/* Content */}
                     <div className="max-w-4xl mx-auto mb-10">
                       <div className="flex items-baseline gap-6" style={{ marginBottom: `${getSpacing(`screen-title-bottom-${idx}`, 24)}px` }}>
                         <p className="text-brand-accent font-display text-7xl font-black opacity-20 leading-none">
                            <EditableText 
                              value={screen.number} 
                              onSave={(v) => handleScreenUpdate(idx, "number", v)}
                              fontSize={getTypography(`screenNum${idx}`, 72, 900).size}
                              onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`screenNum${idx}`, s, w, lh, ls)}
                            />
                         </p>
                         <h3 className="text-white font-bold text-3xl md:text-4xl uppercase tracking-tight font-display leading-tight w-full">
                           <EditableText 
                             value={screen.title} 
                             onSave={(v) => handleScreenUpdate(idx, "title", v)}
                             className="w-full"
                             fontSize={getTypography(`screenTitle${idx}`, 40, 700).size}
                             onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`screenTitle${idx}`, s, w, lh, ls)}
                           />
                         </h3>
                         <SpacingSlider 
                           value={getSpacing(`screen-title-icon-gap-${idx}`, 24)} 
                           onChange={(v) => handleSpacingUpdate(`screen-title-icon-gap-${idx}`, v)} 
                           label="Num-Title Gap" 
                           orientation="horizontal"
                         />
                       </div>
                       
                       <div className="pl-0 md:pl-32 flex flex-col" style={{ gap: `${getSpacing(`screen-content-stack-${idx}`, 24)}px` }}>
                          <div className="text-brand-muted text-xl font-light leading-relaxed">
                             <EditableText 
                               multiline
                               value={screen.description} 
                               onSave={(v) => handleScreenUpdate(idx, "description", v)}
                               fontSize={getTypography(`screenDesc${idx}`, 20, 300).size}
                               onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`screenDesc${idx}`, s, w, lh, ls)}
                             />
                          </div>
                          {screen.insight && (
                            <div className="bg-white/[0.02] border-l-4 border-brand-accent/40 px-8 py-6 rounded-r-2xl">
                              <p className="text-brand-accent uppercase text-[10px] font-bold tracking-[0.2em] mb-4">
                                <EditableText 
                                  value={getContent("insightLabel", "Key Insight")} 
                                  onSave={(v) => handleGeneralUpdate("insightLabel", v)}
                                  fontSize={getTypography("insightLabel", 10, 700).size}
                                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("insightLabel", s, w, lh, ls)}
                                />
                              </p>
                              <div className="text-brand-muted text-sm italic font-light leading-relaxed">
                                <EditableText 
                                  multiline
                                  value={screen.insight} 
                                  onSave={(v) => handleScreenUpdate(idx, "insight", v)}
                                  fontSize={getTypography(`screenInsight${idx}`, 14, 300).size}
                                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`screenInsight${idx}`, s, w, lh, ls)}
                                />
                              </div>
                            </div>
                          )}
                          <SpacingSlider 
                            value={getSpacing(`screen-content-stack-${idx}`, 24)} 
                            onChange={(v) => handleSpacingUpdate(`screen-content-stack-${idx}`, v)} 
                            label="Content Stack Gap" 
                          />
                       </div>
                     </div>

                     {/* Upload Below */}
                     <div className="mb-0">
                       {interactionImages[screen.number] ? (
                         <div className="relative w-full h-auto bg-brand-surface rounded-[40px] border border-brand-border overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] group/screen-img">
                           <img 
                             src={interactionImages[screen.number]} 
                             className="w-full h-auto block transition-all duration-700 group-hover/screen-img:scale-[1.02]" 
                             alt={screen.title} 
                           />
                           <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/screen-img:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                             <input 
                               type="file" 
                               accept="image/*"
                               className="absolute inset-0 opacity-0 cursor-pointer z-10"
                               onChange={(e) => e.target.files?.[0] && handleInteractionUpload(screen.number, e.target.files[0])}
                             />
                             <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                               <ImageIcon size={24} className="text-white" />
                             </div>
                             <p className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Replace Screen {screen.number}</p>
                           </div>
                         </div>
                       ) : (
                         <div className="w-full min-h-[300px] md:min-h-[500px] bg-brand-surface rounded-[40px] border border-dashed border-brand-border/50 flex flex-col items-center justify-center p-12 overflow-hidden hover:border-brand-accent/50 transition-all duration-500 relative group/upload">
                           <div className="absolute inset-0 bg-dots opacity-5" />
                           <input 
                             type="file" 
                             accept="image/*"
                             className="absolute inset-0 opacity-0 cursor-pointer z-20"
                             onChange={(e) => e.target.files?.[0] && handleInteractionUpload(screen.number, e.target.files[0])}
                           />
                           <div className="relative z-10 flex flex-col items-center text-center">
                             <div className="w-20 h-20 bg-white/[0.05] rounded-full flex items-center justify-center mb-6 group-hover/upload:bg-brand-accent/20 transition-all duration-500">
                               <Plus size={36} className="text-brand-accent group-hover/upload:rotate-90 transition-transform" />
                             </div>
                             <p className="text-brand-muted uppercase tracking-[0.3em] text-[10px] font-black mb-2">Upload Screen {screen.number}</p>
                             <p className="text-brand-muted/40 text-[9px] uppercase tracking-widest">Click or drag & drop</p>
                           </div>
                         </div>
                       )}
                     </div>
                   </div>
                 ))}
              </div>

           </Reveal>
        </section>
        <SectionDivider 
          id="interaction-model-divider" 
          spacingValue={getSpacing("interaction-model-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("interaction-model-divider", v)} 
        />

        {/* EXPERIMENT */}
        <section 
          className="py-12 bg-brand-accent rounded-[80px] text-brand-bg overflow-hidden relative shadow-[0_40px_100px_rgba(232,124,62,0.2)]"
          style={{ marginBottom: `${getSpacing("experiment-section", 32)}px` }}
        >
           <motion.div 
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -right-64 -top-64 w-[800px] h-[800px] bg-white opacity-10 rounded-full blur-[100px]" 
           />
           <div className="max-w-4xl mx-auto px-12 relative z-10 text-center">
              <Reveal>
                 <h2 className="font-display text-4xl md:text-5xl font-extrabold leading-tight" style={{ marginBottom: `${getSpacing("experiment-title-bottom", 24)}px` }}>
                    <EditableText 
                      value={getContent("experimentTitle", "Dynamic vs Structured Case")} 
                      onSave={(v) => handleGeneralUpdate("experimentTitle", v)}
                    />
                 </h2>
                 <div className="text-sm uppercase tracking-widest font-bold opacity-80 decoration-brand-bg/50 underline underline-offset-8" style={{ marginBottom: `${getSpacing("experiment-sub-bottom", 48)}px` }}>
                    <EditableText 
                      value={getContent("experimentSub", "THE GOOGLE AI STUDIO EXPERIMENT")} 
                      onSave={(v) => handleGeneralUpdate("experimentSub", v)}
                    />
                 </div>
                 <SpacingSlider 
                    value={getSpacing("experiment-grid-gap", 48)} 
                    onChange={(v) => handleSpacingUpdate("experiment-grid-gap", v)} 
                    label="Experiment Title-Grid Gap" 
                 />
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
                    <div className="bg-[#00000022] p-8 rounded-3xl border border-white/20">
                       <h4 className="font-bold text-xl mb-4">
                         <EditableText 
                            value={getContent("exp1Title", "Structured Preset")} 
                            onSave={(v) => handleGeneralUpdate("exp1Title", v)}
                          />
                       </h4>
                       <div className="text-sm leading-relaxed opacity-90">
                         <EditableText 
                            multiline
                            value={getContent("exp1Desc", "Clean, controlled, predictable. Every question appears in the right order with nothing missed. The conversation remains stable and goal-oriented.")} 
                            onSave={(v) => handleGeneralUpdate("exp1Desc", v)}
                          />
                       </div>
                    </div>
                    <div className="bg-[#00000022] p-8 rounded-3xl border border-white/20">
                       <h4 className="font-bold text-xl mb-4">
                         <EditableText 
                            value={getContent("exp2Title", "Dynamic Generation")} 
                            onSave={(v) => handleGeneralUpdate("exp2Title", v)}
                          />
                       </h4>
                       <div className="text-sm leading-relaxed opacity-90">
                         <EditableText 
                            multiline
                            value={getContent("exp2Desc", "Broken exchanges. The AI has no awareness that the flow was interrupted. It cannot guarantee coherent messages or complete information collection.")} 
                            onSave={(v) => handleGeneralUpdate("exp2Desc", v)}
                          />
                       </div>
                    </div>
                 </div>
                 <div className="mt-12 pt-12 border-t border-brand-bg/10">
                    <div className="text-2xl font-display font-black uppercase italic tracking-tighter">
                       <EditableText 
                          multiline
                          value={getContent("expQuote", "\"A revision plan built on incomplete inputs isn't a revision plan — it's a guess.\"")} 
                          onSave={(v) => handleGeneralUpdate("expQuote", v)}
                        />
                    </div>
                 </div>
              </Reveal>
           </div>
        </section>
        <SectionDivider 
          id="experiment-divider" 
          spacingValue={getSpacing("experiment-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("experiment-divider", v)} 
        />

        <SectionDivider 
          id="experiment-spacer" 
          spacingValue={getSpacing("experiment-spacer", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("experiment-spacer", v)} 
        />
        {/* DASHBOARD LOGIC */}
        <section 
          className="relative"
          style={{ marginBottom: `${getSpacing("dashboard-logic", 32)}px` }}
        >
           <div className="absolute -top-24 -left-48 w-[600px] h-[600px] bg-brand-accent/[0.03] blur-[150px] pointer-events-none" />
           <Reveal>
             <h2 className="font-display text-3xl font-bold uppercase tracking-tight underline decoration-brand-accent decoration-2 underline-offset-8 font-extrabold" style={{ marginBottom: `${getSpacing("dashboard-logic-title-bottom", 48)}px` }}>
                <EditableText 
                  value={getContent("scenario2Title", "Scenario 2: Review & Finalize Your Path")} 
                  onSave={(v) => handleGeneralUpdate("scenario2Title", v)}
                />
             </h2>
             <div className="max-w-4xl space-y-12 text-brand-muted text-lg font-light leading-relaxed mb-12">
                <div className="text-brand-muted text-lg font-light leading-relaxed">
                  <EditableText 
                    multiline
                    value={getContent("scenario2Desc", "This flow is for students returning to an existing plan. It acts as a bridge between the chat and the study dashboard to ensure no information is outdated. Once the student selects \"Revise Within Current Path\" the Coach asks nothing further. The existing learning path already has everything needed — subject, topics, progress data. Generation starts immediately inline within the chat. One choice, no friction, system gets to work.")} 
                    onSave={(v) => handleGeneralUpdate("scenario2Desc", v)}
                  />
                </div>
                
                <div className="bg-brand-bg2 p-10 rounded-[32px] border border-brand-border">
                   <h3 className="text-white font-bold text-xl uppercase tracking-tight font-display" style={{ marginBottom: `${getSpacing("scenario2-box-text-gap", 24)}px` }}>
                      <EditableText 
                        value={getContent("scenario2CoreTitle", "\"Review Or Set Your Revision Details\" (The Core Decision)")} 
                        onSave={(v) => handleGeneralUpdate("scenario2CoreTitle", v)}
                      />
                   </h3>
                   <SpacingSlider 
                      value={getSpacing("scenario2-box-text-gap", 24)} 
                      onChange={(v) => handleSpacingUpdate("scenario2-box-text-gap", v)} 
                      label="Box Title-Text Gap" 
                   />
                   <div style={{ marginBottom: `${getSpacing("scenario2-list-gap", 24)}px` }}>
                      <EditableText 
                        multiline
                        value={getContent("scenario2CoreDesc", "This screen is the final check. I kept the Class and Board fields here and made them editable, which is a key difference from the New Path flow.")} 
                        onSave={(v) => handleGeneralUpdate("scenario2CoreDesc", v)}
                      />
                   </div>
                   <SpacingSlider 
                      value={getSpacing("scenario2-list-gap", 24)} 
                      onChange={(v) => handleSpacingUpdate("scenario2-list-gap", v)} 
                      label="Text-List Gap" 
                   />
                   <ul className="list-none text-sm" style={{ gap: `${getSpacing("scenario2-list-item-gap", 24)}px`, display: 'flex', flexDirection: 'column' }}>
                      <li className="flex gap-4">
                         <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2 shrink-0" />
                         <div className="w-full">
                            <EditableText 
                              multiline
                              value={getContent("scenario2Bullet1", "Why we removed these from the New Path: In a New Path, the Class and Board are taken directly from Onboarding. Since the student just set these up, asking for them again would be redundant.")} 
                              onSave={(v) => handleGeneralUpdate("scenario2Bullet1", v)}
                            />
                         </div>
                      </li>
                      <li className="flex gap-4">
                         <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2 shrink-0" />
                         <div className="w-full">
                            <EditableText 
                              multiline
                              value={getContent("scenario2Bullet2", "Why we kept these in the Existing Path: An existing path could be months old. A student who started a path in 9th grade might now be in 10th grade.")} 
                              onSave={(v) => handleGeneralUpdate("scenario2Bullet2", v)}
                            />
                         </div>
                      </li>
                      <li className="flex gap-4">
                         <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2 shrink-0" />
                         <div className="w-full">
                            <EditableText 
                              multiline
                              value={getContent("scenario2Bullet3", "The Goal: If we didn't show the Class and Board fields here, the AI might keep giving the student 9th-grade work even if they’ve moved up. Keeping these editable lets the student quickly update their grade or board right on the spot, ensuring the study material matches their current school life without them needing to dig through account settings.")} 
                              onSave={(v) => handleGeneralUpdate("scenario2Bullet3", v)}
                            />
                         </div>
                      </li>
                   </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="p-8 bg-brand-surface border border-brand-border rounded-3xl">
                      <h4 className="text-white font-bold mb-4">
                        <EditableText 
                          value={getContent("scenario2Card1Title", "Subject-Specific Tabs & Add Button")} 
                          onSave={(v) => handleGeneralUpdate("scenario2Card1Title", v)}
                        />
                      </h4>
                      <div className="text-sm font-light leading-relaxed">
                        <EditableText 
                          multiline
                          value={getContent("scenario2Card1Desc", "Simple tabs at the top for subjects like English, Science, or Math. Next to these tabs is a \"+\" (Add) button. This lets them manage a multi-subject plan from one screen.")} 
                          onSave={(v) => handleGeneralUpdate("scenario2Card1Desc", v)}
                        />
                      </div>
                   </div>
                   <div className="p-8 bg-brand-surface border border-brand-border rounded-3xl">
                      <h4 className="text-white font-bold mb-4">
                        <EditableText 
                          value={getContent("scenario2Card2Title", "The Learning Unit (4-Field Container)")} 
                          onSave={(v) => handleGeneralUpdate("scenario2Card2Title", v)}
                        />
                      </h4>
                      <div className="text-sm font-light leading-relaxed">
                        <EditableText 
                          multiline
                          value={getContent("scenario2Card2Desc", "The core planning happens in a box with four fields: Topic, Topic Description, Notes, and Reminder. Goal is to turn a broad idea into a clear task (e.g. \"Focus on the Square Root method\").")} 
                          onSave={(v) => handleGeneralUpdate("scenario2Card2Desc", v)}
                        />
                      </div>
                   </div>
                </div>
             </div>

            </Reveal>
         </section>

         <SectionDivider 
            id="dashboard-detail-divider" 
            spacingValue={getSpacing("dashboard-divider", 32)} 
            onSpacingChange={(v) => handleSpacingUpdate("dashboard-divider", v)} 
         />

         <section 
            className="relative"
            style={{ marginBottom: `${getSpacing("study-engine", 32)}px` }}
         >
            <Reveal>
               <h2 className="font-display text-3xl font-bold uppercase tracking-tight" style={{ marginBottom: `${getSpacing("study-engine-grid-gap", 48)}px` }}>
                <EditableText 
                  value={getContent("studyEngineTitle", "The Study Engine: Logic & Calculation")} 
                  onSave={(v) => handleGeneralUpdate("studyEngineTitle", v)}
                />
             </h2>
             <SpacingSlider 
                value={getSpacing("study-engine-grid-gap", 48)} 
                onChange={(v) => handleSpacingUpdate("study-engine-grid-gap", v)} 
                label="Engine Title-Grid Gap" 
             />
             <div className="flex flex-col" style={{ gap: `${getSpacing("study-engine-internal-gap", 48)}px` }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                   <div className="space-y-6">
                      <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
                         <h4 className="text-brand-accent font-bold mb-4">
                            <EditableText 
                              value={getContent("engine1Title", "1. Reusing Internal Tools")} 
                              onSave={(v) => handleGeneralUpdate("engine1Title", v)}
                            />
                         </h4>
                         <div className="text-brand-muted text-sm font-light leading-relaxed">
                            <EditableText 
                              multiline
                              value={getContent("engine1Desc", "To be efficient with development resources, I linked the dashboard to our existing internal quiz tool.")} 
                              onSave={(v) => handleGeneralUpdate("engine1Desc", v)}
                            />
                         </div>
                      </div>
                      <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
                         <h4 className="text-brand-accent font-bold mb-4">
                            <EditableText 
                              value={getContent("engine2Title", "2. Automatic Progress Calculation")} 
                              onSave={(v) => handleGeneralUpdate("engine2Title", v)}
                            />
                         </h4>
                         <div className="text-brand-muted text-sm font-light leading-relaxed">
                            <EditableText 
                              multiline
                              value={getContent("engine2Desc", "Each topic's progress is tied directly to its quiz score. For example, if a student completes 30% of a quiz, the indicator updates instantly.")} 
                              onSave={(v) => handleGeneralUpdate("engine2Desc", v)}
                            />
                         </div>
                      </div>
                      <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
                         <h4 className="text-brand-accent font-bold mb-4">
                            <EditableText 
                              value={getContent("engine3Title", "3. The Math Hierarchy")} 
                              onSave={(v) => handleGeneralUpdate("engine3Title", v)}
                            />
                         </h4>
                         <div className="text-brand-muted text-sm font-light leading-relaxed">
                            <EditableText 
                              multiline
                              value={getContent("engine3Desc", "Subject Progress: Calculated as the average of all topic scores under that subject (e.g., four topics at 20%, 30%, 50%, and 70% results in a 42.5% Subject Score).")} 
                              onSave={(v) => handleGeneralUpdate("engine3Desc", v)}
                            />
                         </div>
                      </div>
                   </div>
                   <div className="space-y-6">
                      <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
                         <h4 className="text-brand-accent font-bold mb-4">
                            <EditableText 
                              value={getContent("engine4Title", "4. Personalized AI Notes")} 
                              onSave={(v) => handleGeneralUpdate("engine4Title", v)}
                            />
                         </h4>
                         <div className="text-brand-muted text-sm font-light leading-relaxed">
                            <EditableText 
                              multiline
                              value={getContent("engine4Desc", "Next to the quiz, a \"Notes\" button generates AI notes tailored to the weak areas identified in the chat. It uses Tavily to fetch external articles and videos so the student doesn't waste time searching.")} 
                              onSave={(v) => handleGeneralUpdate("engine4Desc", v)}
                            />
                         </div>
                      </div>
                      <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
                         <h4 className="text-brand-accent font-bold mb-4">
                            <EditableText 
                              value={getContent("engine5Title", "5. Monthly Progress")} 
                              onSave={(v) => handleGeneralUpdate("engine5Title", v)}
                            />
                         </h4>
                         <div className="text-brand-muted text-sm font-light leading-relaxed">
                            <EditableText 
                              multiline
                              value={getContent("engine5Desc", "Calculated as the average of all Subject scores completed that month.")} 
                              onSave={(v) => handleGeneralUpdate("engine5Desc", v)}
                            />
                         </div>
                      </div>
                      <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
                         <h4 className="text-brand-accent font-bold mb-4">
                            <EditableText 
                              value={getContent("engine6Title", "6. Manual Overrides")} 
                              onSave={(v) => handleGeneralUpdate("engine6Title", v)}
                            />
                         </h4>
                         <div className="text-brand-muted text-sm font-light leading-relaxed">
                            <EditableText 
                              multiline
                              value={getContent("engine6Desc", "I kept a dropdown next to a topic to mark it as \"Completed\" or \"Pending,\" giving the student ultimate control over their studying status.")} 
                              onSave={(v) => handleGeneralUpdate("engine6Desc", v)}
                            />
                         </div>
                      </div>
                      <div className="p-8 bg-brand-surface rounded-3xl border border-brand-border">
                         <h4 className="text-brand-accent font-bold mb-4">
                            <EditableText 
                              value={getContent("engine7Title", "7. The Syllabus Trigger")} 
                              onSave={(v) => handleGeneralUpdate("engine7Title", v)}
                            />
                         </h4>
                         <div className="text-brand-muted text-sm font-light leading-relaxed">
                            <EditableText 
                              multiline
                              value={getContent("engine7Desc", "Next to the subject name, I added a Syllabus Button. By allowing an upload directly on the dashboard, the student can instantly update their source material, which triggers the AI to refresh the entire roadmap without leaving the main execution zone.")} 
                              onSave={(v) => handleGeneralUpdate("engine7Desc", v)}
                            />
                         </div>
                      </div>
                      <div className="p-8 bg-brand-accent/10 border border-brand-accent/20 rounded-3xl">
                         <h3 className="text-brand-accent font-bold uppercase text-[10px] tracking-widest mb-6 px-4 pt-4">Sorting 'Weak' vs 'Priority'</h3>
                         <div className="space-y-8 p-4">
                            <div>
                               <div className="text-white font-bold mb-1">
                                  <EditableText 
                                    value={getContent("engineSortingBucket1Title", "The \"Weak\" Bucket (< 60%)")} 
                                    onSave={(v) => handleGeneralUpdate("engineSortingBucket1Title", v)}
                                  />
                               </div>
                               <div className="text-brand-muted text-xs leading-relaxed">
                                  <EditableText 
                                    multiline
                                    value={getContent("engineSortingBucket1Desc", "Topics where the student is struggling with the basics. AI flags these for a deep-dive review of the core syllabus.")} 
                                    onSave={(v) => handleGeneralUpdate("engineSortingBucket1Desc", v)}
                                  />
                               </div>
                            </div>
                            <div>
                               <div className="text-white font-bold mb-1">
                                  <EditableText 
                                    value={getContent("engineSortingBucket2Title", "The \"Priority\" Bucket (60% – 80%)")} 
                                    onSave={(v) => handleGeneralUpdate("engineSortingBucket2Title", v)}
                                  />
                               </div>
                               <div className="text-brand-muted text-xs leading-relaxed">
                                  <EditableText 
                                    multiline
                                    value={getContent("engineSortingBucket2Desc", "These are \"quick wins.\" Because the student already understands the bulk, targeted practice here boosts grades fastest.")} 
                                    onSave={(v) => handleGeneralUpdate("engineSortingBucket2Desc", v)}
                                  />
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
           </Reveal>
        </section>

        {/* METRICS FINAL */}
        <section className="py-20 border-y border-brand-border text-center relative overflow-hidden bg-white/[0.01]">
           <div className="absolute inset-0 bg-dots opacity-10" />
           <Reveal>
              <h2 className="font-display text-5xl md:text-8xl font-black mb-16 uppercase tracking-tighter">
                <EditableText 
                  value={getContent("validationTitle", "Impact & Validation")} 
                  onSave={(v) => handleGeneralUpdate("validationTitle", v)}
                  fontSize={getTypography("validationTitle", 72, 900).size}
                  fontWeight={getTypography("validationTitle", 72, 900).weight}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("validationTitle", s, w, lh, ls)}
                />
              </h2>
              <div 
                className="grid grid-cols-1 md:grid-cols-3" 
                style={{ gap: `${getSpacing("metrics-grid-gap", 48)}px` }}
              >
                 <div className="flex flex-col" style={{ gap: `${getSpacing("metric1-stack-gap", 16)}px` }}>
                    <div className="text-brand-accent text-7xl font-extrabold">
                      <EditableText 
                        value={getContent("metric1Val", "7.5X")} 
                        onSave={(v) => handleGeneralUpdate("metric1Val", v)}
                        fontSize={getTypography("metric1Val", 72, 800).size}
                        fontWeight={getTypography("metric1Val", 72, 800).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric1Val", s, w, lh, ls)}
                      />
                    </div>
                    <div className="flex flex-col" style={{ gap: `${getSpacing("metric1-label-gap", 8)}px` }}>
                       <div className="text-white font-bold uppercase tracking-[0.2em] text-xs">
                         <EditableText 
                           value={getContent("metric1Label", "Adoption Spike")} 
                           onSave={(v) => handleGeneralUpdate("metric1Label", v)}
                           fontSize={getTypography("metric1Label", 12, 700).size}
                           onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric1Label", s, w, lh, ls)}
                         />
                       </div>
                       <div className="text-brand-muted text-[10px] italic">
                         <EditableText 
                           value={getContent("metric1Sub", "Jumped from 4% to 30% via Coach")} 
                           onSave={(v) => handleGeneralUpdate("metric1Sub", v)}
                           fontSize={getTypography("metric1Sub", 10, 300).size}
                           onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric1Sub", s, w, lh, ls)}
                         />
                       </div>
                    </div>
                    <SpacingSlider 
                      value={getSpacing("metric1-stack-gap", 16)} 
                      onChange={(v) => handleSpacingUpdate("metric1-stack-gap", v)} 
                      label="Metric 1 Stack Gap" 
                    />
                 </div>
                 <div className="flex flex-col" style={{ gap: `${getSpacing("metric2-stack-gap", 16)}px` }}>
                    <div className="text-brand-accent text-7xl font-extrabold">
                      <EditableText 
                        value={getContent("metric2Val", "26%")} 
                        onSave={(v) => handleGeneralUpdate("metric2Val", v)}
                        fontSize={getTypography("metric2Val", 72, 800).size}
                        fontWeight={getTypography("metric2Val", 72, 800).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric2Val", s, w, lh, ls)}
                      />
                    </div>
                    <div className="flex flex-col" style={{ gap: `${getSpacing("metric2-label-gap", 8)}px` }}>
                       <div className="text-white font-bold uppercase tracking-[0.2em] text-xs">
                         <EditableText 
                           value={getContent("metric2Label", "User Retention")} 
                           onSave={(v) => handleGeneralUpdate("metric2Label", v)}
                           fontSize={getTypography("metric2Label", 12, 700).size}
                           onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric2Label", s, w, lh, ls)}
                         />
                       </div>
                       <div className="text-brand-muted text-[10px] italic">
                         <EditableText 
                           value={getContent("metric2Sub", "Returned to continue/update paths")} 
                           onSave={(v) => handleGeneralUpdate("metric2Sub", v)}
                           fontSize={getTypography("metric2Sub", 10, 300).size}
                           onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric2Sub", s, w, lh, ls)}
                         />
                       </div>
                    </div>
                    <SpacingSlider 
                      value={getSpacing("metric2-stack-gap", 16)} 
                      onChange={(v) => handleSpacingUpdate("metric2-stack-gap", v)} 
                      label="Metric 2 Stack Gap" 
                    />
                 </div>
                 <div className="flex flex-col" style={{ gap: `${getSpacing("metric3-stack-gap", 16)}px` }}>
                    <div className="text-brand-accent text-7xl font-extrabold">
                      <EditableText 
                        value={getContent("metric3Val", "13m")} 
                        onSave={(v) => handleGeneralUpdate("metric3Val", v)}
                        fontSize={getTypography("metric3Val", 72, 800).size}
                        fontWeight={getTypography("metric3Val", 72, 800).weight}
                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric3Val", s, w, lh, ls)}
                      />
                    </div>
                    <div className="flex flex-col" style={{ gap: `${getSpacing("metric3-label-gap", 8)}px` }}>
                       <div className="text-white font-bold uppercase tracking-[0.2em] text-xs">
                         <EditableText 
                           value={getContent("metric3Label", "Avg. Session")} 
                           onSave={(v) => handleGeneralUpdate("metric3Label", v)}
                           fontSize={getTypography("metric3Label", 12, 700).size}
                           onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric3Label", s, w, lh, ls)}
                         />
                       </div>
                       <div className="text-brand-muted text-[10px] italic">
                         <EditableText 
                           value={getContent("metric3Sub", "Genuine engagement, not a quick tap")} 
                           onSave={(v) => handleGeneralUpdate("metric3Sub", v)}
                           fontSize={getTypography("metric3Sub", 10, 300).size}
                           onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("metric3Sub", s, w, lh, ls)}
                         />
                       </div>
                    </div>
                    <SpacingSlider 
                      value={getSpacing("metric3-stack-gap", 16)} 
                      onChange={(v) => handleSpacingUpdate("metric3-stack-gap", v)} 
                      label="Metric 3 Stack Gap" 
                    />
                 </div>
              </div>
              <div className="mt-8 flex justify-center">
                 <HorizontalSpacingSlider 
                    value={getSpacing("metrics-grid-gap", 48)} 
                    onChange={(v) => handleSpacingUpdate("metrics-grid-gap", v)} 
                    label="Metrics Grid Gap" 
                 />
              </div>
           </Reveal>
        </section>
        <SectionDivider 
          id="metrics-divider" 
          spacingValue={getSpacing("metrics-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("metrics-divider", v)} 
          getSpacing={getSpacing}
          handleSpacingUpdate={handleSpacingUpdate}
          getContent={getContent}
          handleGeneralUpdate={handleGeneralUpdate}
          getTypography={getTypography}
          handleTypographyUpdate={handleTypographyUpdate}
        />

        {/* SCOPE OF IMPROVEMENT */}
        <section 
          className="max-w-4xl mx-auto"
          style={{ marginBottom: `${getSpacing("improvement", 32)}px` }}
        >
           <Reveal>
              <h2 className="font-display text-4xl font-bold uppercase tracking-tight mb-12 underline decoration-brand-accent decoration-4 underline-offset-8">
                <EditableText 
                  value={getContent("improvementTitle", "Scope of Improvement")} 
                  onSave={(v) => handleGeneralUpdate("improvementTitle", v)}
                  fontSize={getTypography("improvementTitle", 36, 700).size}
                  fontWeight={getTypography("improvementTitle", 36, 700).weight}
                  onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("improvementTitle", s, w, lh, ls)}
                />
              </h2>
              <div 
                className="grid grid-cols-1 md:grid-cols-2" 
                style={{ gap: `${getSpacing("improvement-grid-gap", 32)}px` }}
              >
                 <div className="p-8 bg-brand-surface border border-brand-border rounded-3xl hover:border-brand-accent/50 transition-colors flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="text-white font-bold text-lg">
                         <EditableText 
                          value={getContent("imp1Title", "Interactive notes with doubt solving")} 
                          onSave={(v) => handleGeneralUpdate("imp1Title", v)}
                          fontSize={getTypography("imp1Title", 18, 700).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp1Title", s, w, lh, ls)}
                        />
                      </h4>
                      <div className="text-brand-muted text-sm leading-relaxed">
                         <EditableText 
                          multiline
                          value={getContent("imp1Desc", "While reading notes, students can select any part and instantly ask questions or get explanations within the same screen.")} 
                          onSave={(v) => handleGeneralUpdate("imp1Desc", v)}
                          fontSize={getTypography("imp1Desc", 14, 300).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp1Desc", s, w, lh, ls)}
                        />
                      </div>
                    </div>
                 </div>
                 <div className="p-8 bg-brand-surface border border-brand-border rounded-3xl hover:border-brand-accent/50 transition-colors flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="text-white font-bold text-lg">
                         <EditableText 
                          value={getContent("imp2Title", "Syllabus-aware AI tutor")} 
                          onSave={(v) => handleGeneralUpdate("imp2Title", v)}
                          fontSize={getTypography("imp2Title", 18, 700).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp2Title", s, w, lh, ls)}
                        />
                      </h4>
                      <div className="text-brand-muted text-sm leading-relaxed">
                         <EditableText 
                          multiline
                          value={getContent("imp2Desc", "When a student selects a tutor, the system can share their specific syllabus. This ensures the tutor teaches exactly what the student is studying.")} 
                          onSave={(v) => handleGeneralUpdate("imp2Desc", v)}
                          fontSize={getTypography("imp2Desc", 14, 300).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp2Desc", s, w, lh, ls)}
                        />
                      </div>
                    </div>
                 </div>
                 <div className="p-8 bg-brand-surface border border-brand-border rounded-3xl hover:border-brand-accent/50 transition-colors flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="text-white font-bold text-lg">
                         <EditableText 
                          value={getContent("imp3Title", "Multi-tool AI actions on content")} 
                          onSave={(v) => handleGeneralUpdate("imp3Title", v)}
                          fontSize={getTypography("imp3Title", 18, 700).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp3Title", s, w, lh, ls)}
                        />
                      </h4>
                      <div className="text-brand-muted text-sm leading-relaxed">
                         <EditableText 
                          multiline
                          value={getContent("imp3Desc", "Users can select content and use different tools like generating quizzes, creating flashcards, or converting text into visuals for easier understanding.")} 
                          onSave={(v) => handleGeneralUpdate("imp3Desc", v)}
                          fontSize={getTypography("imp3Desc", 14, 300).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp3Desc", s, w, lh, ls)}
                        />
                      </div>
                    </div>
                 </div>
                 <div className="p-8 bg-brand-surface border border-brand-border rounded-3xl hover:border-brand-accent/50 transition-colors flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="text-white font-bold text-lg">
                         <EditableText 
                          value={getContent("imp4Title", "More learning tools")} 
                          onSave={(v) => handleGeneralUpdate("imp4Title", v)}
                          fontSize={getTypography("imp4Title", 18, 700).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp4Title", s, w, lh, ls)}
                        />
                      </h4>
                      <div className="text-brand-muted text-sm leading-relaxed">
                         <EditableText 
                          multiline
                          value={getContent("imp4Desc", "Features like flashcards and other practice tools can be added to support different revision styles beyond just quizzes.")} 
                          onSave={(v) => handleGeneralUpdate("imp4Desc", v)}
                          fontSize={getTypography("imp4Desc", 14, 300).size}
                          onTypographySave={(s, w, lh, ls) => handleTypographyUpdate("imp4Desc", s, w, lh, ls)}
                        />
                      </div>
                    </div>
                 </div>
              </div>
              <div className="mt-8 flex justify-center">
                 <HorizontalSpacingSlider 
                    value={getSpacing("improvement-grid-gap", 32)} 
                    onChange={(v) => handleSpacingUpdate("improvement-grid-gap", v)} 
                    label="Improvement Grid Gap" 
                 />
              </div>
           </Reveal>
        </section>
        <SectionDivider 
          id="improvement-divider" 
          spacingValue={getSpacing("improvement-divider", 32)} 
          onSpacingChange={(v) => handleSpacingUpdate("improvement-divider", v)} 
        />
      </div>
    </motion.div>
  );
}

function Metric({ label, value, brand }: any) {
  return (
    <div className="space-y-1">
      <p className="text-xs uppercase tracking-widest text-brand-muted font-bold">{label}</p>
      <p className={`text-xl font-display font-bold ${brand ? 'text-brand-accent' : 'text-white'}`}>{value}</p>
    </div>
  );
}

function InsightCard({ title, desc }: any) {
  return (
    <div className="p-8 bg-brand-surface border border-brand-border rounded-3xl h-full">
      <h3 className="text-white font-bold mb-4 font-display text-lg">{title}</h3>
      <p className="text-brand-muted leading-relaxed font-light">{desc}</p>
    </div>
  );
}

function Step({ num, title, desc }: any) {
  return (
    <div className="space-y-4">
       <div className="text-brand-accent font-display text-3xl font-extrabold opacity-40">{num}</div>
       <h4 className="text-white font-bold text-lg">{title}</h4>
       <p className="text-brand-muted leading-relaxed font-light text-sm">{desc}</p>
    </div>
  );
}

const ImageBlock = ({ src, caption }: { src: string; caption?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="space-y-4 my-8 group"
  >
    <div className="rounded-3xl md:rounded-[60px] overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl relative">
      <img
        src={src}
        alt={caption || "Case study visual"}
        className="w-full h-auto object-cover transition-all duration-700 group-hover:scale-[1.02]"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
    {caption && (
      <p className="text-center text-brand-muted text-[11px] uppercase tracking-[0.3em] font-bold opacity-30 group-hover:opacity-60 transition-opacity">
        {caption}
      </p>
    )}
  </motion.div>
);

const TwoImageGrid = ({ 
  src1, 
  caption1, 
  src2, 
  caption2 
}: { 
  src1: string; 
  caption1?: string; 
  src2: string; 
  caption2?: string 
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-16">
    <ImageBlock src={src1} caption={caption1} />
    <ImageBlock src={src2} caption={caption2} />
  </div>
);

const SectionDivider = ({ 
    id, 
    spacingValue = 32, 
    onSpacingChange,
    getSpacing,
    handleSpacingUpdate,
    getContent,
    handleGeneralUpdate,
    getTypography,
    handleTypographyUpdate
}: { 
    id: string; 
    spacingValue?: number;
    onSpacingChange?: (v: number) => void;
    getSpacing?: (k: string, d: number) => number;
    handleSpacingUpdate?: (k: string, v: number) => Promise<void>;
    getContent?: (k: string, d: string) => string;
    handleGeneralUpdate?: (k: string, v: string) => Promise<void>;
    getTypography?: (k: string, ds: number, dw: number) => { size: number; weight: number; lineHeight: number; letterSpacing: number };
    handleTypographyUpdate?: (k: string, s: number, w: number, lh: number, ls: number) => Promise<void>;
}) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [blocks, setBlocks] = React.useState<{type: 'single' | 'grid', id: number, src1?: string, src2?: string, caption1?: string, caption2?: string}[]>([]);
    const [isLoaded, setIsLoaded] = React.useState(false);

    React.useEffect(() => {
      const loadBlocks = async () => {
        try {
          const savedBlocks = await get(`divider-blocks-${id}`);
          if (savedBlocks) setBlocks(savedBlocks);
          setIsLoaded(true);
        } catch (error) {
          console.error(`Failed to load blocks for ${id}:`, error);
          setIsLoaded(true);
        }
      };
      loadBlocks();
    }, [id]);

    const handleAddBlock = async (type: 'single' | 'grid') => {
        const newBlock = {
            type,
            id: Date.now(),
            src1: '',
            src2: '',
            caption1: type === 'single' ? 'Case Study Visual' : 'Left Image',
            caption2: 'Right Image'
        };
        const newBlocks = [...blocks, newBlock];
        setBlocks(newBlocks);
        await set(`divider-blocks-${id}`, newBlocks);
        setIsOpen(false);
    };

    const updateBlockImage = async (blockId: number, side: 'src1' | 'src2', file: File) => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            const b64 = e.target?.result as string;
            const newBlocks = blocks.map(b => 
                b.id === blockId ? { ...b, [side]: b64 } : b
            );
            setBlocks(newBlocks);
            await set(`divider-blocks-${id}`, newBlocks);
        };
        reader.readAsDataURL(file);
    };

    const removeBlock = async (blockId: number) => {
        const newBlocks = blocks.filter(b => b.id !== blockId);
        setBlocks(newBlocks);
        await set(`divider-blocks-${id}`, newBlocks);
    };

    if (!isLoaded) return <div className="h-2 my-6" />;

    return (
        <div 
            className="relative group/divider" 
            style={{ marginBottom: `${spacingValue}px` }}
        >
            {onSpacingChange && (
                <SpacingSlider 
                    value={spacingValue} 
                    onChange={onSpacingChange} 
                    label="Gap below"
                />
            )}
            
            {/* Added Blocks Display */}
            <div className={blocks.length > 0 ? "mb-8" : ""}>
                <div className="space-y-8">
                    {blocks.map(block => (
                        <div key={block.id} className="relative group/block animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <button 
                                onClick={() => removeBlock(block.id)}
                                className="absolute -right-4 -top-4 w-10 h-10 bg-black/90 border border-white/20 rounded-full flex items-center justify-center opacity-0 group-hover/block:opacity-100 transition-opacity z-20 hover:bg-red-500 text-white shadow-2xl"
                            >
                                <X size={18} />
                            </button>

                            {block.type === 'single' ? (
                                block.src1 ? (
                                    <div className="relative group/img-container w-full h-auto bg-white/[0.03] border border-white/10 rounded-[40px] overflow-hidden">
                                        <img 
                                            src={block.src1} 
                                            className="w-full h-auto object-contain transition-all duration-700 group-hover/img-container:scale-[1.02]" 
                                            alt={block.caption1 || ""} 
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img-container:opacity-100 transition-opacity bg-black/40">
                                             <div className="relative pointer-events-auto">
                                                <input 
                                                    type="file" 
                                                    accept="image/*"
                                                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                                    onChange={(e) => e.target.files?.[0] && updateBlockImage(block.id, 'src1', e.target.files[0])}
                                                />
                                                <div className="px-6 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest pointer-events-none shadow-2xl rounded-full">
                                                    Replace Showcase Image
                                                </div>
                                             </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-full aspect-video bg-white/[0.03] border font-body border-dashed border-white/10 rounded-[40px] flex flex-col items-center justify-center group/upload hover:border-brand-accent/50 transition-all duration-500 py-20 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-dots opacity-[0.03]" />
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            className="absolute inset-0 opacity-0 cursor-pointer z-20"
                                            onChange={(e) => e.target.files?.[0] && updateBlockImage(block.id, 'src1', e.target.files[0])}
                                        />
                                        <div className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center mb-6 group-hover/upload:scale-110 group-hover:bg-brand-accent/20 transition-all duration-500">
                                            <ImageIcon size={32} className="text-brand-accent" />
                                        </div>
                                        <p className="text-brand-muted uppercase tracking-[0.3em] text-[10px] font-black">Drop or Click to Upload Showcase Image</p>
                                        <p className="text-brand-muted/30 text-[9px] uppercase tracking-widest mt-2 font-medium">Recommended: 21:9 or 16:9 Aspect Ratio</p>
                                    </div>
                                )
                            ) : (
                                <div 
                                    className="grid grid-cols-1 md:grid-cols-2 items-start h-auto"
                                    style={{ gap: `${getSpacing(`block-grid-gap-${block.id}`, 48)}px` }}
                                >
                                    {[1, 2].map(num => {
                                        const side = num === 1 ? 'src1' : 'src2';
                                        const src = block[side];
                                        return (
                                            <div key={num} className="flex flex-col" style={{ gap: `${getSpacing(`block-caption-gap-${block.id}-${num}`, 16)}px` }}>
                                                <div className="relative bg-white/[0.02] border border-dashed border-white/10 rounded-[32px] md:rounded-[40px] overflow-hidden group/sub-upload transition-all duration-500 hover:border-brand-accent/40">
                                                    {src ? (
                                                        <div className="w-full h-auto relative group/img cursor-pointer">
                                                            <img src={src} className="w-full h-auto object-contain" alt="" />
                                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
                                                                <input 
                                                                    type="file" 
                                                                    accept="image/*"
                                                                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                                                    onChange={(e) => e.target.files?.[0] && updateBlockImage(block.id, side, e.target.files[0])}
                                                                />
                                                                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                                                                    <ImageIcon size={24} className="text-white" />
                                                                </div>
                                                                <p className="text-white text-[10px] font-black uppercase tracking-[0.2em]">Replace {num === 1 ? 'Left' : 'Right'} View</p>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 text-center transition-all bg-white/[0.01] hover:bg-white/[0.03] relative min-h-[400px]">
                                                            <div className="absolute inset-0 bg-dots opacity-[0.03]" />
                                                            <input 
                                                                type="file" 
                                                                accept="image/*"
                                                                className="absolute inset-0 opacity-0 cursor-pointer z-20"
                                                                onChange={(e) => e.target.files?.[0] && updateBlockImage(block.id, side, e.target.files[0])}
                                                            />
                                                            <div className="w-20 h-20 bg-white/[0.05] rounded-full flex items-center justify-center mb-8 group-hover/sub-upload:bg-brand-accent/20 transition-all duration-500">
                                                                <Plus size={40} className="text-brand-accent group-hover/sub-upload:rotate-90 transition-transform" />
                                                            </div>
                                                            <p className="text-brand-muted uppercase tracking-[0.25em] text-[10px] font-black mb-2">{num === 1 ? 'I. Left Side' : 'II. Right Side'}</p>
                                                            <p className="text-brand-muted/40 text-[9px] uppercase tracking-widest">Select screen comparison</p>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="px-4 text-brand-muted text-xs italic opacity-60">
                                                    <EditableText 
                                                        value={getContent(`blockCaption-${block.id}-${num}`, num === 1 ? block.caption1 : block.caption2)} 
                                                        onSave={(v) => handleGeneralUpdate(`blockCaption-${block.id}-${num}`, v)}
                                                        fontSize={getTypography(`blockCaption-${block.id}-${num}`, 12, 400).size}
                                                        onTypographySave={(s, w, lh, ls) => handleTypographyUpdate(`blockCaption-${block.id}-${num}`, s, w, lh, ls)}
                                                    />
                                                </div>
                                                <SpacingSlider 
                                                    value={getSpacing(`block-caption-gap-${block.id}-${num}`, 16)} 
                                                    onChange={(v) => handleSpacingUpdate(`block-caption-gap-${block.id}-${num}`, v)} 
                                                    label="Image-Caption Gap" 
                                                />
                                            </div>
                                        );
                                    })}
                                    <div className="col-span-1 md:col-span-2">
                                        <HorizontalSpacingSlider 
                                            value={getSpacing(`block-grid-gap-${block.id}`, 48)} 
                                            onChange={(v) => handleSpacingUpdate(`block-grid-gap-${block.id}`, v)} 
                                            label="Horizontal Grid Gap" 
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Notion-style Insertion Gap */}
            <div className={`relative h-2 flex items-center transition-all ${isOpen ? 'z-50' : 'z-10'}`}>
                <div className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-brand-accent/30 via-white/10 to-transparent opacity-0 group-hover/divider:opacity-100 transition-opacity pointer-events-none top-1/2 -translate-y-1/2" />

                <div className="absolute -left-12 md:-left-24 flex items-center h-full">
                    {!isOpen ? (
                        <button 
                            onClick={() => setIsOpen(true)}
                            className="flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/20 bg-white/10 text-white hover:text-brand-accent hover:border-brand-accent/50 hover:bg-brand-accent/20 transition-all shadow-2xl group/plus ring-4 ring-black/50 opacity-0 group-hover/divider:opacity-100"
                        >
                            <Plus size={18} className="text-brand-accent group-hover/plus:rotate-90 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap">Insert Visual</span>
                        </button>
                    ) : (
                        <div className="flex items-center gap-2 p-2 bg-brand-bg border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-left-4 fade-in duration-300 z-50">
                            <button 
                                onClick={() => handleAddBlock('single')}
                                className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/10 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest text-brand-muted hover:text-white whitespace-nowrap group/btn"
                            >
                                <ImageIcon size={16} className="text-brand-accent group-hover/btn:scale-110 transition-transform" />
                                Single View
                            </button>
                            <div className="w-px h-6 bg-white/10 mx-1" />
                            <button 
                                onClick={() => handleAddBlock('grid')}
                                className="flex items-center gap-3 px-5 py-2.5 hover:bg-white/10 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest text-brand-muted hover:text-white whitespace-nowrap group/btn"
                            >
                                <LayoutGrid size={16} className="text-brand-accent group-hover/btn:scale-110 transition-transform" />
                                Comparison Grid
                            </button>
                            <button 
                                onClick={() => setIsOpen(false)} 
                                className="w-10 h-10 flex items-center justify-center hover:text-white text-brand-muted transition-colors hover:bg-white/5 rounded-full"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

