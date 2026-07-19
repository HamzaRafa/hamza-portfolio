import React from 'react';

export default function Home() {
  const projects = [
    {
      title: "Nuvia",
      description: "A high-performance modern platform featuring tailored UI workflows and real-time state synchronization.",
      tech: ["Next.js", "Tailwind CSS", "Framer Motion"]
    },
    {
      title: "E-Learning Platform",
      description: "An intuitive educational ecosystem optimized for structured skill mapping, interactive tracking, and low-latency rendering.",
      tech: ["React", "Django", "Tailwind"]
    },
    {
      title: "Odoo Integration Engine",
      description: "Automated middleware architecture streamlining internal data synchronization, CRM mapping, and operational analytics.",
      tech: ["Django", "Python", "REST APIs"]
    }
  ];

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] antialiased selection:bg-neutral-200 font-sans">
      
      {/* Structural Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-neutral-100">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-semibold tracking-tight text-sm">Hamza Rafa</span>
          <nav className="flex space-x-6 text-xs font-medium text-neutral-500">
            <a href="#about" className="hover:text-black transition-colors">About</a>
            <a href="#projects" className="hover:text-black transition-colors">Projects</a>
            <a href="#skills" className="hover:text-black transition-colors">Skills</a>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pt-20 pb-32 space-y-24">
        
        {/* Intro Profile Section */}
        <section id="about" className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-black sm:text-5xl">
            Software Engineer
          </h1>
          <p className="text-lg text-neutral-500 leading-relaxed max-w-2xl">
            Specializing in crafting highly responsive, minimalist interfaces backed by robust intelligent systems. Currently finalizing a Software Engineering degree at <span className="text-black font-medium">UMBB (2022 — 2027)</span> with distinct academic excellence in Data Mining and Agile Project Management.
          </p>
        </section>

        <hr className="border-neutral-100" />

        {/* Selected Works Grid */}
        <section id="projects" className="space-y-8">
          <div className="space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">Selected Projects</h2>
            <p className="text-sm text-neutral-500">Engineered logic and interfaces built for performance.</p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-1">
            {projects.map((project, idx) => (
              <div 
                key={idx} 
                className="group relative p-6 -mx-6 rounded-2xl transition-all duration-300 hover:bg-neutral-50"
              >
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-base text-black tracking-tight">{project.title}</h3>
                    <span className="text-xs text-neutral-400 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                      &rarr;
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500 leading-relaxed max-w-xl">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-neutral-100 text-neutral-600"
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

        <hr className="border-neutral-100" />

        {/* Technical Capabilities Blueprint */}
        <section id="skills" className="space-y-8">
          <div className="space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">Technical Capability</h2>
            <p className="text-sm text-neutral-500">Architecting full stack layouts from UI down to data routing layers.</p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 text-sm">
            <div className="space-y-2">
              <h4 className="font-medium text-black">Interface Architecture</h4>
              <ul className="space-y-1 text-neutral-500 text-xs leading-relaxed">
                <li>React / Next.js</li>
                <li>Tailwind CSS</li>
                <li>Framer Motion</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-black">System & Intelligent Layer</h4>
              <ul className="space-y-1 text-neutral-500 text-xs leading-relaxed">
                <li>Django / Python</li>
                <li>RAG & LLM Integrations</li>
                <li>Data Mining Analytics</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-black">Operations & Method</h4>
              <ul className="space-y-1 text-neutral-500 text-xs leading-relaxed">
                <li>Agile Lifecycle Management</li>
                <li>Git Versioning</li>
                <li>RESTful Engineering</li>
              </ul>
            </div>
          </div>
        </section>

      </main>

      {/* Low-profile Minimal Footer */}
      <footer className="border-t border-neutral-100 py-8 bg-neutral-50/50">
        <div className="max-w-3xl mx-auto px-6 flex justify-between items-center text-[11px] text-neutral-400 font-mono">
          <span>&copy; 2026 Hamza Rafa. Built for speed.</span>
          <a href="https://github.com/HamzaRafa" target="_blank" rel="noreferrer" className="hover:text-black transition-colors">
            github/HamzaRafa
          </a>
        </div>
      </footer>

    </div>
  );
}