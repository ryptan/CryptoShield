'use client';

import RevokeButton from './RevokeButton';
import { ShieldCheck } from 'lucide-react';

export type Approval = {
  id: string;
  tokenName: string;
  tokenSymbol: string;
  tokenAddress: `0x${string}`;
  spenderAddress: `0x${string}`;
  allowance: string;
};

export default function ApprovalTable({ approvals }: { approvals: Approval[] }) {
  if (approvals.length === 0) {
    return (
      <div className="w-full max-w-5xl mx-auto mt-8 p-12 rounded-2xl bg-panel border border-panel-border flex flex-col items-center justify-center text-center shadow-xl shadow-black/50">
        <ShieldCheck className="w-16 h-16 text-neon-green mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">Your wallet is safe!</h3>
        <p className="text-zinc-400">No active token approvals found.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-5xl mx-auto mt-8 px-4 pb-20">
      <div className="overflow-hidden rounded-2xl border border-panel-border bg-panel shadow-xl shadow-black/50">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-zinc-400">
            <thead className="bg-zinc-900/50 text-xs uppercase text-zinc-300">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider">Token</th>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider">Spender Contract</th>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider z-10">Allowance</th>
                <th scope="col" className="px-6 py-4 font-medium tracking-wider text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-panel-border">
              {approvals.map((approval) => (
                <tr key={approval.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center text-sm font-bold text-foreground border border-zinc-700 shadow-inner">
                        {approval.tokenSymbol.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground text-base tracking-tight">{approval.tokenSymbol}</div>
                        <div className="text-xs text-zinc-500">{approval.tokenName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-xs">
                    <div className="inline-flex py-1 px-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300">
                      {approval.spenderAddress.slice(0, 6)}...{approval.spenderAddress.slice(-4)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${
                      approval.allowance.toLowerCase() === 'unlimited' 
                        ? 'bg-neon-red-hover/10 text-neon-red-hover border border-neon-red-hover/20' 
                        : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                    }`}>
                      {approval.allowance}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end">
                      <RevokeButton tokenAddress={approval.tokenAddress} spenderAddress={approval.spenderAddress} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
