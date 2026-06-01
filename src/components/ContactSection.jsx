import { motion } from 'framer-motion';

export default function ContactSection({ handleMouseMove }) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">Let's build immersive digital experiences together.</h2>
          <p className="max-w-xl leading-8 text-slate-300">Reach out for VR development, Unity projects, 3D simulations, and interactive application design.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div onMouseMove={handleMouseMove} className="relative glass-panel space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-[0_28px_90px_rgba(0,0,0,0.25)] backdrop-blur-xl cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[6px] hover:scale-[1.01] hover:border-[rgba(255,255,255,0.18)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
            <div className="space-y-1">
              <p className="text-sm uppercase tracking-[0.35em] text-white/50">Email</p>
              <p className="text-lg font-semibold text-white">ajay2002try@gmail.com</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm uppercase tracking-[0.35em] text-white/50">Phone</p>
              <p className="text-lg font-semibold text-white">+91 9360700348</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm uppercase tracking-[0.35em] text-white/50">LinkedIn</p>
              <a href="https://linkedin.com/in/ajay-kumar14" className="text-lg font-semibold text-fuchsia-300 transition hover:text-fuchsia-100">
                linkedin.com/in/ajay-kumar14
              </a>
            </div>
            <a
              href="mailto:ajay2002try@gmail.com"
              className="inline-flex w-full items-center justify-center rounded-full bg-fuchsia-500 px-6 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-fuchsia-400"
            >
              Email Ajay
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}