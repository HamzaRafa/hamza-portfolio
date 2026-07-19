import React from 'react';

export default function Home() {
  const projects = [
    {
      title: "Nuvia Platform",
      role: "Lead Interface Architect",
      description: "Engineered a high-performance modern platform featuring tailored UI workflows, micro-frontend structures, and real-time state synchronization using Next.js and Framer Motion.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"]
    },
    {
      title: "Intelligent E-Learning Ecosystem",
      role: "Full Stack Engineer",
      description: "Designed an intuitive educational ecosystem optimized for structured skill mapping, interactive progress tracking, and low-latency rendering pipelines.",
      tech: ["React", "Django", "PostgreSQL", "Tailwind"]
    },
    {
      title: "Odoo Integration Engine",
      role: "Backend & Automation Lead",
      description: "Automated core enterprise middleware architecture streamlining internal industrial data synchronization, secure CRM mapping, and operational analytics pipelines.",
      tech: ["Django", "Python", "Odoo API", "RESTful Architecture"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-[#f5f5f7] antialiased selection:bg-neutral-800 font-sans tracking-tight">
      
      {/* Dynamic Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/40 border-b border-neutral-900">
        <div className="max-w-4xl mx-auto px-8 h-20 flex items-center justify-between">
          <span className="font-medium text-sm tracking-widest uppercase text-neutral-400">H. RAFA</span>
          <nav className="flex space-x-8 text-xs font-medium text-neutral-400">
            <a href="#about" className="hover:text-white transition-colors duration-200">Context</a>
            <a href="#experience" className="hover:text-white transition-colors duration-200">History</a>
            <a href="#projects" className="hover:text-white transition-colors duration-200">Architecture</a>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-8 pt-40 pb-32 space-y-32">
        
        {/* Core Profile Context */}
        <section id="about" className="max-w-3xl space-y-6">
          <h1 className="text-5xl font-semibold tracking-tighter text-white sm:text-6xl sm:leading-none">
            Architecting high-performance digital systems.
          </h1>
          <p className="text-xl text-neutral-400 leading-relaxed font-normal">
            Software Engineering student at <span className="text-white font-medium">UMBB (2022 — 2027)</span> specializing in structural interface design and data optimization layers. Merging strict analytical models with minimal, intentional engineering.
          </p>
        </section>

        {/* The Missing Details: Professional History & Domain Expertise */}
        <section id="experience" className="space-y-12">
          <div className="border-b border-neutral-900 pb-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Professional Execution</h2>
          </div>
          
          <div className="grid gap-12 md:grid-cols-2">
            {/* Academic Core */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-lg font-medium text-white">Academic Focus & Analytics</h3>
                <span className="text-xs text-neutral-500 font-mono">UMBB</span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Maintained exceptionally high academic standing with standout performance metrics in <span className="text-neutral-200 font-medium">Data Mining algorithms</span> and <span className="text-neutral-200 font-medium">Agile Software Management frameworks</span>. Focused on predictive data modeling and optimized delivery lifecycles.
              </p>
            </div>

            {/* Industrial Experience */}
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <h3 className="text-lg font-medium text-white">Industrial Operations</h3>
                <span className="text-xs text-neutral-500 font-mono">PVC Manufacturing Plant</span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Applied operational logic and workflow efficiency within a fast-paced PVC production factory setting. This background informs a practical, deeply disciplined approach to systems engineering, process automation, and managing structural constraints under pressure.
              </p>
            </div>
          </div>
        </section>

        {/* Selected Project Architectures */}
        <section id="projects" className="space-y-12">
          <div className="border-b border-neutral-900 pb-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Selected Project Architectures</h2>
          </div>
          
          <div className="space-y-4">
            {projects.map((project, idx) => (
              <div 
                key={idx} 
                className="group border border-neutral-900 rounded-xl p-8 bg-neutral-950/40 hover:bg-neutral-950 hover:border-neutral-800 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-lg text-white tracking-tight">{project.title}</h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-900 text-neutral-400 border border-neutral-800">{project.role}</span>
                    </div>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 md:justify-end max-w-xs">
                    {project.tech.map((tech, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-2 py-1 text-[10px] font-mono bg-neutral-900 text-neutral-300 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Competencies Framework */}
        <section className="space-y-12">
          <div className="border-b border-neutral-900 pb-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Technical Capability</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 text-sm">
            <div className="space-y-3 p-6 rounded-xl border border-neutral-900 bg-neutral-950/20">
              <h4 className="font-medium text-white tracking-wide">Systems & AI Layer</h4>
              <ul className="space-y-2 text-neutral-400 text-xs font-mono">
                <li>• RAG Architecture</li>
                <li>• LLM Integrations</li>
                <li>• Data Mining Models</li>
                <li>• Python / Django</li>
              </ul>
            </div>
            <div className="space-y-3 p-6 rounded-xl border border-neutral-900 bg-neutral-950/20">
              <h4 className="font-medium text-white tracking-wide">Interface & Client</h4>
              <ul className="space-y-2 text-neutral-400 text-xs font-mono">
                <li>• Next.js Framework</li>
                <li>• React Application Logic</li>
                <li>• Tailwind Engine</li>
                <li>• Motion Orchestration</li>
              </ul>
            </div>
            <div className="space-y-3 p-6 rounded-xl border border-neutral-900 bg-neutral-950/20">
              <h4 className="font-medium text-white tracking-wide">Operations & Design</h4>
              <ul className="space-y-2 text-neutral-400 text-xs font-mono">
                <li>• Agile Lifecycle Delivery</li>
                <li>• Git & CI/CD Pipelines</li>
                <li>• RESTful API Engineering</li>
                <li>• Minimal Design Systems</li>
              </ul>
            </div>
          </div>
        </section>

      </main>

      {/* Premium Low-Profile Footer */}
      <footer className="border-t border-neutral-900 py-12 bg-neutral-950/60">
        <div className="max-w-4xl mx-auto px-8 flex justify-between items-center text-xs text-neutral-500 font-mono">
          <span>© 2026 Hamza Rafa. All rights reserved.</span>
          <a href="https://github.com/HamzaRafa" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200">
            github/HamzaRafa
          </a>
        </div>
      </footer>

    </div>
  );
}