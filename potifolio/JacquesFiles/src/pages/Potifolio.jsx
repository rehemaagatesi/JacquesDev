import React, { useState, useEffect, useRef } from 'react'
import {
  FaArrowRight,
  FaBars,
  FaTimes,
  FaCode,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPaintBrush,
  FaLayerGroup,
  FaMobileAlt,
  FaPencilRuler,
  FaBolt,
  FaUniversalAccess,
  FaSitemap,
  FaLightbulb,
  FaSearch,
  FaRocket,
  FaShoppingCart,
  FaPalette,
  FaHeart,
  FaArrowUp,
  FaTwitter,
  FaInstagram,
  FaDribbble,
  FaRegCopyright
} from 'react-icons/fa'

const Portfolio = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [scrollY, setScrollY] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  
  // Your local images
  const photos = [
    '/me1.png',
    '/me2.png',
    '/me3.png',
    '/you4.png',
    '/me5.png',
    '/me6.png'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhotoIndex((prevIndex) => (prevIndex + 1) % photos.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [photos.length])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      setShowBackToTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navLinkClass = "text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-300 relative group"

  // Current year for footer
  const currentYear = new Date().getFullYear()

  return (
    <div className="scroll-smooth bg-neutral-950 text-white font-[Manrope] overflow-x-hidden">
      {/* Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');
        
        :root {
          --bg: #0a0a0a;
          --surface: #141414;
          --border: rgba(255,255,255,0.08);
          --accent: #D9FF00;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--accent); }

        .grain::before {
          content: "";
          position: fixed;
          top: 0; left: 0; width: 100%; height: 100%;
          pointer-events: none; z-index: 1000;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        .link-hover::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: var(--accent);
          transition: width 0.3s ease;
        }
        .link-hover:hover::after { width: 100%; }

        .grid-bg {
          background-size: 60px 60px;
          background-image: linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px);
        }

        .text-gradient {
          background: linear-gradient(135deg, #fff 0%, #71717a 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
        }

        .card-glow:hover {
          box-shadow: 0 0 30px rgba(217, 255, 0, 0.05);
          border-color: rgba(217, 255, 0, 0.3);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .float-animation { animation: float 4s ease-in-out infinite; }

        html { scroll-behavior: smooth; }
      `}</style>

      <div className="grain fixed inset-0 pointer-events-none z-50" aria-hidden="true"></div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-[var(--accent)] text-black flex items-center justify-center hover:shadow-[0_0_30px_rgba(217,255,0,0.4)] transition-all duration-300 animate-bounce"
          aria-label="Back to top"
        >
          <FaArrowUp />
        </button>
      )}

      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrollY > 50 ? 'py-4' : 'py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <nav className={`flex items-center justify-between transition-all duration-500 mx-auto max-w-5xl ${
            scrollY > 50 
              ? 'bg-neutral-900/80 border border-white/10 p-3 rounded-full backdrop-blur-xl shadow-2xl' 
              : 'bg-transparent'
          }`}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[var(--accent)] flex items-center justify-center text-black font-bold text-sm">
                J
              </div>
              <span className="font-bold text-lg hidden sm:block">Jacques</span>
            </div>

            <ul className="hidden md:flex items-center gap-8">
              {['About', 'Skills', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className={`${navLinkClass} link-hover`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setMobileMenuOpen(true)} 
                className="md:hidden text-white p-2"
              >
                <FaBars />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <div 
        className={`fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-xl transition-all duration-500 flex flex-col justify-center items-center gap-8 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <button 
          onClick={() => setMobileMenuOpen(false)} 
          className="absolute top-8 right-8 text-2xl text-neutral-400 hover:text-white"
        >
          <FaTimes />
        </button>
        {['About', 'Skills', 'Contact'].map((item) => (
          <a 
            key={item}
            href={`#${item.toLowerCase()}`} 
            onClick={() => setMobileMenuOpen(false)} 
            className="text-4xl font-bold hover:text-[var(--accent)] transition-colors"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Hero Section */}
      <section id="about" className="min-h-screen grid-bg relative flex items-center pt-32 pb-20 overflow-hidden">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-[var(--accent)] rounded-full blur-[150px] opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600 rounded-full blur-[120px] opacity-10"></div>

        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-neutral-300 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse"></span>
                Available for Projects
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.9] tracking-tight text-gradient">
                Designing<br/>
                <span className="text-white">Digital</span><br/>
                Experiences.
              </h1>
              
              <p className="text-lg md:text-xl text-neutral-400 max-w-xl leading-relaxed">
                I'm <span className="text-white font-medium">Jacques</span>, a product designer and frontend engineer crafting high-performance interfaces.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="#projects" 
                  className="group inline-flex items-center gap-3 bg-[var(--accent)] text-black font-bold py-4 px-8 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(217,255,0,0.4)]"
                >
                  View Work
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-3 border border-white/20 text-white font-medium py-4 px-8 rounded-full transition-all duration-300 hover:bg-white/5"
                >
                  Contact Me
                </a>
              </div>

              <div className="flex gap-8 pt-6 border-t border-white/10 mt-10">
                <div>
                  <div className="text-4xl font-bold text-white">6+</div>
                  <div className="text-sm text-neutral-500 mt-1">Years Exp.</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white">38</div>
                  <div className="text-sm text-neutral-500 mt-1">Projects</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-white">12</div>
                  <div className="text-sm text-neutral-500 mt-1">Teams</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rotate-45 rounded-3xl border border-white/10 scale-90"></div>
                <div className="absolute inset-8 rounded-3xl bg-neutral-900 border border-white/10 overflow-hidden shadow-2xl float-animation">
                  {photos.map((photo, index) => (
                    <div
                      key={index}
                      className={`absolute w-full h-full transition-opacity duration-1000 ${
                        index === currentPhotoIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <img
                        src={photo}
                        alt={`Jacques ${index + 1}`}
                        className="w-full h-full object-cover"
                        loading={index === 0 ? "eager" : "lazy"}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x400?text=Jacques'
                        }}
                      />
                    </div>
                  ))}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-neutral-900 to-transparent"></div>
                </div>
                
                <div className="absolute -right-4 top-16 bg-neutral-900 border border-white/10 rounded-xl p-4 shadow-xl backdrop-blur-xl float-animation" style={{animationDelay: '1s'}}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center">
                      <FaCode />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Frontend</div>
                      <div className="text-xs text-neutral-500">React & TS</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -left-4 bottom-24 bg-neutral-900 border border-white/10 rounded-xl p-4 shadow-xl backdrop-blur-xl float-animation" style={{animationDelay: '2s'}}>
                   <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center">
                      <FaPaintBrush />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Design</div>
                      <div className="text-xs text-neutral-500">Figma</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-[var(--accent)] font-semibold text-sm tracking-widest uppercase">Capabilities</span>
              <h2 className="text-4xl md:text-6xl font-bold mt-2 text-gradient">Skill Set</h2>
            </div>
            <p className="text-neutral-400 max-w-md text-right">
              A unique blend of design intuition and engineering precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-[140px]">
            <div className="md:col-span-2 lg:col-span-3 md:row-span-2 bg-neutral-900 rounded-3xl p-8 border border-white/5 relative overflow-hidden group card-glow">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)] rounded-full blur-3xl opacity-10 group-hover:opacity-20"></div>
              <FaPaintBrush className="text-4xl text-[var(--accent)] mb-6 relative" />
              <h3 className="text-2xl font-bold mb-2 relative">UI/UX Design</h3>
              <p className="text-neutral-400 text-sm relative">Human-centered flows, polished interaction design, and visual systems.</p>
            </div>

            <div className="md:col-span-2 bg-neutral-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between card-glow">
              <FaCode className="text-2xl text-blue-400" />
              <div>
                <h3 className="text-lg font-bold">Frontend Dev</h3>
                <p className="text-xs text-neutral-500">React, TypeScript, Next.js</p>
              </div>
            </div>

            <div className="bg-neutral-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between card-glow">
              <FaMobileAlt className="text-2xl text-purple-400" />
              <div>
                <h3 className="text-lg font-bold">Responsive</h3>
                <p className="text-xs text-neutral-500">Adaptive UI</p>
              </div>
            </div>

            <div className="bg-neutral-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between card-glow">
              <FaLayerGroup className="text-2xl text-green-400" />
              <div>
                <h3 className="text-lg font-bold">Systems</h3>
                <p className="text-xs text-neutral-500">Scalable UI</p>
              </div>
            </div>

            <div className="bg-neutral-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between card-glow">
              <FaPencilRuler className="text-2xl text-orange-400" />
              <div>
                <h3 className="text-lg font-bold">Prototyping</h3>
                <p className="text-xs text-neutral-500">Figma & Motion</p>
              </div>
            </div>

            <div className="md:col-span-2 bg-neutral-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between card-glow">
              <FaSitemap className="text-2xl text-pink-400" />
              <div>
                <h3 className="text-lg font-bold">Product Strategy</h3>
                <p className="text-xs text-neutral-500">Roadmaps & Research</p>
              </div>
            </div>
            
            <div className="bg-neutral-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between card-glow">
              <FaBolt className="text-2xl text-yellow-400" />
              <div>
                <h3 className="text-lg font-bold">Performance</h3>
                <p className="text-xs text-neutral-500">Core Web Vitals</p>
              </div>
            </div>

            <div className="bg-neutral-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between card-glow">
              <FaUniversalAccess className="text-2xl text-cyan-400" />
              <div>
                <h3 className="text-lg font-bold">A11y</h3>
                <p className="text-xs text-neutral-500">WCAG Standards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services & Process */}
      <section id="process" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-12">
              <div>
                <span className="text-[var(--accent)] font-semibold text-sm tracking-widest uppercase">Services</span>
                <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gradient">What I Do</h2>
              </div>
              
              <div className="space-y-8">
                {[
                  { icon: <FaSearch />, title: "Product Discovery", desc: "Research, mapping flows, and aligning stakeholders." },
                  { icon: <FaLightbulb />, title: "Design & Prototyping", desc: "High-fidelity designs with interactive behavior." },
                  { icon: <FaRocket />, title: "Frontend Delivery", desc: "Production-ready React interfaces." }
                ].map((item, i) => (
                  <div key={i} className="group flex gap-6 items-start p-6 rounded-2xl border border-transparent hover:border-white/10 hover:bg-white/5 transition-all cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-black transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                      <p className="text-neutral-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <span className="text-[var(--accent)] font-semibold text-sm tracking-widest uppercase">Workflow</span>
                <h2 className="text-4xl md:text-5xl font-bold mt-2 text-gradient">Process</h2>
              </div>
              
              <div className="relative pl-8 border-l border-white/10 space-y-12">
                {[
                  { step: "01", title: "Discover", desc: "Audit product, map risks, define success." },
                  { step: "02", title: "Design", desc: "Flows, prototypes, and testing." },
                  { step: "03", title: "Build", desc: "Robust components, fast & accessible." },
                  { step: "04", title: "Iterate", desc: "Measure, optimize, support." }
                ].map((item, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[41px] w-8 h-8 rounded-full bg-neutral-950 border-2 border-neutral-700 flex items-center justify-center text-xs font-bold text-neutral-500">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                    <p className="text-neutral-500 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[var(--accent)] font-semibold text-sm tracking-widest uppercase">Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-2 text-gradient">Featured Work</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Berwa_shop',
                desc: 'E-commerce storefront with custom product and checkout flows',
                tags: ['React', 'Node.js', 'Stripe'],
                status: 'completed',
                link: '#'
              },
              {
                title: 'DRL Potifolio',
                desc: 'Personal portfolio site showcasing design and front-end work',
                tags: ['React', 'Design'],
                status: 'completed',
                link: '#'
              },
              {
                title: 'Caffecamellia',
                desc: 'Coffee shop site with online ordering and menu management',
                tags: ['Next.js', 'Stripe'],
                status: 'completed',
                link: '#'
              },
              {
                title: 'Spare Park Project',
                desc: 'Parking management app for reservations and payments',
                tags: ['React', 'Express', 'Maps'],
                status: 'completed',
                link: '#'
              },
              {
                title: 'SaaS Management Tool',
                desc: 'Enterprise SaaS platform for team collaboration',
                tags: ['Next.js', 'TypeScript', 'Database'],
                status: 'coming',
                link: '#'
              },
              {
                title: 'AI Chat Application',
                desc: 'AI-powered chat interface with real-time messaging',
                tags: ['React', 'WebSocket', 'AI'],
                status: 'coming',
                link: '#'
              },
              {
                title: 'Content Management',
                desc: 'Headless CMS with rich text editor',
                tags: ['Next.js', 'GraphQL', 'Headless'],
                status: 'coming',
                link: '#'
              }
            ].map((project, index) => (
              <a 
                key={index}
                href={project.link}
                className={`group rounded-2xl border transition-all duration-300 overflow-hidden ${
                  project.status === 'completed'
                    ? 'bg-neutral-900 border-white/10 hover:border-[var(--accent)]/30 hover:bg-neutral-900/80 cursor-pointer'
                    : 'bg-neutral-900/50 border-white/5 cursor-not-allowed opacity-75'
                }`}
              >
                <div className="p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold flex-1">{project.title}</h3>
                    {project.status === 'coming' && (
                      <span className="ml-2 px-3 py-1 bg-orange-500/20 text-orange-400 text-xs font-semibold rounded-full whitespace-nowrap">
                        COMING SOON
                      </span>
                    )}
                  </div>
                  
                  <p className="text-neutral-400 text-sm mb-6 flex-1">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-neutral-300">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.status === 'completed' && (
                    <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-2 text-[var(--accent)] text-sm font-medium group-hover:gap-3 transition-all">
                      View Project
                      <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 to-neutral-900"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-bold mb-6 text-gradient">Let's Build Together</h2>
          <p className="text-neutral-400 text-lg max-w-xl mx-auto mb-12">
            Ready to elevate your product? I'm available for freelance projects and consulting.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:hello@jacques.studio" className="group inline-flex items-center justify-center gap-3 bg-[var(--accent)] text-black font-bold py-5 px-10 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(217,255,0,0.3)]">
              <FaEnvelope />
              hello@jacques.studio
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="flex justify-center gap-6 mt-12">
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/30 transition-all hover:-translate-y-1">
              <FaGithub />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/30 transition-all hover:-translate-y-1">
              <FaLinkedinIn />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white/30 transition-all hover:-translate-y-1">
              <FaTwitter />
            </a>
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="relative border-b border-white/10 bg-neutral-950 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--accent)]/5 to-transparent opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 pb-8 border-b border-white/10">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center text-black font-bold text-lg">
                  J
                </div>
                <span className="font-bold text-xl">Jacques</span>
              </div>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Crafting digital experiences that blend beautiful design with performant engineering.
              </p>
              <div className="flex gap-4 pt-4">
                <a href="#" className="text-neutral-500 hover:text-[var(--accent)] transition-colors">
                  <FaGithub size={20} />
                </a>
                <a href="#" className="text-neutral-500 hover:text-[var(--accent)] transition-colors">
                  <FaLinkedinIn size={20} />
                </a>
                <a href="#" className="text-neutral-500 hover:text-[var(--accent)] transition-colors">
                  <FaTwitter size={20} />
                </a>
                <a href="#" className="text-neutral-500 hover:text-[var(--accent)] transition-colors">
                  <FaDribbble size={20} />
                </a>
                <a href="#" className="text-neutral-500 hover:text-[var(--accent)] transition-colors">
                  <FaInstagram size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
                  <li key={item}>
                    <a 
                      href={`#${item.toLowerCase()}`}
                      className="text-neutral-400 hover:text-[var(--accent)] transition-colors text-sm flex items-center gap-2 group underline underline-offset-4 decoration-white/20 hover:decoration-[var(--accent)]"
                    >
                      <span className="w-1 h-1 rounded-full bg-neutral-600 group-hover:bg-[var(--accent)] transition-colors"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-semibold mb-4">Services</h3>
              <ul className="space-y-3">
                {['UI/UX Design', 'Frontend Dev', 'Design Systems', 'Consulting'].map((item) => (
                  <li key={item}>
                    <a 
                      href="#services"
                      className="text-neutral-400 hover:text-[var(--accent)] transition-colors text-sm flex items-center gap-2 group underline underline-offset-4 decoration-white/20 hover:decoration-[var(--accent)]"
                    >
                      <span className="w-1 h-1 rounded-full bg-neutral-600 group-hover:bg-[var(--accent)] transition-colors"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
              <p className="text-neutral-400 text-sm mb-4">
                Get insights on design and development.
              </p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full bg-neutral-900 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
                <button 
                  type="submit"
                  className="w-full bg-[var(--accent)] cursor-pointer text-black font-semibold py-3 rounded-lg hover:shadow-[0_0_20px_rgba(217,255,0,0.3)] transition-all duration-300 text-sm"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="flex items-center gap-2 text-neutral-500">
              <FaRegCopyright className="text-xs" />
              <span>{currentYear} JacquesDev. All rights reserved.</span>
            </div>
            
            <div className="flex items-center gap-6">
                <a href="#" className="text-neutral-500 hover:text-white transition-colors text-xs underline underline-offset-4 decoration-white/20 hover:decoration-white">
                  Privacy Policy
                </a>
                <a href="#" className="text-neutral-500 hover:text-white transition-colors text-xs underline underline-offset-4 decoration-white/20 hover:decoration-white">
                  Terms of Service
                </a>
                <a href="#" className="text-neutral-500 hover:text-white transition-colors text-xs underline underline-offset-4 decoration-white/20 hover:decoration-white">
                  Cookie Policy
                </a>
            </div>

            <div className="flex items-center gap-2 text-neutral-500">
              <span>Made with</span>
              <FaHeart className="text-red-500/50 hover:text-red-500 transition-colors animate-pulse" />
              <span>in Paris</span>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--accent)] rounded-full blur-[100px] opacity-5"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-5"></div>
        </div>
      </footer>
    </div>
  )
}

export default Portfolio
