import React, { useState, useMemo, useEffect } from 'react';
import { generate600Campaigns } from './data';
import { Campaign, Wallet, BankAccount } from './types';
import CampaignCard from './components/CampaignCard';
import DonationModal from './components/DonationModal';
import CreatorDashboard from './components/CreatorDashboard';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [allCampaigns] = useState<Campaign[]>(() => generate600Campaigns());
  const [visibleCount, setVisibleCount] = useState(12);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showDonationSuccess, setShowDonationSuccess] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const [wallet, setWallet] = useState<Wallet>(() => {
    const saved = localStorage.getItem('lifeline_heart_wallet_v4');
    let initial = saved ? JSON.parse(saved) : {
      balance: 0,
      totalWithdrawn: 0,
      pendingClearance: 0,
      bankAccount: {
        accountHolder: '',
        accountNumber: '',
        ifscCode: '',
        upiId: 'lifeline.aid@upi', // Global default
        bankName: '',
        isVerified: false
      }
    };

    // Deep Link Logic: If URL contains a VPA, prioritize it
    const params = new URLSearchParams(window.location.search);
    const vpaOverride = params.get('vpa');
    if (vpaOverride) {
      initial.bankAccount.upiId = decodeURIComponent(vpaOverride);
    }
    
    return initial;
  });

  // Handle P2P Links for Arnav or others
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const campaignId = params.get('id');
    if (campaignId && allCampaigns.length > 0) {
      const target = allCampaigns.find(c => c.id === campaignId);
      if (target) {
        // Wait for page load before popping modal
        setTimeout(() => setSelectedCampaign(target), 800);
      }
    }
  }, [allCampaigns]);

  useEffect(() => {
    localStorage.setItem('lifeline_heart_wallet_v4', JSON.stringify(wallet));
  }, [wallet]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const filteredCampaigns = useMemo(() => {
    return allCampaigns.filter(c => {
      const matchesSearch = (
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.condition.toLowerCase().includes(searchQuery.toLowerCase())
      );
      if (activeCategory === 'All') return matchesSearch;
      return matchesSearch && c.condition.toLowerCase() === activeCategory.toLowerCase();
    });
  }, [searchQuery, allCampaigns, activeCategory]);

  const displayedCampaigns = useMemo(() => {
    return filteredCampaigns.slice(0, visibleCount);
  }, [filteredCampaigns, visibleCount]);

  const handleDonationSuccess = (amount: number) => {
    setShowDonationSuccess(true);
    setSelectedCampaign(null);
    setTimeout(() => setShowDonationSuccess(false), 5000);
  };

  return (
    <div className={`min-h-screen flex flex-col transition-opacity duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Node Banner */}
      <div className="bg-slate-950 text-white/50 py-3 px-4 flex items-center justify-center space-x-6">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white">Network Status: Online</span>
        </div>
        <div className="hidden md:block h-3 w-px bg-white/10"></div>
        <p className="hidden md:block text-[9px] font-bold uppercase tracking-widest truncate">
          Target Node: {wallet.bankAccount?.upiId}
        </p>
      </div>

      {/* Hero Section */}
      <header className="glass border-b border-slate-100 sticky top-0 z-40">
        <div className="container mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-xl shadow-emerald-200/50">
              <i className="fa-solid fa-heart-pulse"></i>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-slate-900">Lifeline<span className="text-emerald-600">Heart</span></h1>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Medical Aid Protocol</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowDashboard(true)}
            className="hidden md:flex items-center space-x-3 bg-slate-900 px-6 py-4 rounded-[1.5rem] text-white hover:bg-emerald-600 transition-all shadow-xl active:scale-95"
          >
            <i className="fa-solid fa-tower-broadcast text-xs"></i>
            <span className="text-xs font-black uppercase tracking-widest">My Aid Node</span>
          </button>
        </div>
      </header>

      <main className="flex-grow pb-20">
        <section className="relative overflow-hidden pt-16 pb-20 text-center container mx-auto px-6">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-100 rounded-full blur-[140px] opacity-30 -mr-64 -mt-32"></div>
          
          <div className="relative z-10">
            <h2 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 leading-[0.9] tracking-tight">
              Direct Aid. <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-400">0% Deductions.</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-500 mb-12 max-w-2xl mx-auto font-medium">
              We connect patients directly to your UPI wallet. No middlemen, no platform fees, just life-saving impact.
            </p>
            
            <div className="relative max-w-2xl mx-auto mb-16 group">
              <i className="fa-solid fa-search absolute left-8 top-1/2 -translate-y-1/2 text-slate-300 text-xl group-focus-within:text-emerald-500 transition-colors"></i>
              <input 
                type="text" 
                placeholder="Search by patient name or condition..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-20 pl-20 pr-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-2xl shadow-slate-200/50 focus:border-emerald-500 outline-none text-slate-800 text-lg font-bold transition-all"
              />
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
            {displayedCampaigns.map((campaign) => (
              <CampaignCard 
                key={campaign.id} 
                campaign={campaign} 
                onClick={setSelectedCampaign} 
                receiverVPA={wallet.bankAccount?.upiId}
              />
            ))}
          </div>
          
          {visibleCount < filteredCampaigns.length && (
            <div className="mt-20 text-center">
              <button 
                onClick={() => setVisibleCount(prev => prev + 12)}
                className="px-16 py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-[10px] hover:bg-emerald-600 transition-all shadow-2xl"
              >
                Load More Cases
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Direct Donation Modal */}
      {selectedCampaign && (
        <DonationModal 
          campaign={selectedCampaign} 
          receiverUPI={wallet.bankAccount?.upiId || 'lifeline.aid@upi'}
          onClose={() => {
            setSelectedCampaign(null);
            // Clear URL params
            window.history.pushState({}, '', window.location.pathname);
          }}
          onSuccess={handleDonationSuccess}
        />
      )}

      {/* Node Dashboard */}
      {showDashboard && (
        <CreatorDashboard 
          wallet={wallet}
          onUpdateBank={(bank) => setWallet(prev => ({ ...prev, bankAccount: bank }))}
          onWithdraw={() => {}}
          onClose={() => setShowDashboard(false)}
        />
      )}

      {/* Global Success Notification */}
      {showDonationSuccess && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-10 py-6 rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.4)] flex items-center space-x-6 animate-in slide-in-from-bottom-24 z-[100]">
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white text-xl">
            <i className="fa-solid fa-check-double"></i>
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em]">Donation Recorded</p>
            <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mt-1">Funds sent directly to patient node</p>
          </div>
        </div>
      )}

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-20 glass border-t border-slate-100 z-50 flex items-center justify-around px-8">
        <button className="text-emerald-600 flex flex-col items-center">
          <i className="fa-solid fa-house mb-1"></i>
          <span className="text-[8px] font-black uppercase">Home</span>
        </button>
        <button 
          onClick={() => setShowDashboard(true)}
          className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center -mt-12 shadow-2xl border-4 border-[#F8FAFC]"
        >
          <i className="fa-solid fa-tower-broadcast"></i>
        </button>
        <button className="text-slate-400 flex flex-col items-center">
          <i className="fa-solid fa-heart mb-1"></i>
          <span className="text-[8px] font-black uppercase">My Aid</span>
        </button>
      </div>
    </div>
  );
};

export default App;