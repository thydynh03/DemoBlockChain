export const ViewState = {
  INTRO: 'INTRO',
  BEFORE: 'BEFORE',
  AFTER: 'AFTER'
} as const;

export type ViewState = (typeof ViewState)[keyof typeof ViewState];

export const DemoMode = {
  SIMULATION: 'SIMULATION',
  REAL: 'REAL'
} as const;

export type DemoMode = (typeof DemoMode)[keyof typeof DemoMode];

export type NetworkType = 'LOCALHOST' | 'SEPOLIA';

export interface FeedbackItem {
  id: number;
  content: string;
  timestamp: string;
}

export interface ChainItem {
  id: number;
  content: string;
  sender: string;
  hash: string;
  blockNumber: number;
  timestamp: number;
}

// IMPORTANT: After deploying your contract to Sepolia, paste the address here
// Example: export const CONTRACT_ADDRESS_SEPOLIA = "0x1234567890abcdef1234567890abcdef12345678";
export const CONTRACT_ADDRESS_SEPOLIA = ""; // ⬅️ PASTE YOUR DEPLOYED CONTRACT ADDRESS HERE
