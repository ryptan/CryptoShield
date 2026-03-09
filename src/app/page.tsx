import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ApprovalTable, { Approval } from '@/components/ApprovalTable';

// Mock data array for token approvals mapped to the UI
const mockApprovals: Approval[] = [
  {
    id: '1',
    tokenName: 'Tether USD',
    tokenSymbol: 'USDT',
    tokenAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    spenderAddress: '0x1111111254fb6c44bac0bed2854e76f90643097d', // 1inch router
    allowance: 'Unlimited',
  },
  {
    id: '2',
    tokenName: 'USD Coin',
    tokenSymbol: 'USDC',
    tokenAddress: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    spenderAddress: '0x68b3465833fb72a70ecdf485e0e4c7bd8665fc45', // Uniswap V3 router
    allowance: '500.00',
  },
  {
    id: '3',
    tokenName: 'Chainlink',
    tokenSymbol: 'LINK',
    tokenAddress: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    spenderAddress: '0xDEF171Fe48CF0115B1d80b88dc8eAB59176FEe57', // Paraswap router
    allowance: 'Unlimited',
  }
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto flex flex-col">
        <Hero />
        <ApprovalTable approvals={mockApprovals} />
      </main>
    </div>
  );
}
