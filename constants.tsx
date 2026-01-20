
import { Campaign } from './types';

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    title: 'Support Elena\'s Fight Against Leukemia',
    patientName: 'Elena Gilbert',
    condition: 'Acute Lymphoblastic Leukemia',
    description: 'Elena is a bright 7-year-old who loves painting. She needs urgent bone marrow transplant surgery to survive.',
    goalAmount: 1500000,
    raisedAmount: 850000,
    donorCount: 245,
    imageUrl: 'https://picsum.photos/seed/elena/800/600',
    daysLeft: 12,
    urgency: 'High'
  },
  {
    id: '2',
    title: 'Help Samuel Walk Again',
    patientName: 'Samuel Thompson',
    condition: 'Spinal Cord Injury',
    description: 'Following a tragic accident, Samuel requires advanced robotic rehabilitation therapy which is not covered by insurance.',
    goalAmount: 500000,
    raisedAmount: 150000,
    donorCount: 89,
    imageUrl: 'https://picsum.photos/seed/sam/800/600',
    daysLeft: 25,
    urgency: 'Medium'
  },
  {
    id: '3',
    title: 'Heart Surgery for Baby Aria',
    patientName: 'Aria Rodriguez',
    condition: 'Congenital Heart Defect',
    description: 'Baby Aria was born with a complex heart condition. Every day counts as we wait for her corrective surgery.',
    goalAmount: 2500000,
    raisedAmount: 1800000,
    donorCount: 612,
    imageUrl: 'https://picsum.photos/seed/aria/800/600',
    daysLeft: 5,
    urgency: 'High'
  },
  {
    id: '4',
    title: 'Prosthetic Care for Veteran Jack',
    patientName: 'Jack Mason',
    condition: 'Amputation Recovery',
    description: 'Jack lost his leg while serving. We are raising funds for a high-tech prosthetic leg to help him regain his mobility.',
    goalAmount: 350000,
    raisedAmount: 220000,
    donorCount: 156,
    imageUrl: 'https://picsum.photos/seed/jack/800/600',
    daysLeft: 18,
    urgency: 'Medium'
  }
];
