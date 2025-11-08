

// // src/components/Desktop/StakingPage/StakingPage.jsx

// import React, { useState, useRef, useEffect } from 'react';

// // Icons, Logo, aur doosre components import karein (Paths theek kar diye gaye hain)
// import {
//     HeaderLogo, FaChevronDown, FaDiscord, FaGithub, FaTwitter, FaYoutube, FaLinkedin, FaMedium, FaTelegramPlane, FaPaperPlane,
//     BsDiamondFill, RiZoomInLine, RiRepeatLine, TbBrandMastodon, BiCube
// } from './icons';
// import ActiveStakes from './ActiveStakes/ActiveStakes';
// import WalletModal from './WalletModal/WalletModal';
// import BlockchainSwitcher from './WalletModal/BlockchainSwitcher';
// import StakeModal from './StakeModal/StakeModal';
// import TransactionModal from './TransactionModal/TransactionModal';

// // Address ko chota karne wala helper function
// const formatAddress = (address) => {
//     if (!address || address.length < 10) return address;
//     return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
// };

// // Header Component
// const Header = ({ onWalletClick, isConnected, walletAddress }) => {
//     const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
//     const switcherRef = useRef(null);

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (switcherRef.current && !switcherRef.current.contains(event.target)) {
//                 setIsSwitcherOpen(false);
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => {
//             document.removeEventListener('mousedown', handleClickOutside);
//         };
//     }, []);

//     return (
//         <header className="bg-[#10121a] py-5 px-6 md:px-12">
//             <div className="container mx-auto flex justify-between items-center">
//                 <HeaderLogo />
//                 <div className="hidden md:flex items-center space-x-2">
//                     <div className="relative" ref={switcherRef}>
//                         <button 
//                             onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
//                             className="flex items-center space-x-2 bg-[#1d1e20] rounded-xl px-4 py-2.5 text-white"
//                         >
//                             <div className="bg-red-600 rounded-full p-1 flex items-center justify-center">
//                                 <BsDiamondFill className="text-white" size={12} />
//                             </div>
//                             <span className="text-sm font-medium">TRON blockchain</span>
//                             <FaChevronDown size={14} className={`text-gray-400 transition-transform ${isSwitcherOpen ? 'rotate-180' : ''}`} />
//                         </button>
//                         <BlockchainSwitcher isOpen={isSwitcherOpen} />
//                     </div>
                    
//                     {isConnected ? (
//                         <button onClick={onWalletClick} className="bg-transparent border border-gray-700 rounded-xl px-5 py-2 text-white text-sm font-medium hover:bg-gray-600 transition-colors">
//                             {formatAddress(walletAddress)}
//                         </button>
//                     ) : (
//                         <button onClick={onWalletClick} className="bg-transparent border border-gray-800 rounded-xl px-5 py-2 text-white text-sm font-medium hover:bg-gray-800 transition-colors">
//                             Connect wallet
//                         </button>
//                     )}
//                 </div>
//             </div>
//         </header>
//     );
// };

// // StakingSection Component
// const StakingSection = ({ onStakeClick }) => (
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
//         <div className="text-white space-y-9">
//             <h1 className="text-4xl font-semibold">Stake</h1>
//             <div>
//                 <p className="text-gray-400 text-xs mb-3">JOT price:</p>
//                 <div className="flex items-center space-x-4">
//                     <div className="bg-blue-600 p-3 rounded-full">
//                         <FaPaperPlane className="text-white" size={24} />
//                     </div>
//                     <span className="text-3xl font-semibold">$2.899</span>
//                     <button className="bg-[#1c1f2b] border border-gray-700 rounded-lg px-8 py-2.5 text-xs font-medium hover:bg-gray-800 transition-colors">
//                         Buy
//                     </button>
//                 </div>
//             </div>
//             <p className="text-gray-300 max-w-sm text-sm leading-relaxed">
//                 First you need to connect your wallet and then choose a suitable cryptocurrency for staking.
//             </p>
//             <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
//                 <button 
//                     onClick={() => onStakeClick('JOT')}
//                     className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3.5 px-12 rounded-lg text-sm shadow-lg shadow-blue-500/20"
//                 >
//                     Stake JOT
//                 </button>
//                  <button 
//                     onClick={() => onStakeClick('LITHO')}
//                     className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3.5 px-12 rounded-lg text-sm shadow-lg shadow-purple-500/20"
//                 >
//                     Stake LITHO
//                 </button>
//             </div>
//         </div>
//         <div className="bg-[#11131a]/50 border border-gray-800 rounded-2xl p-8 backdrop-blur-xl space-y-6 shadow-2xl shadow-black/30">
//             <div>
//                 <h2 className="text-lg font-semibold text-white">Jot Art Token Lockup Overview</h2>
//                 <p className="text-gray-400 text-sm">View liquidity and JOT lockup information</p>
//             </div>
//             <div className="space-y-6">
//                 <InfoRow icon={<RiZoomInLine size={20} className="text-blue-400" />} label="Liquidity Locked:" value="0.00% Liquidity" />
//                 <InfoRow icon={<BiCube size={20} className="text-blue-400" />} label="JOT Locked:" value="100,000,000.00 JOT (10.000%)" subLabel="Tron blockchain" />
//                 <InfoRow icon={<RiRepeatLine size={20} className="text-blue-400" />} label="Circulating Supply:" value="900,000,000.00 JOT" />
//             </div>
//         </div>
//     </div>
// );

// // InfoRow Component
// const InfoRow = ({ icon, label, value, subLabel }) => (
//     <div className="flex items-start space-x-4">
//         <div className="mt-1">{icon}</div>
//         <div className="flex-1 flex justify-between items-start text-white">
//             <div>
//                 <p className="text-gray-400 text-sm">{label}</p>
//                 {subLabel && <p className="text-gray-500 text-xs mt-1">{subLabel}</p>}
//             </div>
//             <p className="font-semibold text-right text-sm">{value}</p>
//         </div>
//     </div>
// );

// // Footer Component
// const Footer = () => {
//     const socialIcons = [
//         { icon: <FaDiscord size={20} />, href: "#" }, { icon: <FaGithub size={20} />, href: "#" }, { icon: <FaTwitter size={20} />, href: "#" },
//         { icon: <FaYoutube size={20} />, href: "#" }, { icon: <FaLinkedin size={20} />, href: "#" }, { icon: <FaMedium size={20} />, href: "#" },
//         { icon: <TbBrandMastodon size={20} />, href: "#" }
//     ];
//     return (
//         <footer className="bg-[#10121a] py-8 px-6 md:px-12 mt-20">
//             <div className="container mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
//                 <img src="/Logo/Lithosphere.png" alt="Lithosphere Logo" className="h-4" />
//                 <div className="flex items-center flex-wrap justify-center gap-x-6 gap-y-4">
//                     <div className="flex items-center gap-x-5 text-gray-400">
//                         {socialIcons.map((item, index) => (
//                             <a key={index} href={item.href} className="hover:text-white transition-colors">{item.icon}</a>
//                         ))}
//                         <a href="#" className="w-5 h-5 bg-gray-700 rounded-full hover:bg-gray-600"></a>
//                     </div>
//                     <button className="flex items-center space-x-2 border border-blue-500/60 rounded-lg px-4 py-2 text-sm text-blue-400 hover:bg-blue-500/10 transition-colors">
//                         <FaTelegramPlane />
//                         <span>Telegram</span>
//                     </button>
//                 </div>
//             </div>
//         </footer>
//     );
// };

// // Main Page Component
// const StakingPage = () => {
//   const [isWalletModalOpen, setWalletModalOpen] = useState(false);
//   const [isStakeModalOpen, setStakeModalOpen] = useState(false);
//   const [isTransactionModalOpen, setTransactionModalOpen] = useState(false);
//   const [transactionState, setTransactionState] = useState({ step: 'approve', status: 'pending' });
//   const [stakePoolType, setStakePoolType] = useState('JOT');
//   const [walletAddress, setWalletAddress] = useState('');
//   const [isConnected, setIsConnected] = useState(false);

//   const handleWalletConnect = () => {
//     setWalletAddress('0x' + [...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''));
//     setIsConnected(true);
//     setWalletModalOpen(false);
//   };

//   const handleWalletDisconnect = () => {
//     setWalletAddress('');
//     setIsConnected(false);
//     setWalletModalOpen(false);
//   };

//   const openStakeModal = (type) => {
//       setStakePoolType(type);
//       setStakeModalOpen(true);
//   };
  
//   const handleInitiateStake = () => {
//     setStakeModalOpen(false);
//     setTransactionState({ step: 'approve', status: 'pending' });
//     setTransactionModalOpen(true);

//     setTimeout(() => {
//         const isRejected = Math.random() < 0.3;
//         if (isRejected) {
//             setTransactionState({ step: 'approve', status: 'rejected' });
//         } else {
//             setTransactionState({ step: 'send', status: 'pending' });
//             setTimeout(() => {
//                 const isSendRejected = Math.random() < 0.3;
//                 if (isSendRejected) {
//                     setTransactionState({ step: 'send', status: 'rejected' });
//                 } else {
//                     setTransactionState({ step: 'send', status: 'success' });
//                 }
//             }, 3000);
//         }
//     }, 3000);
//   };

//   const handleRetryTransaction = () => {
//       setTransactionState(prevState => ({ ...prevState, status: 'pending' }));
//       // Yahan hum dobara se wahi simulation logic chala sakte hain
//       setTimeout(() => {
//           handleInitiateStake();
//       }, 500);
//   };

//   return (
//     <div className="bg-[#0f111e] min-h-screen flex flex-col relative">
//         <div className="relative z-10 flex flex-col flex-grow">
//             <Header 
//               onWalletClick={() => setWalletModalOpen(true)}
//               isConnected={isConnected}
//               walletAddress={walletAddress}
//             />
//             <main className="container mx-auto py-24 px-6 md:px-12 flex-grow relative">
//                 <div 
//                     className="absolute top-0 left-1/4 w-1/2 h-full -z-10" 
//                     style={{
//                         background: 'radial-gradient(circle at 50% 30%, rgba(2, 132, 199, 0.25), transparent 70%)',
//                         filter: 'blur(100px)'
//                     }}
//                 />
//                 <StakingSection onStakeClick={openStakeModal} />
//                 {isConnected && <ActiveStakes />}
//             </main>
//         </div>
//         <div className="relative z-10">
//            <Footer />
//         </div>
        
//         <WalletModal 
//           isOpen={isWalletModalOpen}
//           onClose={() => setWalletModalOpen(false)}
//           onConnect={handleWalletConnect}
//           onDisconnect={handleWalletDisconnect}
//           isConnected={isConnected}
//         />
        
//         <StakeModal 
//           isOpen={isStakeModalOpen}
//           onClose={() => setStakeModalOpen(false)}
//           poolType={stakePoolType}
//           onStake={handleInitiateStake}
//         />

//         <TransactionModal
//             isOpen={isTransactionModalOpen}
//             onClose={() => setTransactionModalOpen(false)}
//             onRetry={handleRetryTransaction}
//             step={transactionState.step}
//             status={transactionState.status}
//         />
//     </div>
//   );
// };

// export default StakingPage;



















// ----------------------- Responsive --------------------------



// src/components/Desktop/StakingPage/StakingPage.jsx

import React, { useState, useRef, useEffect } from 'react';

// Icons, Logo, aur doosre components import karein
import {
    HeaderLogo, FaChevronDown, FaDiscord, FaGithub, FaTwitter, FaYoutube, FaLinkedin, FaMedium, FaTelegramPlane, FaPaperPlane,
    BsDiamondFill, RiZoomInLine, RiRepeatLine, TbBrandMastodon, BiCube
} from './icons';
import ActiveStakes from './ActiveStakes/ActiveStakes';
import WalletModal from './WalletModal/WalletModal';
import BlockchainSwitcher from './WalletModal/BlockchainSwitcher';
import StakeModal from './StakeModal/StakeModal';
import TransactionModal from './TransactionModal/TransactionModal';

// Address ko chota karne wala helper function
const formatAddress = (address) => {
    if (!address || address.length < 10) return address;
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
};

// --- Header Component (Responsive) ---
const Header = ({ onWalletClick, isConnected, walletAddress }) => {
    const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
    const switcherRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (switcherRef.current && !switcherRef.current.contains(event.target)) {
                setIsSwitcherOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <header className="bg-[#10121a] py-4 px-4 sm:px-6 md:px-12">
            <div className="container mx-auto flex justify-between items-center">
                <HeaderLogo />
                
                <div className="md:hidden">
                     {isConnected ? (
                        <button onClick={onWalletClick} className="bg-transparent border border-gray-700 rounded-xl px-4 py-2 text-white text-xs font-medium">
                            {formatAddress(walletAddress)}
                        </button>
                    ) : (
                        <button onClick={onWalletClick} className="bg-transparent border border-gray-800 rounded-xl px-4 py-2 text-white text-xs font-medium">
                            Connect wallet
                        </button>
                    )}
                </div>

                <div className="hidden md:flex items-center space-x-2">
                    <div className="relative" ref={switcherRef}>
                        <button 
                            onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
                            className="flex items-center space-x-2 bg-[#1d1e20] rounded-xl px-4 py-2.5 text-white"
                        >
                            <div className="bg-red-600 rounded-full p-1 flex items-center justify-center">
                                <BsDiamondFill className="text-white" size={12} />
                            </div>
                            <span className="text-sm font-medium">TRON blockchain</span>
                            <FaChevronDown size={14} className={`text-gray-400 transition-transform ${isSwitcherOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <BlockchainSwitcher isOpen={isSwitcherOpen} />
                    </div>
                    {isConnected ? (
                        <button onClick={onWalletClick} className="bg-transparent border border-gray-700 rounded-xl px-5 py-2 text-white text-sm font-medium hover:bg-gray-600 transition-colors">
                            {formatAddress(walletAddress)}
                        </button>
                    ) : (
                        <button onClick={onWalletClick} className="bg-transparent border border-gray-800 rounded-xl px-5 py-2 text-white text-sm font-medium hover:bg-gray-800 transition-colors">
                            Connect wallet
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
};

// --- StakingSection Component (Responsive) ---
const StakingSection = ({ onStakeClick }) => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="text-white space-y-8 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl font-semibold">Stake</h1>
            <div className="flex flex-col items-center lg:items-start">
                <p className="text-gray-400 text-xs mb-3">JOT price:</p>
                <div className="flex items-center space-x-4">
                    <div className="bg-blue-600 p-3 rounded-full">
                        <FaPaperPlane className="text-white" size={24} />
                    </div>
                    <span className="text-2xl sm:text-3xl font-semibold">$2.899</span>
                    <button className="bg-[#1c1f2b] border border-gray-700 rounded-lg px-6 sm:px-8 py-2.5 text-xs font-medium">
                        Buy
                    </button>
                </div>
            </div>
            <p className="text-gray-300 max-w-sm text-sm leading-relaxed mx-auto lg:mx-0">
                First you need to connect your wallet and then choose a suitable cryptocurrency for staking.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button 
                    onClick={() => onStakeClick('JOT')}
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3.5 px-12 rounded-lg text-sm"
                >
                    Stake JOT
                </button>
                 <button 
                    onClick={() => onStakeClick('LITHO')}
                    className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-500 text-white font-bold py-3.5 px-12 rounded-lg text-sm"
                >
                    Stake LITHO
                </button>
            </div>
        </div>
        <div className="bg-[#11131a]/50 border border-gray-800 rounded-2xl p-6 sm:p-8 backdrop-blur-xl space-y-6 shadow-2xl">
            <div>
                <h2 className="text-lg font-semibold text-white">Jot Art Token Lockup Overview</h2>
                <p className="text-gray-400 text-sm">View liquidity and JOT lockup information</p>
            </div>
            <div className="space-y-6">
                <InfoRow icon={<RiZoomInLine size={20} className="text-blue-400" />} label="Liquidity Locked:" value="0.00% Liquidity" />
                <InfoRow icon={<BiCube size={20} className="text-blue-400" />} label="JOT Locked:" value="100,000,000.00 JOT (10.000%)" subLabel="Tron blockchain" />
                <InfoRow icon={<RiRepeatLine size={20} className="text-blue-400" />} label="Circulating Supply:" value="900,000,000.00 JOT" />
            </div>
        </div>
    </div>
);

// --- InfoRow Component (Color Fixed and Responsive) ---
const InfoRow = ({ icon, label, value, subLabel }) => (
    <div className="flex items-start space-x-4">
        <div className="mt-1 flex-shrink-0">{icon}</div>
        <div className="flex-1 flex flex-col sm:flex-row justify-between items-start sm:items-center text-left">
            <div>
                <p className="text-gray-400 text-sm">{label}</p>
                {subLabel && <p className="text-gray-500 text-xs mt-1">{subLabel}</p>}
            </div>
            {/* VALUE ka color theek kar diya gaya hai (text-white) */}
            <p className="font-semibold text-white text-sm mt-1 sm:mt-0 sm:text-right">{value}</p>
        </div>
    </div>
);

// --- Footer Component (Responsive) ---
const Footer = () => {
    const socialIcons = [
        { icon: <FaDiscord size={20} />, href: "#" }, { icon: <FaGithub size={20} />, href: "#" }, { icon: <FaTwitter size={20} />, href: "#" },
        { icon: <FaYoutube size={20} />, href: "#" }, { icon: <FaLinkedin size={20} />, href: "#" }, { icon: <FaMedium size={20} />, href: "#" },
        { icon: <TbBrandMastodon size={20} />, href: "#" }
    ];
    return (
        <footer className="bg-[#10121a] py-8 px-4 sm:px-6 md:px-12">
            <div className="container mx-auto flex flex-col md:flex-row justify-center md:justify-between items-center space-y-6 md:space-y-0">
                <img src="/Logo/Lithosphere.png" alt="Lithosphere Logo" className="h-4" />
                <div className="flex flex-col sm:flex-row items-center gap-y-4 gap-x-6">
                    <div className="flex items-center gap-x-5 text-gray-400">
                        {socialIcons.map((item, index) => (
                            <a key={index} href={item.href} className="hover:text-white transition-colors">{item.icon}</a>
                        ))}
                        <a href="#" className="w-5 h-5 bg-gray-700 rounded-full hover:bg-gray-600"></a>
                    </div>
                    <button className="flex items-center space-x-2 border border-blue-500/60 rounded-lg px-4 py-2 text-sm text-blue-400 hover:bg-blue-500/10 transition-colors">
                        <FaTelegramPlane />
                        <span>Telegram</span>
                    </button>
                </div>
            </div>
        </footer>
    );
};


// --- Main Page Component ---
const StakingPage = () => {
    const [isWalletModalOpen, setWalletModalOpen] = useState(false);
    const [isStakeModalOpen, setStakeModalOpen] = useState(false);
    const [isTransactionModalOpen, setTransactionModalOpen] = useState(false);
    const [transactionState, setTransactionState] = useState({ step: 'approve', status: 'pending' });
    const [stakePoolType, setStakePoolType] = useState('JOT');
    const [walletAddress, setWalletAddress] = useState('');
    const [isConnected, setIsConnected] = useState(false);

    const handleWalletConnect = () => {
        setWalletAddress('0x' + [...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join(''));
        setIsConnected(true);
        setWalletModalOpen(false);
    };

    const handleWalletDisconnect = () => {
        setWalletAddress('');
        setIsConnected(false);
        setWalletModalOpen(false);
    };

    const openStakeModal = (type) => {
        setStakePoolType(type);
        setStakeModalOpen(true);
    };
  
    const handleInitiateStake = () => {
        setStakeModalOpen(false);
        setTransactionState({ step: 'approve', status: 'pending' });
        setTransactionModalOpen(true);

        setTimeout(() => {
            const isRejected = Math.random() < 0.3;
            if (isRejected) {
                setTransactionState({ step: 'approve', status: 'rejected' });
            } else {
                setTransactionState({ step: 'send', status: 'pending' });
                setTimeout(() => {
                    const isSendRejected = Math.random() < 0.3;
                    if (isSendRejected) {
                        setTransactionState({ step: 'send', status: 'rejected' });
                    } else {
                        setTransactionState({ step: 'send', status: 'success' });
                    }
                }, 3000);
            }
        }, 3000);
    };

    const handleRetryTransaction = () => {
        setTransactionState(prevState => ({ ...prevState, status: 'pending' }));
        setTimeout(() => {
            handleInitiateStake();
        }, 500);
    };

    return (
        <div className="bg-[#0f111e] min-h-screen flex flex-col relative">
            <div className="relative z-10 flex flex-col flex-grow">
                <Header 
                  onWalletClick={() => setWalletModalOpen(true)}
                  isConnected={isConnected}
                  walletAddress={walletAddress}
                />
                <main className="container mx-auto py-16 sm:py-24 px-4 sm:px-6 md:px-12 flex-grow relative">
                    <div 
                        className="absolute top-0 left-1/4 w-1/2 h-full -z-10" 
                        style={{
                            background: 'radial-gradient(circle at 50% 30%, rgba(2, 132, 199, 0.25), transparent 70%)',
                            filter: 'blur(100px)'
                        }}
                    />
                    <StakingSection onStakeClick={openStakeModal} />
                    {isConnected && <ActiveStakes />}
                </main>
            </div>
            <div className="relative z-10">
               <Footer />
            </div>
            
            <WalletModal 
              isOpen={isWalletModalOpen}
              onClose={() => setWalletModalOpen(false)}
              onConnect={handleWalletConnect}
              onDisconnect={handleWalletDisconnect}
              isConnected={isConnected}
            />
            
            <StakeModal 
              isOpen={isStakeModalOpen}
              onClose={() => setStakeModalOpen(false)}
              poolType={stakePoolType}
              onStake={handleInitiateStake}
            />

            <TransactionModal
                isOpen={isTransactionModalOpen}
                onClose={() => setTransactionModalOpen(false)}
                onRetry={handleRetryTransaction}
                step={transactionState.step}
                status={transactionState.status}
            />
        </div>
    );
};

export default StakingPage;