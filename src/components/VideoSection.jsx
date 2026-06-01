import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function VideoSection({ handleMouseMove }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoElement.play().catch(() => {});
        } else {
          videoElement.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(videoElement);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <div onMouseMove={handleMouseMove} className="relative z-10 glass-panel overflow-hidden rounded-[32px] border border-white/10 bg-[#0f0f14]/55 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-[30px] sm:p-10 cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[6px] hover:scale-[1.01] hover:border-[rgba(255,255,255,0.18)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">POV Vision Impairment VR Experience</h2>
            <p className="mt-4 text-lg text-slate-300">Demonstration of the immersive VR application developed in Unity.</p>
          </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black/50">
            <video
              ref={videoRef}
              preload="metadata"
              muted
              loop
              playsInline
              controls
              className="h-full w-full object-cover"
            >
              <source src="/video/pov-demo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </motion.div>
    </div>
  );
}