import { useState } from "react";
import {
  Github, Linkedin, Mail, Phone, MapPin, Download, Send, ExternalLink,
  GraduationCap, Briefcase, Award, Code, Database, Brain, Wrench, Users,
  Globe, Server, Cpu, Layers, Sparkles, CheckCircle2, Calendar, Star, FileText, Eye,
} from "lucide-react";
import { Toaster, toast } from "sonner";
import { Navbar } from "./components/portfolio/Navbar";
import { Typewriter, ScrollTop, Lightbox } from "./components/portfolio/utils";

import profilePic from "./assets/rishika-sitting.png";
import aboutPic from "./assets/rishika-standing.png";
import projExpense from "./assets/projects/expense-tracking.jpg";
import projFinance from "./assets/projects/finance-tracking.jpg";
import projAI from "./assets/projects/ai-answer-eval.jpg";
import projStudent from "./assets/projects/student-performance.jpg";
import projSorting from "./assets/projects/smart-sorting.jpg";
import projHouseHunt from "./assets/projects/househunt.jpg";

const ROLES = [
  "IT Undergraduate",
  "Full Stack Developer",
  "AI/ML Enthusiast",
  "ServiceNow Learner",
  "Problem Solver",
];

const STATS = [
  { label: "Projects", value: "6+" },
  { label: "Internships", value: "3" },
  { label: "Certifications", value: "8+" },
  { label: "CGPA", value: "8.6" },
];

const EDUCATION = [
  {
    degree: "B.Tech in Information Technology",
    school: "Vignan's Lara Institute of Technology and Sciences",
    year: "2022 – 2026",
    score: "CGPA: 8.6 / 10",
  },
  {
    degree: "Intermediate (MPC)",
    school: "Sri Chaitanya Junior College",
    year: "2020 – 2022",
    score: "Score: 916 / 1000",
  },
  {
    degree: "SSC / 10th Standard",
    school: "S.T. Laurels English Medium School",
    year: "2020",
    score: "Score: 597 / 600",
  },
];

type Experience = {
  role: string;
  company: string;
  period: string;
  type: string;
  project?: string;
  description: string;
  concept: string;
  responsibilities: string[];
  stack: string[];
  certificate?: string;
};

const EXPERIENCE: Experience[] = [
  {
    role: "AI & ML Intern",
    company: "SmartBridge (APSCHE & Google for Developers India)",
    period: "Oct 2025 – Mar 2026",
    type: "Internship",
    project: "Smart Irrigation System",
    description: "AI and Machine Learning-based smart irrigation solution for optimizing agricultural water usage.",
    concept: "Implemented prediction models, intelligent irrigation logic, and machine learning workflows using environmental and soil-related data to improve irrigation efficiency.",
    responsibilities: [
      "Built machine learning models for prediction and analysis",
      "Performed preprocessing, feature engineering, tuning, and evaluation",
      "Worked across the complete ML pipeline",
      "Generated analytical insights and reports",
    ],
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning", "Data Analysis", "Jupyter Notebook"],
    certificate: "/certs/smartbridge-aiml.png",
  },
  {
    role: "AI & Data Analytics Intern",
    company: "Edunet Foundation | AICTE | Shell India",
    period: "Jul 2025 – Aug 2025",
    type: "Internship",
    description: "Completed a 4-week virtual internship focused on Artificial Intelligence, Data Analytics, and Green Skills development.",
    concept: "Worked on AI and data analytics concepts including data preprocessing, analytical workflows, visualization techniques, and AI-driven problem-solving approaches related to sustainability and green technology initiatives.",
    responsibilities: [
      "Explored Artificial Intelligence and Data Analytics fundamentals",
      "Worked on data analysis and visualization concepts",
      "Learned industry-oriented AI workflows and analytical methodologies",
      "Participated in hands-on learning activities and project-based tasks",
      "Gained exposure to Green Skills and sustainability-focused technology solutions",
    ],
    stack: ["Python", "Data Analytics", "AI Fundamentals", "Visualization Techniques", "Jupyter Notebook"],
    certificate: "/certs/edunet-internship.png",
  },
  {
    role: "Full Stack Development Intern",
    company: "SmartBridge Educational Services",
    period: "Apr 2024 – Jul 2024",
    type: "Internship",
    project: "HouseHunt App",
    description: "Modern MERN stack-based property listing and house rental platform.",
    concept: "Developed a responsive full-stack web application enabling users to browse, search, filter, and manage property listings through dynamic frontend and backend integration.",
    responsibilities: [
      "Built responsive frontend interfaces using React.js",
      "Developed backend APIs using Node.js and Express.js",
      "Designed MongoDB schemas",
      "Implemented search filters and dynamic rendering",
      "Participated in debugging, testing, optimization, and deployment",
    ],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript", "REST APIs", "HTML5", "CSS3"],
    certificate: "/certs/smartbridge-mern.png",
  },
];

const SKILLS = [
  { icon: Code, title: "Programming", items: ["Python", "Java", "C"] },
  { icon: Globe, title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  { icon: Server, title: "Backend & Databases", items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "SQL"] },
  { icon: Brain, title: "Machine Learning", items: ["Pandas", "NumPy", "Scikit-learn", "Classification", "Regression", "Clustering"] },
  { icon: Cpu, title: "Core Subjects", items: ["Data Structures", "DBMS", "Operating Systems", "Computer Networks"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "ServiceNow"] },
  { icon: Users, title: "Soft Skills", items: ["Communication", "Teamwork", "Problem Solving", "Time Management", "Critical Thinking"] },
];

const GITHUB_URL = "https://github.com/Rishika0304";
const LINKEDIN_URL = "https://www.linkedin.com/in/rishika-vemparala-07a98b2b9/";
const EMAIL = "rishikavemparala@gmail.com";

const SERVICES = [
  { icon: Globe, title: "Frontend Development", desc: "Responsive, accessible interfaces with React and modern CSS." },
  { icon: Layers, title: "Full Stack Web Apps", desc: "End-to-end MERN applications with clean architecture." },
  { icon: Sparkles, title: "UI Development", desc: "Polished, animated UIs with attention to micro-interactions." },
  { icon: Database, title: "Database Design", desc: "Schema design and optimization for SQL and NoSQL." },
  { icon: Brain, title: "Machine Learning", desc: "Predictive models, NLP and data-driven solutions." },
  { icon: Wrench, title: "ServiceNow Support", desc: "Workflow automation on the Now platform." },
  { icon: Server, title: "API Integration", desc: "REST API design, integration and documentation." },
];

const PROJECTS = [
  {
    title: "Expense Tracking System",
    image: projExpense,
    desc: "Full-stack web application that helps users record, categorize, and visualize their daily expenses with budget insights.",
    concept: "Built using the MERN stack with secure REST APIs, JWT-based authentication, and reusable React components.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
  },
  {
    title: "Personal Finance Tracking System",
    image: projFinance,
    desc: "SQL-driven personal finance database that organizes income, expenses, and savings to surface meaningful financial reports.",
    concept: "Designed normalized relational schemas and authored advanced SQL queries using joins, subqueries, and window functions.",
    tags: ["SQL", "Joins", "Subqueries", "Aggregate Functions"],
  },
  {
    title: "AI-Driven Answer Evaluation System",
    image: projAI,
    desc: "NLP and AI-based automated answer evaluation system for descriptive academic responses.",
    concept: "Implemented semantic similarity analysis, topic modeling, and transformer-based deep learning techniques.",
    tags: ["Python", "NLP", "Sentence-BERT", "LDA", "T5 Transformer"],
  },
  {
    title: "Student Performance Analysis",
    image: projStudent,
    desc: "Data analytics project that predicts student academic performance and identifies key factors influencing outcomes.",
    concept: "Performed exploratory data analysis, feature engineering, and trained regression and classification models.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
  },
  {
    title: "Smart Sorting — Rotten Fruits & Vegetables",
    image: projSorting,
    desc: "Computer vision system that classifies fresh and rotten fruits and vegetables from images for quality control.",
    concept: "Applied transfer learning over pre-trained CNN architectures, fine-tuned with image augmentation and dropout.",
    tags: ["Python", "TensorFlow", "CNN", "Transfer Learning", "Image Processing"],
  },
  {
    title: "HouseHunt App",
    image: projHouseHunt,
    desc: "Modern real estate and property listing web application for searching and managing houses and rental properties.",
    concept: "Developed a responsive full-stack property management platform with dynamic backend-integrated features.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs"],
  },
];

const CERTIFICATIONS = [
  { title: "Python for Data Science, AI & Development", issuer: "IBM • Coursera", image: "/certs/ibm-python-dev.png" },
  { title: "Python for Data Science and AI", issuer: "IBM • Coursera", image: "/certs/ibm-python-data-science.png" },
  { title: "Full Stack Development (MERN) Internship", issuer: "SmartBridge • APSCHE", image: "/certs/smartbridge-mern.png" },
  { title: "Adobe India Hackathon 2025 — Certificate of Participation", issuer: "Adobe • Unstop", image: "/certs/adobe-hackathon.png" },
  { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy", image: "/certs/cisco-cybersecurity-essentials.png" },
  { title: "Cyber Threat Management", issuer: "Cisco Networking Academy", image: "/certs/cisco-cyber-threat.png" },
  { title: "PCAP: Programming Essentials in Python", issuer: "OpenEDG Python Institute", image: "/certs/pcap-python.png" },
  { title: "Complete Full-Stack Web Development Bootcamp", issuer: "Udemy", image: "/certs/udemy-fullstack.png" },
  { title: "SQL (Advanced)", issuer: "HackerRank", image: "/certs/hackerrank-sql.png" },
  { title: "Problem Solving (Basic)", issuer: "HackerRank", image: "/certs/hackerrank-problem-solving.png" },
  { title: "Programming in Java — NPTEL Online Certification", issuer: "NPTEL • IIT Kharagpur", image: "/certs/nptel-java.png" },
];

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-20 lg:py-28 px-5 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14 animate-fade-up">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase text-cyan mb-4">{eyebrow}</p>
          <div className="flex items-center justify-center gap-4 mb-2">
            <span className="hidden sm:block h-px w-12" style={{ background: "var(--border)" }} />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              <span className="gradient-text">{title}</span>
            </h2>
            <span className="hidden sm:block h-px w-12" style={{ background: "var(--border)" }} />
          </div>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full gradient-accent" />
        </div>
        {children}
      </div>
    </section>
  );
}

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message ready! Opening your email client...");
    const body = `Name: ${form.name}%0AEmail: ${form.email}%0A%0A${encodeURIComponent(form.message)}`;
    window.location.href = `mailto:rishikavemparala@gmail.com?subject=${encodeURIComponent(form.subject || "Portfolio Contact")}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Toaster />

      {/* HERO */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-5 lg:px-8 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full opacity-20 blur-3xl animate-blob" style={{ background: "var(--primary)" }} />
        <div className="absolute top-40 -right-20 w-[28rem] h-[28rem] rounded-full opacity-30 blur-3xl animate-blob" style={{ background: "var(--cyan)", animationDelay: "4s" }} />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full opacity-20 blur-3xl animate-blob" style={{ background: "var(--primary-glow)", animationDelay: "8s" } as React.CSSProperties} />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-border text-sm mb-6 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="font-medium">Blending Creativity, Innovation, and Technology</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.05] mb-5">
              Hi, I'm <br />
              <span className="gradient-text">Rishika Vemparala</span>
            </h1>
            <p className="text-xl lg:text-2xl font-semibold text-muted-foreground mb-5 h-8">
              <Typewriter words={ROLES} />
            </p>
            <p className="text-base lg:text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
              Passionate IT student skilled in full-stack web development, machine learning,
              and software solutions — with hands-on internship and project experience.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a href="/resume.pdf" download="Rishika_Vemparala_Resume.pdf" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-primary text-white font-semibold shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all">
                <Download className="w-4 h-4" /> Download Resume
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:-translate-y-0.5 transition-all">
                <Mail className="w-4 h-4" /> Contact Me
              </a>
              <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-80 transition-all">
                <ExternalLink className="w-4 h-4" /> View Projects
              </a>
            </div>

            <div className="flex items-center gap-3">
              {[
                { Icon: Github, href: GITHUB_URL, label: "GitHub" },
                { Icon: Linkedin, href: LINKEDIN_URL, label: "LinkedIn" },
                { Icon: Mail, href: `mailto:${EMAIL}`, label: "Email" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                   className="w-11 h-11 rounded-full border-2 border-foreground grid place-items-center text-foreground hover:gradient-primary hover:text-white hover:border-transparent hover:scale-110 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                  <Icon className="w-5 h-5" strokeWidth={2.25} />
                </a>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <div className="relative w-72 h-72 lg:w-[28rem] lg:h-[28rem] mx-auto group">
              <div className="absolute inset-0 rounded-full blur-2xl opacity-40 animate-float gradient-hero" />
              <div className="absolute inset-4 rounded-full gradient-primary p-1.5 shadow-glow animate-float overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
                <img
                  src={profilePic}
                  alt="Rishika Vemparala"
                  className="w-full h-full object-cover object-top rounded-full border-4 border-background transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute -top-2 -right-2 glass rounded-2xl px-4 py-3 shadow-soft border border-border">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan" />
                  <span className="text-xs font-semibold">AI / ML</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -left-4 glass rounded-2xl px-4 py-3 shadow-soft border border-border">
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold">MERN Stack</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative max-w-5xl mx-auto mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-6 text-center border border-border shadow-card hover-lift">
              <div className="text-3xl lg:text-4xl font-extrabold gradient-text">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <Section id="about" eyebrow="About" title="Who I Am">
        <div className="grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-2">
            <div className="group relative rounded-3xl overflow-hidden gradient-primary p-1 shadow-glow transition-transform duration-500 hover:-translate-y-1">
              <img src={aboutPic} alt="Rishika Vemparala" loading="lazy" className="rounded-3xl w-full object-cover aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
          </div>
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-2xl lg:text-3xl font-bold">
              Information Technology undergraduate driven by <span className="gradient-text">curiosity & code</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm a B.Tech IT student at Vignan's Lara Institute of Technology and Sciences with a current
              CGPA of <strong className="text-foreground">8.6</strong>. I love building software that solves real
              problems — from full-stack web apps to machine learning systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I'm passionate about software development, AI/ML, cloud technologies and ServiceNow.
              I enjoy collaborating, learning continuously, and turning ideas into clean, performant products.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {[
                ["Name", "Rishika Vemparala"],
                ["Email", "rishikavemparala@gmail.com"],
                ["Location", "Hyderabad, Telangana"],
                ["Degree", "B.Tech, IT (2022–26)"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl border border-border bg-card px-4 py-3 shadow-card">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{k}</div>
                  <div className="font-semibold text-sm mt-0.5 truncate">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* EDUCATION */}
      <Section id="education" eyebrow="Education" title="Academic Journey">
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" style={{ background: "linear-gradient(to bottom, var(--primary), var(--cyan), var(--primary))" }} />
          <div className="space-y-10">
            {EDUCATION.map((e, i) => (
              <div key={e.degree} className={`relative grid lg:grid-cols-2 gap-6 ${i % 2 ? "lg:[direction:rtl]" : ""}`}>
                <div className={`pl-12 lg:pl-0 ${i % 2 ? "lg:pr-12 lg:text-right" : "lg:pr-12"} [direction:ltr]`}>
                  <div className="bg-card rounded-2xl p-6 border border-border shadow-card hover-lift">
                    <div className="flex items-center gap-2 text-cyan text-sm font-semibold mb-2">
                      <Calendar className="w-4 h-4" /> {e.year}
                    </div>
                    <h3 className="text-xl font-bold mb-1">{e.degree}</h3>
                    <p className="text-muted-foreground text-sm">{e.school}</p>
                    <div className="mt-3 inline-flex px-3 py-1 rounded-full gradient-accent text-cyan-foreground text-xs font-semibold">
                      {e.score}
                    </div>
                  </div>
                </div>
                <div className="absolute left-4 lg:left-1/2 top-6 -translate-x-1/2 w-9 h-9 rounded-full gradient-primary grid place-items-center shadow-glow">
                  <GraduationCap className="w-4 h-4 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" eyebrow="Experience" title="Professional Experience">
        <div className="grid lg:grid-cols-2 gap-6">
          {EXPERIENCE.map((x) => (
            <div key={x.role + x.company} className="bg-card rounded-2xl p-7 border border-border shadow-card hover-lift flex flex-col">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-primary grid place-items-center shadow-soft shrink-0">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold leading-tight">{x.role}</h3>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent text-accent-foreground font-semibold">
                      {x.type}
                    </span>
                  </div>
                  <p className="text-primary font-semibold text-sm">{x.company}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {x.period}
                  </p>
                </div>
              </div>

              {x.project && (
                <div className="mt-5">
                  <p className="text-[11px] uppercase tracking-wider text-cyan font-semibold mb-1">Project</p>
                  <p className="text-sm font-semibold">{x.project}</p>
                </div>
              )}

              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-wider text-cyan font-semibold mb-1">Description</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{x.description}</p>
              </div>

              <div className="mt-3">
                <p className="text-[11px] uppercase tracking-wider text-cyan font-semibold mb-1">Concept</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)", opacity: 0.8 }}>{x.concept}</p>
              </div>

              <div className="mt-3">
                <p className="text-[11px] uppercase tracking-wider text-cyan font-semibold mb-2">Responsibilities</p>
                <ul className="space-y-1.5">
                  {x.responsibilities.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-cyan shrink-0 mt-0.5" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-wider text-cyan font-semibold mb-1.5">Tech Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {x.stack.map((t) => (
                    <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-accent text-accent-foreground font-medium">{t}</span>
                  ))}
                </div>
              </div>

              {x.certificate && (
                <div className="mt-5 pt-4 border-t border-border">
                  <button
                    onClick={() => setLightbox({ src: x.certificate!, alt: `${x.role} Certificate` })}
                    className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full border border-foreground/80 text-foreground hover:bg-foreground hover:text-background hover:-translate-y-0.5 hover:shadow-soft transition-all"
                  >
                    <FileText className="w-4 h-4" /> View Certificate
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" eyebrow="Skills" title="Technical Expertise">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS.map(({ icon: Icon, title, items }) => (
            <div key={title} className="group bg-card rounded-2xl p-6 border border-border shadow-card hover-lift">
              <div className="w-12 h-12 rounded-xl gradient-accent grid place-items-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5 text-cyan-foreground" />
              </div>
              <h3 className="font-bold mb-3">{title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {items.map((it) => (
                  <span key={it} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="services" eyebrow="Services" title="What I Offer">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative bg-card rounded-2xl p-7 border border-border shadow-card overflow-hidden hover-lift">
              <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full gradient-primary opacity-0 group-hover:opacity-20 transition-opacity blur-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl gradient-primary grid place-items-center mb-4 shadow-soft">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" eyebrow="Projects" title="Featured Projects">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => (
            <article key={p.title} className="group relative bg-card rounded-2xl border border-border shadow-card overflow-hidden hover-lift flex flex-col">
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full glass text-xs font-semibold border border-border">
                  Project
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-bold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{p.desc}</p>
                <div className="mb-3">
                  <p className="text-[11px] uppercase tracking-wider text-cyan font-semibold mb-1">Concept</p>
                  <p className="text-sm" style={{ color: "var(--foreground)", opacity: 0.8 }}>{p.concept}</p>
                </div>
                <div className="mb-4">
                  <p className="text-[11px] uppercase tracking-wider text-cyan font-semibold mb-1.5">Tech Stack</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="text-[11px] px-2 py-0.5 rounded-md bg-accent text-accent-foreground font-medium">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2 mt-auto">
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                    <Github className="w-4 h-4" /> Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* CERTIFICATIONS */}
      <Section id="certifications" eyebrow="Certifications" title="Achievements & Certifications">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((c) => (
            <div key={c.title} className="group bg-card rounded-2xl border border-border shadow-card overflow-hidden hover-lift flex flex-col">
              {c.image ? (
                <button
                  type="button"
                  onClick={() => setLightbox({ src: c.image!, alt: c.title })}
                  className="relative h-40 overflow-hidden bg-muted block text-left w-full"
                  aria-label={`View ${c.title} certificate`}
                >
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 grid place-items-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-gray-900 text-xs font-semibold shadow-soft">
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </span>
                  </div>
                </button>
              ) : (
                <div className="relative h-40 gradient-hero grid place-items-center">
                  <Award className="w-12 h-12 text-white/90" strokeWidth={1.5} />
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col">
                <p className="font-semibold text-sm leading-snug">{c.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{c.issuer}</p>
                <div className="flex items-center gap-0.5 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-cyan text-cyan" />
                  ))}
                </div>
                {c.image && (
                  <button
                    onClick={() => setLightbox({ src: c.image!, alt: c.title })}
                    className="mt-4 inline-flex items-center justify-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-full border text-foreground hover:bg-foreground hover:text-background hover:-translate-y-0.5 transition-all"
                    style={{ borderColor: "rgba(26,31,60,0.8)" }}
                  >
                    <FileText className="w-3.5 h-3.5" /> View Certificate
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 py-20 lg:py-28 px-5 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-cyan mb-3">Contact</p>
            <h2 className="text-4xl lg:text-5xl font-bold">
              <span className="gradient-text">Let's Shape Something Amazing Together</span>
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full gradient-accent" />
            <p className="mt-5 text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
              Open to meaningful collaborations, innovative ideas, and exciting opportunities.
            </p>
          </div>
          <div className="grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {[
                { Icon: Mail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
                { Icon: Phone, label: "Phone", value: "+91 8309033265", href: "tel:+918309033265" },
                { Icon: MapPin, label: "Location", value: "Hyderabad, Telangana, India" },
                { Icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/rishika-vemparala", href: LINKEDIN_URL },
                { Icon: Github, label: "GitHub", value: "github.com/Rishika0304", href: GITHUB_URL },
              ].map(({ Icon, label, value, href }) => {
                const inner = (
                  <div className="flex items-center gap-4 bg-card rounded-2xl p-5 border border-border shadow-card hover-lift">
                    <div className="w-11 h-11 rounded-xl gradient-primary grid place-items-center shadow-soft">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
                      <div className="font-semibold text-sm truncate">{value}</div>
                    </div>
                  </div>
                );
                return href ? (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="block">{inner}</a>
                ) : (
                  <div key={label}>{inner}</div>
                );
              })}
            </div>

            <form onSubmit={submit} className="lg:col-span-3 glass rounded-3xl p-7 lg:p-9 border border-border shadow-glow space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name" className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" style={{ borderColor: "var(--input)" }} />
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Your Email" className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all" style={{ borderColor: "var(--input)" }} />
              </div>
              <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Subject" className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:border-primary outline-none transition-all" style={{ borderColor: "var(--input)" }} />
              <textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message..." className="w-full px-4 py-3 rounded-xl bg-background border border-input focus:border-primary outline-none transition-all resize-none" style={{ borderColor: "var(--input)" }} />
              <button type="submit" className="inline-flex items-center gap-2 px-7 py-3 rounded-full gradient-primary text-white font-semibold shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all">
                <Send className="w-4 h-4" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-surface px-5 lg:px-8 py-10 mt-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-center">
          <div>
            <div className="font-bold text-lg gradient-text" style={{ fontFamily: "Poppins, sans-serif" }}>Rishika Vemparala</div>
            <p className="text-sm text-muted-foreground mt-1">Building thoughtful software, one commit at a time.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-primary">About</a>
            <a href="#projects" className="hover:text-primary">Projects</a>
            <a href="#experience" className="hover:text-primary">Experience</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
          </div>
          <div className="flex md:justify-end gap-3">
            {[
              { Icon: Github, href: GITHUB_URL, label: "GitHub" },
              { Icon: Linkedin, href: LINKEDIN_URL, label: "LinkedIn" },
              { Icon: Mail, href: `mailto:${EMAIL}`, label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                 className="w-10 h-10 rounded-full border-2 grid place-items-center text-foreground hover:gradient-primary hover:text-white hover:border-transparent hover:scale-110 hover:-translate-y-0.5 transition-all duration-300"
                 style={{ borderColor: "rgba(26,31,60,0.7)" }}>
                <Icon className="w-4 h-4" strokeWidth={2.25} />
              </a>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Rishika Vemparala. Designed & Developed with ♥ by Rishika.
        </div>
      </footer>

      <ScrollTop />

      <Lightbox
        src={lightbox?.src ?? null}
        alt={lightbox?.alt ?? ""}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
