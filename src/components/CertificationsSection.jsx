export default function CertificationsSection({ handleMouseMove }) {
  return (
    <div className="mx-auto w-full max-w-[110rem]">
      <div className="mb-12 max-w-3xl">
        <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">Certifications</h2>
      </div>
      <div onMouseMove={handleMouseMove} className="relative z-10 glass-panel flex flex-col justify-center rounded-[32px] border border-white/10 bg-[#0f0f14]/55 p-10 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-[30px] cursor-pointer transition-all duration-300 ease-in-out will-change-transform hover:-translate-y-[6px] hover:scale-[1.01] hover:border-[rgba(255,255,255,0.18)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.25)]">
        <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
          <ul className="space-y-4 text-slate-300">
            <li>– NPTEL – Introduction to Industry 4.0 and Industrial Internet of Things</li>
            <li>– NPTEL – Cloud Computing</li>
            <li>– NPTEL – Privacy and Security in Online Social Media</li>
          </ul>
          <ul className="space-y-4 text-slate-300">
          </ul>
        </div>
      </div>
    </div>
  );
}