
import { Campaign } from './types';

const medicalImages = [
  'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=800&auto=format&fit=crop', // Hospital corridor
  'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop', // Surgeon
  'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=800&auto=format&fit=crop', // Medical equipment
  'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop', // Nurse/Care
  'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=800&auto=format&fit=crop', // Pediatric care
  'https://images.unsplash.com/photo-1505751172107-59d00473465d?q=80&w=800&auto=format&fit=crop', // Surgery room
  'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&auto=format&fit=crop', // Advanced equipment
  'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop', // Patient recovery
];

const conditions = [
  { name: 'Leukemia Treatment', cat: 'Cancer', goal: [1000000, 2500000], urgent: 'High' },
  { name: 'Open Heart Surgery', cat: 'Surgery', goal: [800000, 1500000], urgent: 'High' },
  { name: 'Kidney Transplant', cat: 'Chronic', goal: [1200000, 2000000], urgent: 'High' },
  { name: 'Spinal Rehabilitation', cat: 'Accident', goal: [300000, 700000], urgent: 'Medium' },
  { name: 'NICU Care', cat: 'Pediatric', goal: [500000, 1200000], urgent: 'High' },
  { name: 'Chemotherapy Cycles', cat: 'Cancer', goal: [400000, 900000], urgent: 'Medium' },
  { name: 'Brain Tumor Surgery', cat: 'Surgery', goal: [1500000, 3000000], urgent: 'High' },
  { name: 'Liver Cirrhosis Treatment', cat: 'Chronic', goal: [1000000, 1800000], urgent: 'Medium' },
  { name: 'Emergency Trauma Care', cat: 'Accident', goal: [200000, 500000], urgent: 'High' },
  { name: 'Bone Marrow Transplant', cat: 'Cancer', goal: [2000000, 4500000], urgent: 'High' },
];

const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Arav', 'Aryan', 'Ishaan', 'Ananya', 'Diya', 'Ishani', 'Myra', 'Aavya', 'Saanvi', 'Kiara', 'Zoya', 'Navya', 'Avni'];
const lastNames = ['Sharma', 'Verma', 'Gupta', 'Malhotra', 'Mehta', 'Singh', 'Patel', 'Reddy', 'Bose', 'Chatterjee', 'Iyer', 'Nair', 'Deshmukh', 'Kulkarni', 'Joshi', 'Aggarwal'];
const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Lucknow'];

export const generate600Campaigns = (): Campaign[] => {
  const campaigns: Campaign[] = [];
  
  // Featured Case: Arnav
  campaigns.push({
    id: 'arnav-featured',
    title: 'EMERGENCY: Save 4-year old Arnav - Lifeline Heart Priority Case',
    patientName: 'Arnav Singh',
    condition: 'Pediatric',
    description: 'Arnav was born with a critical hole in his heart (VSD). His condition has reached a crisis point. This campaign is hosted on Lifeline Heart to ensure every rupee donated reaches his parents directly via UPI with zero platform fees. Help him receive immediate corrective open-heart surgery at AIIMS Delhi.',
    goalAmount: 850000,
    raisedAmount: 242000,
    donorCount: 156,
    imageUrl: 'https://images.unsplash.com/photo-1516613902399-5637207261a7?q=80&w=800&auto=format&fit=crop',
    daysLeft: 3,
    urgency: 'High'
  });

  for (let i = 1; i <= 600; i++) {
    const condition = conditions[i % conditions.length];
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[(i + 5) % lastNames.length];
    const city = cities[i % cities.length];
    const goal = Math.floor(Math.random() * (condition.goal[1] - condition.goal[0]) + condition.goal[0]);
    
    // Every 10th campaign is fully funded to test the filter
    const isFunded = i % 10 === 0;
    const raised = isFunded ? goal + Math.floor(Math.random() * 5000) : Math.floor(Math.random() * (goal * 0.95));
    
    const imageIndex = i % medicalImages.length;

    campaigns.push({
      id: `case-${i}`,
      title: `${condition.name} for ${firstName} in ${city}`,
      patientName: `${firstName} ${lastName}`,
      condition: condition.cat,
      description: `Support ${firstName}'s medical journey via Lifeline Heart. We facilitate direct P2P aid to bypass traditional banking delays and fees.`,
      goalAmount: goal,
      raisedAmount: raised,
      donorCount: Math.floor(raised / (100 + Math.random() * 2000)) + (isFunded ? 50 : 0),
      imageUrl: medicalImages[imageIndex],
      daysLeft: isFunded ? 0 : Math.floor(Math.random() * 30) + 2,
      urgency: condition.urgent as 'High' | 'Medium' | 'Low'
    });
  }
  
  return campaigns;
};
