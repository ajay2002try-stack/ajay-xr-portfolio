import { Suspense, useMemo, useEffect, useState, useCallback, lazy, memo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, Html } from '@react-three/drei';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { RingScene } from './components/RingScene';
import { ParticleBackground } from './components/ParticleBackground';

const projects = [
  {
    title: 'POV – Vision Impairment VR Experience',
    description:
      'An immersive Virtual Reality application designed to simulate various visual impairments and help users understand how people with vision disabilities perceive the world. The project focuses on awareness, empathy, accessibility, and realistic VR interaction.',
    tag: 'VR Experience',
    tech: 'Unity • VR Development • 3D Design',
    role: 'Lead Developer',
  },
  {
    title: 'STEM Educational VR Experience',
    description:
      'Developed educational Virtual Reality content during internship work to help students understand scientific concepts through immersive learning. Designed interactive environments, educational scenarios, and engaging user interactions.',
    tag: 'Educational VR',
    tech: 'Unity • VR • Animation',
    role: 'Unity Developer Intern',
  },
  {
    title: 'Cybersecurity Firewall Visualization',
    description:
      'Created an interactive Unity-based visualization demonstrating firewall packet filtering in a computer network. Simulated malware packets, secure packets, routers, and firewall behavior using 3D models and animations.',
    tag: 'Visualization',
    tech: 'Unity • Blender • Networking',
    role: 'Developer',
  },
  {
    title: 'Interactive 3D Simulation Environment',
    description:
      'Designed and optimized real-time 3D environments featuring animations, interactions, and immersive visual experiences using Unity and Blender.',
    tag: '3D Simulation',
    tech: 'Unity • Blender • 3D Modeling',
    role: '3D Developer',
  }
];

const VideoSection = lazy(() => import('./components/VideoSection'));
const CertificationsSection = lazy(() => import('./components/CertificationsSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

const ProjectCard = memo(({ project, handleMouseMove }) => (
  <article
    onMouseMove={handleMouseMove}
    className="group relative glass-panel flex h-full flex-col overflow-hidden rounded-[24px] sm:rounded-[32px] border border-white/10 bg-[#0f0f14]/55 p-5 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-[30px] cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[8px] hover:scale-[1.02] hover:border-[rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.08),0_30px_80px_rgba(0,0,0,0.3)]"
  >
    <div className="mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
      <span className="rounded-full bg-fuchsia-500/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-fuchsia-300">
        {project.tag}
      </span>
      <span className="text-sm sm:text-base text-slate-400">{project.tech}</span>
    </div>
    <h3 className="text-2xl sm:text-3xl font-semibold leading-snug text-white transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">{project.title}</h3>
    <p className="mt-4 sm:mt-5 flex-1 text-base leading-relaxed sm:text-lg sm:leading-8 text-slate-300">{project.description}</p>
    <div className="mt-6 sm:mt-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4 text-sm sm:text-base font-medium text-slate-400">
      <span>{project.role}</span>
      <span className="text-fuchsia-300 transition-all duration-300 group-hover:text-fuchsia-100 group-hover:drop-shadow-[0_0_12px_rgba(240,171,252,0.6)]">{project.action}</span>
    </div>
  </article>
));

const MemoizedRingScene = memo(RingScene);

export default function App() {
  const { scrollYProgress } = useScroll();
  
  // 3. Smooth scroll-based motion using rAF spring interpolation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const ringRotation = useTransform(smoothProgress, [0, 1], [0, Math.PI * 1.6]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.45], [1, 0.8]);

  const handleMouseMove = useCallback((e) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    requestAnimationFrame(() => {
      target.style.setProperty('--mouse-x', `${x}px`);
      target.style.setProperty('--mouse-y', `${y}px`);
    });
  }, []);

  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2500);

    const removeTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            requestAnimationFrame(() => {
              entry.target.classList.add('reveal-visible');
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const sections = document.querySelectorAll('.reveal-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#020204] text-white">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
        }
        .glass-panel::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: radial-gradient(
            800px circle at var(--mouse-x, 0px) var(--mouse-y, 0px),
            rgba(255, 255, 255, 0.06),
            transparent 40%
          );
          opacity: 0;
          transition: opacity 0.5s ease;
          pointer-events: none;
        }
        .glass-panel:hover::before {
          opacity: 1;
        }
        @media (hover: none) and (pointer: coarse) {
          .glass-panel::before {
            display: none;
          }
        }
        .glass-panel {
          transform: translateZ(0);
          will-change: transform, backdrop-filter;
        }
        .reveal-section {
          opacity: 0;
          transform: translateY(30px) translateZ(0);
          transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }
        .reveal-section.reveal-visible {
          opacity: 1;
          transform: translateY(0) translateZ(0);
        }
        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-slow-spin {
          animation: slow-spin 8s linear infinite;
        }
        @keyframes premium-fade-in {
          from { opacity: 0; filter: blur(10px); transform: translateY(20px); }
          to { opacity: 1; filter: blur(0); transform: translateY(0); }
        }
        .animate-premium-fade {
          animation: premium-fade-in 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .premium-glow {
          text-shadow: 0 0 30px rgba(255, 255, 255, 0.4);
        }
      `}</style>

      {isLoading && (
        <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020204] transition-opacity duration-1000 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
            <div className="h-[50vw] w-[50vw] max-h-[600px] max-w-[600px] animate-slow-spin rounded-full border-y border-white"></div>
            <div className="absolute h-[40vw] w-[40vw] max-h-[480px] max-w-[480px] animate-[slow-spin_12s_linear_infinite_reverse] rounded-full border-x border-white"></div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center justify-center animate-premium-fade">
            <h1 className="premium-glow mb-8 text-center text-4xl font-semibold tracking-[0.2em] text-white sm:text-5xl lg:text-6xl">
              AJAY KUMAR
            </h1>
            <div className="flex flex-col items-center gap-3 text-center text-sm uppercase tracking-[0.3em] text-white/50 sm:text-base">
              <span>XR Developer</span>
              <span>Unity Developer</span>
              <span>Immersive Experience Designer</span>
            </div>
          </div>
        </div>
      )}

      <ParticleBackground />
      <div className="pointer-events-none fixed inset-0 z-0">
        <Canvas 
          frameloop="always" 
          shadows 
          dpr={isMobile ? 1 : [1, 1.5]} 
          gl={{ powerPreference: 'high-performance', antialias: true, stencil: false }} 
          camera={{ position: [0, 0, 4], fov: 32 }}
          performance={{ min: 0.5 }}
        >
          <ambientLight intensity={0.32} />
          <spotLight
            position={[5, 6, 3]}
            angle={0.18}
            penumbra={1}
            intensity={2.6}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-4, 2, -3]} intensity={1.1} color="#fd5cff" />
          <pointLight position={[3, 1, -5]} intensity={1.3} color="#54f7ff" />
          <Suspense fallback={<Html center className="text-white text-lg">Initializing XR Environment...</Html>}>
            <group scale={isMobile ? 0.88 : 1} position={[0, 0, isMobile ? -1 : 0]}>
              <MemoizedRingScene yRotation={ringRotation} />
              <ContactShadows
                rotation={[Math.PI / 2, 0, 0]}
                position={[0, -1.25, 0]}
                opacity={0.45}
                width={6}
                height={4}
                blur={2}
                far={4}
                resolution={256}
                frames={1}
              />
            </group>
            <Environment preset="city" background={false} blur={0.9} />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10">
        <section className="relative min-h-screen px-4 py-10 sm:px-10 lg:px-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_28%)] opacity-50" />

          {/* Large Background Text */}
          <div className="absolute top-12 left-0 w-full max-w-full px-4 sm:top-16 sm:px-10 lg:top-20 lg:px-16 pointer-events-none select-none z-0 transform-gpu will-change-transform" aria-hidden="true">
            <div className="text-[14.5vw] sm:text-[17vw] lg:text-[14vw] font-black uppercase text-white leading-none tracking-tighter whitespace-nowrap text-left">
              HI, I'M AJAY
            </div>
          </div>

          <div className="relative flex h-full max-w-7xl flex-col justify-start pt-28 sm:pt-72 lg:pt-96 gap-5 sm:gap-10">
            <motion.div
              style={{ opacity: heroOpacity }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative z-10 flex max-w-3xl flex-col items-start text-left"
            >
              <h1 className="text-[11.5vw] leading-[1.1] sm:text-6xl lg:text-7xl sm:leading-tight font-semibold tracking-[-0.045em] text-white">
                XR Developer<br />
                Unity Developer<br />
                3D Artist
              </h1>
              <p className="mt-5 sm:mt-6 max-w-xl text-base leading-relaxed sm:text-xl sm:leading-8 text-slate-300">
                Creating interactive VR applications, educational simulations, and 3D experiences using Unity, Blender, and modern development tools.
              </p>
              <div className="mt-8 sm:mt-10 flex flex-col items-start gap-3 sm:gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 sm:px-8 sm:py-4 text-sm font-semibold text-slate-950 shadow-[0_28px_90px_rgba(255,255,255,0.16)] transition duration-300 hover:-translate-y-0.5"
                >
                  View projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 sm:px-8 sm:py-4 text-sm font-semibold text-white/90 transition duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  Contact me
                </a>
                <a
                  href="/resume/Ajay_Kumar_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 sm:px-8 sm:py-4 text-sm font-semibold text-white/90 transition duration-300 hover:border-white/30 hover:bg-white/10"
                >
                  <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Resume
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="reveal-section relative px-4 py-16 sm:px-10 sm:py-24 lg:px-16">
          <div className="mx-auto w-full max-w-[110rem]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="relative z-20 mb-12 max-w-3xl"
            >
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">About Me</h2>
            </motion.div>
            <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">
                <div onMouseMove={handleMouseMove} className="relative z-10 glass-panel flex h-full flex-col justify-center rounded-[24px] sm:rounded-[32px] border border-white/10 bg-[#0f0f14]/55 p-5 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-[30px] cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[6px] hover:scale-[1.01] hover:border-[rgba(255,255,255,0.18)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
                <div className="relative z-20 space-y-4 sm:space-y-6 text-base leading-relaxed sm:text-lg sm:leading-8 text-white">
                  <p>
                    I am an MCA student and aspiring XR Developer with hands-on experience in Unity development, immersive simulations, virtual reality applications, and interactive system design. My expertise includes creating VR experiences, educational simulations, 3D environments, and optimized real-time applications.
                  </p>
                  <p>
                    Through academic projects and industry experience, I have developed strong skills in Unity, VR interaction systems, 3D asset integration, animation workflows, and performance optimization. I enjoy solving complex technical challenges and transforming innovative ideas into engaging digital experiences.
                  </p>
                  <p>
                    My goal is to contribute to the future of immersive technology by building impactful XR applications that combine creativity, usability, and cutting-edge technology.
                  </p>
                </div>
                </div>
                <div onMouseMove={handleMouseMove} className="relative z-10 glass-panel flex h-full flex-col rounded-[24px] sm:rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0f0f14]/60 to-[#0f0f14]/20 p-5 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.3)] backdrop-blur-[30px] cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[6px] hover:scale-[1.01] hover:border-[rgba(255,255,255,0.18)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
                <div className="relative z-20 grid h-full w-full flex-1 gap-3 sm:gap-6 sm:grid-cols-2">
                  <div className="flex h-full w-full flex-col justify-center rounded-[20px] sm:rounded-3xl bg-black/20 p-4 sm:p-6">
                    <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-white/70">Programming</p>
                    <p className="mt-1.5 sm:mt-3 text-[15px] sm:text-lg font-semibold text-white">Java, C++, C#, JavaScript</p>
                  </div>
                  <div className="flex h-full w-full flex-col justify-center rounded-[20px] sm:rounded-3xl bg-black/20 p-4 sm:p-6">
                    <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-white/70">Development</p>
                    <p className="mt-1.5 sm:mt-3 text-[15px] sm:text-lg font-semibold text-white">Unity, VR, Interactive Applications</p>
                  </div>
                  <div className="flex h-full w-full flex-col justify-center rounded-[20px] sm:rounded-3xl bg-black/20 p-4 sm:p-6">
                    <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-white/70">3D Tools</p>
                    <p className="mt-1.5 sm:mt-3 text-[15px] sm:text-lg font-semibold text-white">Blender, Modeling, Animation, Optimization</p>
                  </div>
                  <div className="flex h-full w-full flex-col justify-center rounded-[20px] sm:rounded-3xl bg-black/20 p-4 sm:p-6">
                    <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-white/70">Web</p>
                    <p className="mt-1.5 sm:mt-3 text-[15px] sm:text-lg font-semibold text-white">HTML, MERN Stack</p>
                  </div>
                </div>
                </div>
            </div>
          </div>
        </section>

        <section id="projects" className="reveal-section relative px-4 py-16 sm:px-10 sm:py-24 lg:px-16">
          <div className="mx-auto w-full max-w-[110rem]">
            <div className="mb-8 sm:mb-12 flex flex-col gap-4 sm:gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 sm:mb-6 text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.03em] text-white">Projects</p>
                <h2 className="mb-2 sm:mb-6 text-lg sm:text-5xl uppercase tracking-[0.2em] text-white">Selected immersive VR and 3D experiences</h2>
              </div>
            </div>
            <div className="grid items-stretch gap-4 sm:gap-8 md:grid-cols-2 lg:gap-10">
              {projects.map((project) => (
                <ProjectCard key={project.title} project={project} handleMouseMove={handleMouseMove} />
              ))}
            </div>
          </div>
        </section>

        <section id="video-showcase" className="reveal-section relative px-4 py-16 sm:px-10 sm:py-24 lg:px-16">
          <Suspense fallback={<div className="min-h-[50vh] w-full" />}>
            <VideoSection handleMouseMove={handleMouseMove} />
          </Suspense>

          <div className="mx-auto mt-10 sm:mt-16 w-full max-w-[110rem]">
            <div onMouseMove={handleMouseMove} className="relative z-10 glass-panel rounded-[24px] sm:rounded-[32px] border border-white/10 bg-[#0f0f14]/55 p-5 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-[30px] transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[6px] hover:scale-[1.01] hover:border-[rgba(255,255,255,0.18)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
              <h2 className="mb-6 sm:mb-10 text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">Project Details</h2>
              
              <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Left Column */}
                <div className="space-y-8 sm:space-y-10">
                  <div>
                    <p className="mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50">Project Overview</p>
                    <p className="text-base leading-relaxed sm:text-lg sm:leading-8 text-slate-300">
                      POV Vision Impairment VR Experience is an immersive Virtual Reality application developed in Unity to help users understand how people with different visual impairments perceive the world. The experience simulates real-world vision conditions through interactive environments and educational VR interactions.
                    </p>
                  </div>
                  
                  <div>
                    <p className="mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50">Key Features</p>
                    <ul className="space-y-2 sm:space-y-3 text-base sm:text-lg text-slate-300">
                      <li>• Short Sight (Myopia) Simulation</li>
                      <li>• Long Sight (Hyperopia) Simulation</li>
                      <li>• Glaucoma Simulation</li>
                      <li>• Colour Blindness Simulation</li>
                      <li>• Interactive Educational Experience</li>
                      <li>• Real-Time Visual Effect Switching</li>
                      <li>• Immersive First-Person VR Perspective</li>
                    </ul>
                  </div>

                  <div>
                    <p className="mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50">Project Impact</p>
                    <p className="text-base leading-relaxed sm:text-lg sm:leading-8 text-slate-300">
                      This project promotes awareness and understanding of visual impairments through immersive Virtual Reality technology, helping users experience how different eye conditions affect everyday vision.
                    </p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-8 sm:space-y-10">
                  <div>
                    <p className="mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50">My Role</p>
                    <ul className="space-y-2 sm:space-y-3 text-base sm:text-lg text-slate-300">
                      <li>• Unity VR Developer</li>
                      <li>• XR Interaction Implementation</li>
                      <li>• Visual Effect Development</li>
                      <li>• Environment Integration</li>
                      <li>• Performance Optimization</li>
                      <li>• User Experience Design</li>
                    </ul>
                  </div>

                  <div>
                    <p className="mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50">Technologies Used</p>
                    <ul className="space-y-2 sm:space-y-3 text-base sm:text-lg text-slate-300">
                      <li>• Unity 3D</li>
                      <li>• C#</li>
                      <li>• XR Interaction Toolkit</li>
                      <li>• Blender</li>
                      <li>• VR Development Tools</li>
                      <li>• Post Processing Effects</li>
                    </ul>
                  </div>

                  <div>
                    <p className="mb-2 sm:mb-3 text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50">Challenges Solved</p>
                    <ul className="space-y-2 sm:space-y-3 text-base sm:text-lg text-slate-300">
                      <li>• Created realistic vision impairment simulations</li>
                      <li>• Optimized performance for smooth VR interaction</li>
                      <li>• Designed intuitive educational navigation</li>
                      <li>• Balanced realism with accessibility</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="reveal-section relative px-4 py-16 sm:px-10 sm:py-24 lg:px-16">
          <div className="mx-auto w-full max-w-[110rem]">
            <div className="mb-8 sm:mb-12 max-w-3xl">
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-white">Professional Experience</h2>
            </div>
            <div className="space-y-6 sm:space-y-8">
              <div onMouseMove={handleMouseMove} className="relative z-10 glass-panel rounded-[24px] sm:rounded-[32px] border border-white/10 bg-[#0f0f14]/55 p-5 sm:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-[30px] cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[6px] hover:scale-[1.01] hover:border-[rgba(255,255,255,0.18)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
                <div className="mb-5 sm:mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50">SASTRA Technology Business Incubator (FIRST TBI)</p>
                    <h3 className="mt-1 sm:mt-2 text-xl sm:text-2xl font-semibold text-white">Unity Developer Intern</h3>
                  </div>
                </div>
                <ul className="grid grid-cols-1 items-start gap-x-8 gap-y-3 sm:gap-y-4 sm:grid-cols-2 text-[15px] leading-relaxed sm:text-base sm:leading-normal text-slate-300">
                  <li>– Developed STEM-based educational VR content.</li>
                  <li>– Implemented animations and cinematic sequences.</li>
                  <li>– Built immersive learning environments.</li>
                  <li>– Developed interactive VR learning experiences.</li>
                  <li>– Created and optimized 3D assets.</li>
                  <li>– Worked with Unity Timeline and scripting systems.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="certifications" className="reveal-section relative px-4 py-16 sm:px-10 sm:py-24 lg:px-16">
          <Suspense fallback={<div className="min-h-[30vh] w-full" />}>
            <CertificationsSection handleMouseMove={handleMouseMove} />
          </Suspense>
        </section>

        <section id="contact" className="reveal-section relative px-4 py-16 sm:px-10 sm:py-24 lg:px-16">
          <Suspense fallback={<div className="min-h-[40vh] w-full" />}>
            <ContactSection handleMouseMove={handleMouseMove} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
