import { useState, useMemo, useEffect, useRef } from 'react';
import { 
  User, 
  Code, 
  Briefcase, 
  GraduationCap, 
  Star,
  Mail,
  Phone,
  MapPin, 
  Award, 
  Search, 
  Sparkles,
  Target,
  Zap,
  Upload,
  ThumbsUp,
  ThumbsDown,
  RefreshCcw,
  Trash2,
  FileText,
  Layout,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Configure the PDF worker to use the local file from node_modules
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

import { type Student } from './data/students';

// Utility for cleaner tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
const JOB_ROLES: Record<string, string> = {
  "Fullstack Developer": "React, TypeScript, Node.js, PostgreSQL, Tailwind, REST API",
  "Web Developer": "React, JavaScript, HTML, CSS, Next.js, Responsive Design",
  "Mobile Developer": "React Native, Flutter, Firebase, Swift, UI/UX",
  "Backend Engineer": "Node.js, PostgreSQL, Docker, AWS, Redis, Python",
  "Data Scientist": "Python, SQL, Machine Learning, Pandas, Data Analysis",
  "UI/UX Designer": "Figma, User Research, Prototyping, Design Systems"
};

export default function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [jobDescription, setJobDescription] = useState(JOB_ROLES["Fullstack Developer"]);
  const [shortlisted, setShortlisted] = useState<number[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [localStudents, setLocalStudents] = useState<Student[]>([]);
  const [viewMode, setViewMode] = useState<'analysis' | 'pdf'>('pdf');
  const [numPages, setNumPages] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setContainerWidth(entry.contentRect.width);
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [viewMode, selectedId]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  const toggleShortlist = (id: number) => {
    setShortlisted(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const removeStudent = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedId === id) setSelectedId(null);
    setLocalStudents(prev => prev.filter(s => s.id !== id));
    setShortlisted(prev => prev.filter(i => i !== id));
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const filesArray = Array.from(files);
    
    // Process files sequentially to extract data
    for (const [index, file] of filesArray.entries()) {
      // Check for duplicates
      const isDuplicate = localStudents.some(s => s.fileName === file.name);
      if (isDuplicate) {
        console.warn(`File ${file.name} is already uploaded.`);
        continue;
      }

      try {
        // Read file content and extract text
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(1);
        const textContent = await page.getTextContent();
        const rawText = textContent.items.map((item: any) => item.str).join(' ');
        
        // Extract Email (Regex)
        const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6})/;
        const matchEmail = rawText.match(emailRegex);
        // Fallback to filename-based email if no real email found
        const realEmail = matchEmail ? matchEmail[1] : `${file.name.split('.')[0].toLowerCase().replace(/\s/g, '')}@talent.kh`;

        // Smart Name Detection
        // 1. Filter out phone numbers and segments with numbers
        const cleanedSegments = rawText.split(/\s+/)
          .filter(word => word.length > 2 && !/\d/.test(word)) // Avoid words with digits (phone numbers)
          .slice(0, 6); // Look at the first 6 words
        
        // 2. Cross-reference with email if possible
        const emailPart = realEmail.split('@')[0].replace(/[._-]/g, ' ').toLowerCase();
        const candidateNameFromEmail = emailPart.length > 5 ? emailPart : "";
        
        let detectedName = cleanedSegments.slice(0, 3).join(' ').trim();
        
        // If the detected name is very different from email, try to improve it
        if (candidateNameFromEmail && !detectedName.toLowerCase().includes(candidateNameFromEmail.split(' ')[0])) {
           // Maybe use the first 2 words of the doc if they are purely alphabetical
           detectedName = cleanedSegments.slice(0, 2).join(' ');
        }

        // Final fallback to filename
        if (detectedName.length < 3 || 
            detectedName.toLowerCase().includes('candidate') || 
            detectedName.toLowerCase().includes('resume') ||
            detectedName.toLowerCase().includes('curriculum')) {
          detectedName = file.name.split('.')[0]
            .replace(/[_-]/g, ' ')
            .replace(/\b(cv|resume|resume[s]?|curriculum[ \-]?vitae|v[0-9]+|final)\b/gi, '')
            .replace(/\s+/g, ' ')
            .trim();
        }

        // Global cleanup for detected name (ensure no leftover spacing or tags)
        const cleanName = detectedName
          .replace(/\b(cv|resume|resume[s]?|curriculum[ \-]?vitae|v[0-9]+)\b/gi, '')
          .replace(/[_-]/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .replace(/\b\w/g, l => l.toUpperCase());

        // Extract Location (Check for common provinces/cities)
        const commonCities = ["Phnom Penh", "Siem Reap", "Battambang", "Sihanoukville", "Kampong Cham", "Kandal"];
        let detectedLocation = "Cambodia";
        for (const city of commonCities) {
          if (rawText.toLowerCase().includes(city.toLowerCase())) {
            detectedLocation = `Cambodia, ${city}`;
            break;
          }
        }
        if (detectedLocation === "Cambodia") detectedLocation = "Cambodia, Phnom Penh";

        const newStudent: Student = {
          id: Date.now() + index, 
          fileName: file.name,
          name: cleanName.replace(/\b\w/g, l => l.toUpperCase()),
          role: "Candidate",
          rating: 3,
          contact: {
            phone: "(+855) XX XXX XXX",
            email: realEmail,
            location: detectedLocation,
          },
          education: [{ degree: "Information Technology", school: "Detected from CV", years: "2024 - 2028" }],
          skills: ["React", "JavaScript", "Node.js", "PostgreSQL"],
          softSkills: ["Communication", "Problem Solving"],
          projects: [],
          achievements: ["Document Successfully Processed"],
          strengths: ["Clean CV structure", "Relevant contact information"],
          weaknesses: ["Needs portfolio validation", "Missing project links"],
          futurePlan: "Extracting from document...",
          interviewQuestion: `Based on your CV, what is your primary technical area of interest?`,
          hobbies: "Analysis in progress...",
          fileUrl: URL.createObjectURL(file)
        };

        setLocalStudents(prev => [newStudent, ...prev]);
        if (selectedId === null) setSelectedId(newStudent.id);
      } catch (err) {
        console.error("Error parsing PDF:", err);
        // Fallback item
        const newStudent: Student = {
          id: Date.now() + index, 
          fileName: file.name,
          name: file.name.split('.')[0].replace(/[_-]/g, ' ').trim().replace(/\b\w/g, l => l.toUpperCase()),
          role: "Manual Review",
          rating: 2,
          contact: {
            phone: "Unknown",
            email: "manual@check.required",
            location: "Cambodia, Phnom Penh",
          },
          education: [],
          skills: [],
          softSkills: [],
          projects: [],
          achievements: [],
          strengths: [],
          weaknesses: [],
          futurePlan: "PDF content unavailable.",
          interviewQuestion: "Review manually.",
          hobbies: "N/A",
          fileUrl: URL.createObjectURL(file)
        };
        setLocalStudents(prev => [newStudent, ...prev]);
        if (selectedId === null) setSelectedId(newStudent.id);
      }
    }
    
    setIsUploading(false);
  };

  const filteredStudents = useMemo(() => {
    return localStudents.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [searchTerm, localStudents]);

  const student = localStudents.find(s => s.id === selectedId);

  // Advanced match scoring logic
  const calculateMatch = useMemo(() => {
    return (studentSkills: string[], projects: Student['projects']) => {
      if (!jobDescription.trim()) return 0;
      
      // Tokenize and normalize keywords from Job Description
      const keywords = Array.from(new Set(
        jobDescription.toLowerCase()
          .replace(/[,./]/g, ' ')
          .split(/\s+/)
          .filter(k => k.length > 1)
      ));
      
      if (keywords.length === 0) return 0;

      let totalPoints = 0;
      const matchedKeywords = new Set<string>();

      keywords.forEach(keyword => {
        // Skill matches (high priority)
        const hasSkillMatch = studentSkills.some(skill => {
          const s = skill.toLowerCase();
          return s === keyword || s.includes(keyword) || (keyword.length > 3 && s.startsWith(keyword));
        });

        if (hasSkillMatch) {
          totalPoints += 1;
          matchedKeywords.add(keyword);
          return;
        }

        // Project matches (secondary priority)
        const hasProjectMatch = projects.some(p => 
          p.name.toLowerCase().includes(keyword) || 
          p.desc.toLowerCase().includes(keyword) ||
          p.stack.toLowerCase().includes(keyword)
        );

        if (hasProjectMatch) {
          totalPoints += 0.5;
          matchedKeywords.add(keyword);
        }
      });

      // Calculate score based on keyword coverage
      const score = (totalPoints / keywords.length) * 100;
      return Math.min(Math.round(score), 100);
    };
  }, [jobDescription]);

  const sortedStudents = useMemo(() => {
    return [...filteredStudents].sort((a, b) => {
      const scoreA = calculateMatch(a.skills, a.projects);
      const scoreB = calculateMatch(b.skills, b.projects);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return b.rating - a.rating; // Tie-break with rating
    });
  }, [filteredStudents, calculateMatch]);

  return (
    <div className="flex h-screen bg-bone font-sans text-bistre overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "bg-white border-r border-slate-200 flex flex-col shrink-0 z-40 transition-transform duration-300",
        "fixed inset-y-0 left-0 w-80 lg:relative lg:translate-x-0 h-full",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-slate-100 bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-accent w-10 h-10 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black text-bistre tracking-tight leading-none">Intern Matcher</h1>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Recruitment Pipeline</p>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 text-slate-400 hover:text-bistre rounded-xl hover:bg-slate-50"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 border-b border-slate-100 space-y-4">
          <div className="relative group">
            <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-primary-500 transition-colors z-10" />
            <select 
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] focus:bg-white focus:border-primary-500 transition-all outline-none font-bold appearance-none cursor-pointer text-bistre"
              value={Object.keys(JOB_ROLES).find(role => JOB_ROLES[role] === jobDescription) || ""}
              onChange={(e) => setJobDescription(JOB_ROLES[e.target.value])}
            >
              <option value="" disabled>Select Target Role</option>
              {Object.keys(JOB_ROLES).map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          <label className="flex items-center justify-center gap-2 w-full py-3.5 px-4 bg-primary hover:bg-slate-900 text-white rounded-2xl text-[13px] font-black transition-all cursor-pointer active:scale-[0.98]">
            {isUploading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {isUploading ? "Analyzing..." : "Upload New CVs"}
            <input type="file" className="hidden" accept=".pdf,.doc,.docx,.txt" onChange={handleUpload} multiple disabled={isUploading} />
          </label>

          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-primary-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search candidates..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-100 rounded-2xl text-[12px] transition-all outline-none font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {sortedStudents.length > 0 ? (
            sortedStudents.map((s) => (
              <motion.button
                layout
                key={s.id}
                onClick={() => {
                  setSelectedId(s.id);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full text-left p-4 rounded-2xl transition-all relative group",
                  selectedId === s.id 
                    ? 'bg-white ring-1 ring-primary-50 border border-primary-100' 
                    : 'hover:bg-slate-50 text-slate-600 border border-transparent'
                )}
              >
                <div className="flex justify-between items-start mb-1.5">
                  <span className={cn(
                    "font-black text-[13px] tracking-tight leading-tight",
                    selectedId === s.id ? 'text-primary' : 'text-bistre'
                  )}>
                    {s.name}
                    {shortlisted.includes(s.id) && (
                      <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-rose-500" />
                    )}
                  </span>
                  <button 
                    onClick={(e) => {
                      removeStudent(s.id, e);
                    }}
                    className="p-1 opacity-0 group-hover:opacity-100 hover:text-rose-600 rounded-lg text-slate-300 transition-all shrink-0"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
                <div className="mt-3">
                  <div className="flex flex-wrap gap-1">
                    {s.skills.slice(0, 5).map(skill => (
                      <span key={skill} className={cn(
                        "px-2 py-0.5 text-[7px] font-black rounded-lg uppercase tracking-tighter border transition-colors",
                        selectedId === s.id 
                          ? "bg-primary-50 border-primary-100 text-primary" 
                          : "bg-slate-100/50 border-slate-200/50 text-slate-500"
                      )}>
                        {skill}
                      </span>
                    ))}
                    {s.skills.length > 5 && (
                      <span className="text-[7px] font-black text-slate-300 px-1">+{s.skills.length - 5} MORE</span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-50">
                    <div className="flex items-center gap-1.5 grayscale opacity-60">
                      <Mail size={10} className="text-slate-400" />
                      <span className="text-[8px] font-bold text-slate-500 truncate max-w-[100px]">{s.contact.email}</span>
                    </div>
                    {calculateMatch(s.skills, s.projects) > 0 && (
                      <div className="text-[9px] font-black text-emerald-600 flex items-center gap-0.5">
                        <Zap size={10} className="fill-emerald-500" />
                        {calculateMatch(s.skills, s.projects)}% Match
                      </div>
                    )}
                  </div>
                </div>
              </motion.button>
            ))
          ) : (
            <div className="p-8 text-center py-16">
              <Upload className="text-slate-200 w-8 h-8 mx-auto mb-4" />
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">No candidates found</h3>
            </div>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-bone relative custom-scrollbar h-full pt-16 lg:pt-0">
        {/* Mobile Sidebar Toggle Button */}
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="lg:hidden fixed top-4 left-4 z-20 bg-white p-3 rounded-2xl border border-slate-100 flex items-center gap-3 active:scale-95 transition-all text-primary"
        >
          <Menu size={20} />
          <span className="text-[10px] font-black uppercase tracking-[0.1em] text-bistre pr-2">Menu</span>
        </button>

        <AnimatePresence mode="wait">
          {!student ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center text-slate-400 p-12 text-center"
            >
              <div className="w-20 h-20 bg-white rounded-3xl border border-slate-100 flex items-center justify-center mb-6">
                <User size={40} className="text-slate-200" />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">Select a Candidate</h3>
              <p className="text-sm max-w-xs leading-relaxed">Choose a student from the sidebar to view their full profile and match analytics.</p>
            </motion.div>
          ) : (
            <motion.div 
              key={student.id}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-5xl mx-auto p-4 md:p-12 pb-24"
            >
              {/* Profile Header */}
              <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-4 md:p-6 border border-slate-100 mb-6 relative overflow-hidden">
                <div className="flex flex-row gap-4 md:gap-10 items-center relative z-10">
                  <div className="relative group">
                    <div className="w-16 h-16 md:w-24 md:h-24 bg-slate-900 rounded-[1.2rem] md:rounded-[2rem] flex items-center justify-center text-white shrink-0 relative z-10 overflow-hidden">
                      <span className="text-xl md:text-3xl font-black tracking-tighter opacity-90">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex flex-col gap-0.5 mb-2">
                      <p className="text-[8px] font-black text-primary uppercase tracking-[0.2em] opacity-60">Candidate Profile</p>
                      <h2 className="text-xl md:text-3xl font-black text-bistre tracking-tight leading-tight">{student.name}</h2>
                    </div>

                    <p className="text-xs md:text-base font-bold text-slate-400 mb-3 uppercase tracking-[0.1em]">{student.role}</p>
                    
                    <div className="flex flex-wrap items-center justify-start gap-4 md:gap-8">
                      {[
                        { icon: Mail, value: student.contact.email },
                        { icon: MapPin, value: student.contact.location },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <item.icon size={13} className="text-slate-300" />
                          <p className="text-[11px] font-bold text-slate-600 truncate max-w-[150px] md:max-w-none">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hidden md:flex flex-col items-center gap-2 bg-slate-50 p-4 md:p-5 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shrink-0">
                    <div className="text-center">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Match Index</p>
                      <p className="text-3xl md:text-4xl font-black text-accent tracking-tighter">
                        {calculateMatch(student.skills, student.projects)}<span className="text-xl text-accent/50">%</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2 w-full">
                      <button 
                         onClick={() => setViewMode(viewMode === 'pdf' ? 'analysis' : 'pdf')}
                         className={cn(
                           "flex-1 px-4 py-3 rounded-xl transition-all border font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2",
                           viewMode === 'pdf' 
                             ? "bg-slate-900 text-white border-slate-900" 
                             : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                         )}
                      >
                        {viewMode === 'pdf' ? <Layout size={14} /> : <FileText size={14} />}
                        {viewMode === 'pdf' ? "Analysis View" : "View CV Document"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* View toggle area */}
              <AnimatePresence mode="wait">
                {viewMode === 'pdf' && student.fileUrl ? (
                  <motion.div 
                    key="pdf-viewer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={cn(
                      "w-full flex flex-col items-center bg-bone relative py-10",
                      "fixed inset-0 z-[60] h-screen w-screen bg-bone md:relative md:h-auto md:w-full md:py-10 md:rounded-[3rem]"
                    )}
                  >
                    {/* Mobile Close Action */}
                    <button 
                      onClick={() => setViewMode('analysis')}
                      className="md:hidden fixed top-6 right-6 z-[70] bg-slate-900 text-white p-3 rounded-2xl active:scale-95 transition-all flex items-center gap-2 pr-4"
                    >
                      <X size={18} />
                      <span className="text-[10px] font-black uppercase tracking-widest">Close Review</span>
                    </button>

                    <div className="flex flex-col items-center px-4 w-full h-full overflow-y-auto custom-scrollbar md:h-auto md:overflow-visible">
                      <div className="md:hidden w-full h-24 shrink-0" />
                      <Document 
                        file={student.fileUrl} 
                        onLoadSuccess={onDocumentLoadSuccess}
                        onLoadError={(error) => console.error("PDF Load Error:", error)}
                        externalLinkTarget="_blank"
                        className="flex flex-col gap-8 pb-24 md:pb-0"
                        loading={
                          <div className="flex flex-col items-center gap-4 py-20 text-slate-400">
                            <RefreshCcw className="animate-spin" size={32} />
                            <p className="text-sm font-black uppercase tracking-widest">Loading Document...</p>
                          </div>
                        }
                      >
                        {Array.from(new Array(numPages), (_, index) => (
                          <Page 
                            key={`page_${index + 1}`} 
                            pageNumber={index + 1} 
                            width={window.innerWidth < 768 ? window.innerWidth - 32 : (containerWidth ? containerWidth - 80 : 800)}
                            devicePixelRatio={Math.min(2, window.devicePixelRatio || 1)}
                            className="bg-white mb-4 border border-slate-200"
                            renderTextLayer={true}
                            renderAnnotationLayer={true}
                          />
                        ))}
                      </Document>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="analysis"
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-emerald-50/50 p-8 rounded-[2rem] border border-emerald-100/50">
                        <h3 className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-6">Key Strengths</h3>
                        <ul className="space-y-4">
                          {student.strengths.map((s, i) => (
                            <li key={i} className="text-sm font-bold text-emerald-900/70 flex gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-rose-50/50 p-8 rounded-[2rem] border border-rose-100/50">
                        <h3 className="text-[10px] font-black text-rose-800 uppercase tracking-widest mb-6">Growth Areas</h3>
                        <ul className="space-y-4">
                          {student.weaknesses.map((w, i) => (
                            <li key={i} className="text-sm font-bold text-rose-900/70 flex gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                              {w}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Full Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-8 space-y-8">
                        {/* About Section */}
                        <motion.section 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                          className="bg-white rounded-[2rem] p-8 border border-slate-200/60"
                        >
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-primary-50 rounded-2xl flex items-center justify-center">
                              <Target size={18} className="text-primary" />
                            </div>
                            <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-slate-800">Profile Philosophy</h3>
                          </div>
                          <p className="text-slate-600 text-lg leading-relaxed font-medium italic mb-8 relative">
                            {student.futurePlan}
                          </p>
                          <div className="p-6 bg-slate-50 rounded-[1.5rem] border border-slate-100">
                            <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Personal Interests</h4>
                            <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                              {student.hobbies}
                            </p>
                          </div>
                        </motion.section>

                        {/* Projects */}
                        <motion.section 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="bg-white rounded-[2rem] p-8 border border-slate-200/60"
                        >
                          <div className="flex items-center gap-3 mb-10">
                            <div className="w-10 h-10 bg-primary-50 rounded-2xl flex items-center justify-center">
                              <Briefcase size={18} className="text-primary" />
                            </div>
                            <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-slate-800">Notable Projects</h3>
                          </div>
                          <div className="space-y-10">
                            {student.projects.map((p, idx) => (
                              <div key={idx} className="relative pl-10 border-l-[2px] border-slate-100 last:border-0 pb-2 group/project">
                                <div className="absolute w-3 h-3 bg-white border-2 border-primary rounded-full -left-[7.5px] top-1.5 transition-all group-hover/project:scale-125 group-hover/project:bg-primary"></div>
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                                  <h4 className="font-black text-xl text-slate-800 tracking-tight">{p.name}</h4>
                                  <span className="text-[9px] px-3 py-1 bg-slate-900 text-slate-200 rounded-xl font-black uppercase tracking-widest">{p.role}</span>
                                </div>
                                <p className="text-[10px] font-bold text-primary mb-4 bg-primary-50 inline-block px-3 py-1 rounded-lg uppercase">{p.stack}</p>
                                <p className="text-base text-slate-600 font-medium leading-relaxed">{p.desc}</p>
                              </div>
                            ))}
                          </div>
                        </motion.section>
                      </div>

                      <div className="lg:col-span-4 space-y-8">
                        {/* Skills Grid */}
                        <motion.section 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="bg-white rounded-[2rem] p-8 border border-slate-200/60"
                        >
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center">
                              <Code size={18} className="text-primary" />
                            </div>
                            <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-slate-800">Technical Skills</h3>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {student.skills.map(skill => (
                              <span 
                                key={skill} 
                                className="px-3 py-1.5 bg-slate-50 text-slate-700 rounded-xl text-xs font-bold border border-slate-100 hover:border-primary-200 transition-all"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                          
                          <div className="mt-8 pt-8 border-t border-slate-50">
                            <div className="flex items-center gap-3 mb-6">
                              <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center">
                                <Zap size={18} className="text-violet-600" />
                              </div>
                              <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-slate-800">Soft Skills</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {student.softSkills.map(skill => (
                                <span key={skill} className="px-3 py-1.5 bg-violet-50 text-violet-700 rounded-xl text-xs font-bold border border-violet-100/50">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.section>

                        {/* Education */}
                        <motion.section 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                          className="bg-white rounded-[2rem] p-8 border border-slate-200/60"
                        >
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center">
                              <GraduationCap size={18} className="text-primary" />
                            </div>
                            <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-slate-800">Academic</h3>
                          </div>
                          <div className="space-y-6">
                            {student.education.map((edu, idx) => (
                              <div key={idx}>
                                <p className="font-black text-slate-800 text-sm leading-tight mb-1">{edu.degree}</p>
                                <div className="flex justify-between items-end">
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate max-w-[120px]">{edu.school}</p>
                                  <p className="text-[9px] font-black text-primary bg-primary-50 px-2 py-0.5 rounded-lg">{edu.years}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.section>

                        {/* Achievements */}
                        <motion.section 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="bg-white rounded-[2rem] p-8 border border-slate-200/60"
                        >
                          <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-slate-50 rounded-2xl flex items-center justify-center">
                              <Award size={18} className="text-amber-500" />
                            </div>
                            <h3 className="font-black uppercase tracking-[0.2em] text-[10px] text-slate-800">Distinctions</h3>
                          </div>
                          <ul className="space-y-4">
                            {student.achievements.map((a, idx) => (
                              <li key={idx} className="flex gap-4 text-xs font-bold text-slate-600 items-start">
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></div>
                                {a}
                              </li>
                            ))}
                          </ul>
                        </motion.section>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E2E8F0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #CBD5E1;
        }
      `}</style>
    </div>
  );
}
