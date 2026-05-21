import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Palette,
  Cpu,
  Globe,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 1,
    title: "Clarity 设计系统",
    category: "设计系统 · 前端开发",
    description:
      "为金融科技应用构建的完整组件库。80+ 无障碍组件，支持暗色模式，全面覆盖 TypeScript 类型定义。",
    tags: ["React", "TypeScript", "Figma", "Storybook"],
    year: "2024",
    status: "已上线",
  },
  {
    id: 2,
    title: "Momentum",
    category: "产品设计 · 全栈开发",
    description:
      "专为专注与心流设计的任务管理应用。实时协作、自定义工作流，以及 AI 驱动的智能优先级引擎。",
    tags: ["Next.js", "Supabase", "Figma", "AI"],
    year: "2024",
    status: "已上线",
  },
  {
    id: 3,
    title: "Atlas 数据看板",
    category: "数据可视化 · 前端开发",
    description:
      "面向商业智能的交互式数据可视化平台。自定义图表组件、实时数据流与响应式网格布局。",
    tags: ["React", "D3.js", "Recharts", "WebSocket"],
    year: "2023",
    status: "开源",
  },
  {
    id: 4,
    title: "Weave",
    category: "电商体验 · 产品设计",
    description:
      "端到端电商体验全面重设计。从商品发现到结账支付，以研究驱动的决策减少每个环节的摩擦。",
    tags: ["用户研究", "Figma", "原型设计", "A/B 测试"],
    year: "2023",
    status: "案例研究",
  },
];

const SKILLS = [
  {
    category: "前端开发",
    icon: Code2,
    items: ["React", "TypeScript", "Next.js", "Vue", "Tailwind CSS", "CSS 动画"],
  },
  {
    category: "设计",
    icon: Palette,
    items: ["Figma", "设计系统", "用户研究", "原型设计", "动效设计"],
  },
  {
    category: "后端",
    icon: Cpu,
    items: ["Node.js", "PostgreSQL", "Supabase", "REST API", "GraphQL"],
  },
  {
    category: "平台",
    icon: Globe,
    items: ["Vercel", "AWS", "Docker", "CI/CD", "性能优化"],
  },
];

const EXPERIENCE = [
  {
    role: "高级设计工程师",
    company: "Vercel",
    period: "2023 — 至今",
    description:
      "构建 Vercel 平台的设计系统与开发者体验。负责被 40,000+ 开发者使用的组件库的设计与维护。",
  },
  {
    role: "产品设计师 & 工程师",
    company: "Linear",
    period: "2021 — 2023",
    description:
      "设计并交付核心产品功能。构建自定义富文本编辑器，并主导移动端设计全流程。",
  },
  {
    role: "前端工程师",
    company: "Stripe",
    period: "2019 — 2021",
    description:
      "开发 Stripe 控制台数据分析模块，并为公司开源 React 组件库贡献代码。",
  },
];

const STATS = [
  { value: "5+", label: "年从业经验", sub: "设计与工程双线并行" },
  { value: "40+", label: "已上线项目", sub: "从零到生产环境" },
  { value: "12k+", label: "GitHub 星标", sub: "来自开源社区" },
  { value: "3", label: "知名公司", sub: "Vercel、Linear、Stripe" },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function GlowOrb({
  className,
  isDark,
}: {
  className: string;
  isDark: boolean;
}) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none ${className} ${
        isDark ? "opacity-100" : "opacity-40"
      }`}
      style={{ filter: "blur(90px)" }}
    />
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-accent text-xs uppercase tracking-widest font-medium mb-3 font-mono">
      {children}
    </p>
  );
}

// ─── NAV ─────────────────────────────────────────────────────────────────────

function Nav({
  isDark,
  onToggle,
}: {
  isDark: boolean;
  onToggle: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "作品", href: "works" },
    { label: "关于", href: "about" },
    { label: "技能", href: "skills" },
    { label: "经历", href: "experience" },
    { label: "联系", href: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-2xl border-b border-border"
          : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="font-display font-bold text-xl tracking-tight text-foreground"
        >
          FDE<span className="text-accent">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={`#${href}`}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={onToggle}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-accent hover:border-accent/40 transition-all duration-200"
            aria-label={isDark ? "切换为白色主题" : "切换为暗色主题"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm hover:bg-accent/20 transition-all duration-200"
          >
            雇佣我 <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground transition-colors"
            aria-label="切换菜单"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-4">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={`#${href}`}
              onClick={() => setMobileOpen(false)}
              className="text-muted-foreground hover:text-foreground text-sm py-1 transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm w-fit"
          >
            雇佣我 <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero({ isDark }: { isDark: boolean }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      <GlowOrb
        isDark={isDark}
        className="w-[600px] h-[600px] bg-violet-700/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />
      <GlowOrb
        isDark={isDark}
        className="w-[350px] h-[350px] bg-purple-500/18 top-1/4 right-1/3"
      />
      <GlowOrb
        isDark={isDark}
        className="w-[280px] h-[280px] bg-fuchsia-600/12 bottom-1/3 left-1/4"
      />
      <GlowOrb
        isDark={isDark}
        className="w-[200px] h-[200px] bg-indigo-500/15 top-1/3 left-1/5"
      />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/25 bg-accent/5 text-accent text-xs mb-10 font-mono"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          正在接受新项目合作
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl lg:text-[88px] font-bold leading-[1.1] tracking-tight mb-6 text-foreground"
        >
          设计与构建
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 40%, #c084fc 100%)",
            }}
          >
            卓越
          </span>
          数字体验
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          我是 FDE — 一位产品设计师与全栈工程师，
          专注于将美学设计与工程技术融为一体，打造真正有意义的界面。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#works"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white font-medium text-sm hover:bg-violet-500 transition-all duration-200 shadow-lg shadow-accent/25"
          >
            查看作品 <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-medium text-sm hover:border-accent/40 hover:bg-accent/5 transition-all duration-200"
          >
            联系我
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {[
            { value: "5+", label: "年从业经验" },
            { value: "40+", label: "已上线项目" },
            { value: "12k", label: "GitHub 星标" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-display text-3xl font-bold text-foreground mb-0.5">
                {value}
              </div>
              <div className="text-xs text-muted-foreground tracking-wide font-mono">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-accent/50 to-transparent" />
        <span className="text-xs text-muted-foreground font-mono tracking-widest uppercase">
          向下滚动
        </span>
      </motion.div>

      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}

// ─── WORKS ───────────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<string, string> = {
  已上线: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
  开源: "border-blue-500/30 bg-blue-500/10 text-blue-500",
  案例研究: "border-accent/30 bg-accent/10 text-accent",
};

function Works() {
  return (
    <section id="works" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-14">
          <div>
            <SectionLabel>作品集</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              精选作品
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm transition-colors group"
          >
            全部项目{" "}
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative p-8 rounded-2xl border border-border bg-card hover:border-accent/25 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at top left, rgba(139,92,246,0.05) 0%, transparent 60%)",
                }}
              />

              <div className="flex items-start justify-between mb-5">
                <div>
                  <p className="text-xs text-muted-foreground mb-2 font-mono">
                    {project.category}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {project.title}
                  </h3>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0 ml-4">
                  <span className="text-xs text-muted-foreground font-mono">
                    {project.year}
                  </span>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full border ${
                      STATUS_STYLES[project.status] ?? STATUS_STYLES["案例研究"]
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground border border-border font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="absolute bottom-7 right-7 w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-accent/40 group-hover:bg-accent/10 transition-all duration-300">
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────

function About({ isDark }: { isDark: boolean }) {
  return (
    <section id="about" className="py-28 px-6 relative overflow-hidden">
      <GlowOrb
        isDark={isDark}
        className="w-[400px] h-[400px] bg-violet-600/10 -right-24 top-1/2 -translate-y-1/2"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionLabel>关于</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              用设计师思维
              <br />
              思考的工程师
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
              <p>
                我是一位拥有 5
                年以上经验的产品设计师与全栈工程师，曾为初创公司和成长型企业构建界面。
                我的工作处于简洁代码与精心设计的交叉点。
              </p>
              <p>
                我相信最好的产品来自于那些对设计有深刻理解的工程师，
                以及那些了解技术可能性的设计师。我努力成为两者兼备的人。
              </p>
              <p>
                闲暇时，我会参与开源项目、撰写关于设计工程的文章，
                并指导刚入行的开发者成长。
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              {[
                { icon: Github, label: "GitHub", href: "#" },
                { icon: Linkedin, label: "LinkedIn", href: "#" },
                { icon: Mail, label: "邮件", href: "#" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/40 transition-all duration-200"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {STATS.map(({ value, label, sub }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 rounded-2xl border border-border bg-card hover:border-accent/20 transition-colors duration-300"
              >
                <div className="font-display text-3xl font-bold text-foreground mb-1">
                  {value}
                </div>
                <div className="text-sm font-medium text-foreground mb-1">
                  {label}
                </div>
                <div className="text-xs text-muted-foreground">{sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ──────────────────────────────────────────────────────────────────

function Skills({ isDark }: { isDark: boolean }) {
  return (
    <section id="skills" className="py-28 px-6 relative overflow-hidden">
      <GlowOrb
        isDark={isDark}
        className="w-[450px] h-[450px] bg-purple-600/8 left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-14">
          <SectionLabel>能力</SectionLabel>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            我能带来什么
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILLS.map(({ category, icon: Icon, items }, i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="p-6 rounded-2xl border border-border bg-card group hover:border-accent/25 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-3">
                {category}
              </h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent/50 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

function Experience({ isDark }: { isDark: boolean }) {
  return (
    <section id="experience" className="py-28 px-6 relative overflow-hidden">
      <GlowOrb
        isDark={isDark}
        className="w-[350px] h-[350px] bg-violet-600/10 -left-20 top-1/2 -translate-y-1/2"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-5 gap-16">
          <div className="md:col-span-2">
            <SectionLabel>经历</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              我工作过的地方
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              我有幸与世界一流的团队并肩作战，
              共同打造被数百万开发者和企业使用的产品。
            </p>
          </div>

          <div className="md:col-span-3 space-y-0">
            {EXPERIENCE.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative pl-7 pb-10 border-l border-border last:pb-0 group"
              >
                <div className="absolute left-[-5px] top-[3px] w-2.5 h-2.5 rounded-full border-2 border-accent bg-background group-hover:bg-accent transition-colors duration-300" />
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-display font-semibold text-foreground">
                      {job.role}
                    </h3>
                    <p className="text-accent text-sm mt-0.5">{job.company}</p>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono bg-secondary border border-border px-2.5 py-1 rounded-full">
                    {job.period}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mt-3">
                  {job.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────

function Contact({ isDark }: { isDark: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden">
      <GlowOrb
        isDark={isDark}
        className="w-[550px] h-[550px] bg-violet-600/12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      />

      <div className="max-w-2xl mx-auto relative z-10 text-center">
        <SectionLabel>联系</SectionLabel>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
          让我们一起创造
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 50%, #c084fc 100%)",
            }}
          >
            非凡之作
          </span>
        </h2>
        <p className="text-muted-foreground mb-12 text-sm leading-relaxed">
          我目前正在接受新项目合作与全职机会。
          发送消息后，我将在 24 小时内回复您。
        </p>

        <form
          onSubmit={handleSubmit}
          className="p-8 rounded-3xl border border-border bg-card/50 backdrop-blur-sm text-left"
        >
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block font-mono">
                姓名
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="您的姓名"
                required
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block font-mono">
                邮箱
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-xs text-muted-foreground uppercase tracking-widest mb-2 block font-mono">
              留言
            </label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="请告诉我您的项目详情..."
              rows={5}
              required
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-accent/50 transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-accent text-white font-medium text-sm hover:bg-violet-500 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
          >
            {sent ? (
              "消息已发送！"
            ) : (
              <>
                发送消息 <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <span className="font-display font-bold text-lg text-foreground">
          FDE<span className="text-accent">.</span>
        </span>
        <p className="text-muted-foreground text-xs font-mono">
          © 2024 FDE. 用心设计，精心构建。
        </p>
        <div className="flex gap-6">
          {["GitHub", "LinkedIn", "微博"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div
      className={`min-h-screen bg-background text-foreground font-sans antialiased transition-colors duration-500 ${
        isDark ? "" : "light-theme"
      }`}
    >
      <Nav isDark={isDark} onToggle={() => setIsDark(!isDark)} />
      <Hero isDark={isDark} />
      <Works />
      <About isDark={isDark} />
      <Skills isDark={isDark} />
      <Experience isDark={isDark} />
      <Contact isDark={isDark} />
      <Footer />
    </div>
  );
}
