
export interface Campaign {
  id: string;
  title: string;
  patientName: string;
  condition: string;
  description: string;
  goalAmount: number;
  raisedAmount: number;
  donorCount: number;
  imageUrl: string;
  daysLeft: number;
  urgency: 'Low' | 'Medium' | 'High';
}

export interface BankAccount {
  accountHolder: string;
  accountNumber: string;
  ifscCode: string;
  upiId: string;
  bankName: string;
  isVerified: boolean;
}

export interface Wallet {
  balance: number;
  totalWithdrawn: number;
  pendingClearance: number;
  bankAccount?: BankAccount;
}
