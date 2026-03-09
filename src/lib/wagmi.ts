import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, arbitrum } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'CryptoShield',
  projectId: 'YOUR_PROJECT_ID', // Replaced with dummy value for mock
  chains: [mainnet, arbitrum],
  ssr: true, // If your dApp uses server side rendering (SSR)
});
