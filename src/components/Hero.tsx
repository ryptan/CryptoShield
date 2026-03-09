export default function Hero() {
  return (
    <section className="py-20 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-neon-green/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-green/10 text-neon-green text-sm font-medium mb-6 relative z-10 border border-neon-green/20">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
        </span>
        Systems Operational
      </div>
      
      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-foreground to-zinc-500 relative z-10">
        Protect Your Funds
      </h1>
      
      <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 relative z-10">
        Scan your wallet and revoke unlimited token approvals instantly. Don&apos;t let malicious or compromised dApps drain your assets.
      </p>
    </section>
  );
}
