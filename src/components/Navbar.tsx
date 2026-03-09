'use client';

import { ShieldCheck } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function Navbar() {
  return (
    <nav className="w-full border-b border-panel-border bg-panel/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-8 h-8 text-neon-green" />
          <span className="text-xl font-bold tracking-tight text-foreground">
            CryptoShield
          </span>
        </div>
        <div>
          <ConnectButton />
        </div>
      </div>
    </nav>
  );
}
