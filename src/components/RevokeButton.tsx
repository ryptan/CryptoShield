'use client';

import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { ShieldX, Loader2, Check } from 'lucide-react';

// Minimal ERC20 ABI for approve
const erc20Abi = [
  {
    "type": "function",
    "name": "approve",
    "inputs": [
      { "name": "spender", "type": "address" },
      { "name": "amount", "type": "uint256" }
    ],
    "outputs": [{ "name": "", "type": "bool" }],
    "stateMutability": "nonpayable"
  }
] as const;

interface RevokeButtonProps {
  tokenAddress: `0x${string}`;
  spenderAddress: `0x${string}`;
}

export default function RevokeButton({ tokenAddress, spenderAddress }: RevokeButtonProps) {
  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ hash });

  const handleRevoke = () => {
    writeContract({
      address: tokenAddress,
      abi: erc20Abi,
      functionName: 'approve',
      args: [spenderAddress, BigInt(0)], // Revoking sets allowance to 0
    });
  };

  if (isConfirmed) {
    return (
      <button disabled className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-neon-green/10 text-neon-green font-medium transition-colors border border-neon-green/20 w-36">
        <Check className="w-4 h-4" />
        Revoked
      </button>
    );
  }

  return (
    <button
      onClick={handleRevoke}
      disabled={isPending || isConfirming}
      className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all w-36 ${
        isPending || isConfirming 
          ? 'bg-panel-border text-zinc-400 cursor-not-allowed'
          : 'bg-neon-red-hover/10 text-neon-red-hover hover:bg-neon-red hover:text-white border border-neon-red-hover/20 hover:border-neon-red'
      }`}
    >
      {isPending || isConfirming ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldX className="w-4 h-4" />}
      {isPending ? 'Confirming...' : isConfirming ? 'Waiting...' : 'Revoke'}
    </button>
  );
}
