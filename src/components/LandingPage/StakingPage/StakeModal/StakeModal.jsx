
// // src/components/Desktop/StakingPage/StakeModal.jsx

// import React, { useState, useEffect } from 'react';
// import { IoClose, IoInformationCircleOutline } from 'react-icons/io5';
// import { FaChevronDown } from 'react-icons/fa';
// import './StakeModal.css'; // Is file ko na bhulein

// // --- ICONS ---
// const JotIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="12" cy="12" r="12" fill="url(#jot-gradient-final)"/>
//         <path d="M11.6667 18.2L5 9.2L11.6667 10.4667V18.2Z" fill="white"/>
//         <path d="M12.3333 18.2L19 9.2L12.3333 10.4667V18.2Z" fill="white"/>
//         <defs>
//             <linearGradient id="jot-gradient-final" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
//                 <stop stopColor="#4F46E5"/>
//                 <stop offset="1" stopColor="#0891B2"/>
//             </linearGradient>
//         </defs>
//     </svg>
// );

// const LithoIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="12" cy="12" r="12" fill="#3B82F6"/>
//         <path d="M9 7H11L15 17H13L9 7Z" fill="white"/>
//         <path d="M13 17H15V15H13V17Z" fill="white"/>
//     </svg>
// );


// // --- MAIN COMPONENT ---
// const StakeModal = ({ isOpen, onClose, poolType = 'JOT', onStake }) => { // onStake prop add kiya gaya hai
    
//     const poolData = {
//         JOT: {
//             tokenName: 'JOT',
//             icon: <JotIcon />,
//             tabs: ['JOT/TRX LP', 'JOT/USDT LP'],
//             infoPair: 'JOT/TRX LP',
//             balance: '12,452.22 JOT'
//         },
//         LITHO: {
//             tokenName: 'LITHO',
//             icon: <LithoIcon />,
//             tabs: ['LITHO/BNB LP', 'LITHO/BUSD LP'],
//             infoPair: 'LITHO/BNB LP',
//             balance: '12,452.22 LITHO'
//         }
//     };

//     const currentPool = poolData[poolType];
    
//     const [activeTab, setActiveTab] = useState(currentPool.tabs[0]);
//     const [days, setDays] = useState(23);

//     // Jab bhi modal khule ya pool type change ho, to pehla tab select ho jaye
//     useEffect(() => {
//         setActiveTab(currentPool.tabs[0]);
//     }, [poolType, isOpen]);

//     if (!isOpen) return null;

//     const sliderStyle = {
//         background: `linear-gradient(to right, #2563EB 0%, #06B6D4 ${ (days / 365) * 100 }%, #374151 ${ (days / 365) * 100 }%)`
//     };

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            
//             <div className="bg-[#131316] border border-gray-800 text-white px-6 py-5 rounded-2xl shadow-lg w-full max-w-sm space-y-4">
                
//                 <div className="flex justify-between items-center">
//                     <h2 className="text-xl font-semibold">Choose pool to stake</h2>
//                     <button onClick={onClose} className="text-gray-400 hover:text-white">
//                         <IoClose size={28} />
//                     </button>
//                 </div>

//                 <div className="bg-[#1A1C29] p-1 rounded-full grid grid-cols-2 gap-1">
//                     <button 
//                         onClick={() => setActiveTab(currentPool.tabs[0])}
//                         className={`py-2 rounded-full text-sm font-semibold transition-colors ${activeTab === currentPool.tabs[0] ? 'bg-gradient-to-r from-blue-600 to-cyan-500' : 'text-gray-400'}`}
//                     >
//                         {currentPool.tabs[0]}
//                     </button>
//                     <button 
//                         onClick={() => setActiveTab(currentPool.tabs[1])}
//                         className={`py-2 rounded-full text-sm font-semibold transition-colors ${activeTab === currentPool.tabs[1] ? 'bg-gradient-to-r from-blue-600 to-cyan-500' : 'text-gray-400'}`}
//                     >
//                         {currentPool.tabs[1]}
//                     </button>
//                 </div>

//                 <div className="space-y-1 text-sm pt-1">
//                     <div className="flex justify-between items-center text-gray-400">
//                         <p>Total staked:</p>
//                         <p className="text-white font-medium">12.22 {currentPool.infoPair}</p>
//                     </div>
//                     <div className="flex justify-between items-center text-gray-400">
//                         <p>Remaining rewards:</p>
//                         <p className="text-white font-medium">2900000 of 50 000 000 {currentPool.tokenName}</p>
//                     </div>
//                     <div className="flex justify-between items-center text-gray-400">
//                         <p>APY:</p>
//                         <p className="text-white font-medium">36%</p>
//                     </div>
//                 </div>

//                 <div>
//                     <label className="text-sm text-gray-400 mb-2 block">Amount</label>
//                     <div className="bg-[#0D0D11] flex items-center p-2 rounded-lg border border-gray-700">
//                         <input type="text" defaultValue="0.00" className="w-full bg-transparent text-white text-2xl font-semibold focus:outline-none px-2" />
//                         <button className="bg-[#363429] text-[#D6A300] font-bold px-4 py-1.5 rounded-md text-sm mx-2">MAX</button>
//                         <button className="flex items-center space-x-2 bg-[#1A1C29] border border-gray-700 p-2 rounded-md">
//                             {currentPool.icon}
//                             <span className="font-semibold text-sm">{currentPool.tokenName}</span>
//                             <FaChevronDown size={12} className="text-gray-400" />
//                         </button>
//                     </div>
//                     <p className="text-xs text-gray-400 mt-1">Balance: {currentPool.balance}</p>
//                     <p className="text-xs text-gray-400">We will automatically provide the liquidity and stake LP</p>
//                 </div>

//                 <div className="relative">
//                     <label className="text-sm text-gray-400 mb-2 flex items-center">
//                         Days <IoInformationCircleOutline className="ml-1" />
//                     </label>
//                     <div className="bg-[#1A1C29] py-2 px-3 rounded-lg border border-gray-700 font-semibold text-2xl text-center">
//                         {days}
//                     </div>
//                     <input 
//                         type="range" min="1" max="365" value={days} onChange={(e) => setDays(e.target.value)}
//                         className="w-full h-1.5 rounded-lg appearance-none cursor-pointer mt-3 range-slider" 
//                         style={sliderStyle}
//                     />
//                     {poolType === 'LITHO' && (
//                         <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-md shadow-lg">
//                             Boost your allocation by staking longer
//                             <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-gray-800"></div>
//                         </div>
//                     )}
//                 </div>

//                 <div className="flex justify-between items-center text-gray-400 text-sm">
//                     <p>Your Multiplier:</p>
//                     <p className="bg-[#1A1C29] px-3 py-1 rounded-md text-white font-medium">x1.5</p>
//                 </div>
                
//                 <div className="bg-[#1A1C29] text-center py-2 rounded-lg text-sm text-gray-300">
//                     2% fee is charged when you stake or unstake.
//                 </div>

//                 {/* Stake Button (onClick ab onStake function ko call karega) */}
//                 <button 
//                     onClick={onStake}
//                     className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-2.5 rounded-lg hover:opacity-90 transition-opacity">
//                     Stake
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default StakeModal;













//  ----------- Responsive  ---------------------------------








// src/components/Desktop/StakingPage/StakeModal.jsx

import React, { useState, useEffect } from 'react';
import { IoClose, IoInformationCircleOutline } from 'react-icons/io5';
import { FaChevronDown } from 'react-icons/fa';
import './StakeModal.css'; // Is file ko na bhulein

// --- ICONS ---
const JotIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="url(#jot-gradient-final)"/>
        <path d="M11.6667 18.2L5 9.2L11.6667 10.4667V18.2Z" fill="white"/>
        <path d="M12.3333 18.2L19 9.2L12.3333 10.4667V18.2Z" fill="white"/>
        <defs>
            <linearGradient id="jot-gradient-final" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4F46E5"/>
                <stop offset="1" stopColor="#0891B2"/>
            </linearGradient>
        </defs>
    </svg>
);

const LithoIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#3B82F6"/>
        <path d="M9 7H11L15 17H13L9 7Z" fill="white"/>
        <path d="M13 17H15V15H13V17Z" fill="white"/>
    </svg>
);


// --- MAIN COMPONENT ---
const StakeModal = ({ isOpen, onClose, poolType = 'JOT', onStake }) => {
    
    const poolData = {
        JOT: {
            tokenName: 'JOT',
            icon: <JotIcon />,
            tabs: ['JOT/TRX LP', 'JOT/USDT LP'],
            infoPair: 'JOT/TRX LP',
            balance: '12,452.22 JOT'
        },
        LITHO: {
            tokenName: 'LITHO',
            icon: <LithoIcon />,
            tabs: ['LITHO/BNB LP', 'LITHO/BUSD LP'],
            infoPair: 'LITHO/BNB LP',
            balance: '12,452.22 LITHO'
        }
    };

    const currentPool = poolData[poolType];
    const [activeTab, setActiveTab] = useState(currentPool.tabs[0]);
    const [days, setDays] = useState(23);

    useEffect(() => {
        if(isOpen) {
            setActiveTab(currentPool.tabs[0]);
        }
    }, [poolType, isOpen]);

    if (!isOpen) return null;

    const sliderStyle = {
        background: `linear-gradient(to right, #2563EB 0%, #06B6D4 ${ (days / 365) * 100 }%, #374151 ${ (days / 365) * 100 }%)`
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            
            <div className="bg-[#131316] border border-gray-800 text-white p-4 sm:p-6 rounded-2xl shadow-lg w-full max-w-sm space-y-3 sm:space-y-4">
                
                <div className="flex justify-between items-center">
                    <h2 className="text-lg sm:text-xl font-semibold">Choose pool to stake</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <IoClose size={28} />
                    </button>
                </div>

                <div className="bg-[#1A1C29] p-1 rounded-full grid grid-cols-2 gap-1 text-xs sm:text-sm">
                    <button 
                        onClick={() => setActiveTab(currentPool.tabs[0])}
                        className={`py-2 rounded-full font-semibold transition-colors ${activeTab === currentPool.tabs[0] ? 'bg-gradient-to-r from-blue-600 to-cyan-500' : 'text-gray-400'}`}
                    >
                        {currentPool.tabs[0]}
                    </button>
                    <button 
                        onClick={() => setActiveTab(currentPool.tabs[1])}
                        className={`py-2 rounded-full font-semibold transition-colors ${activeTab === currentPool.tabs[1] ? 'bg-gradient-to-r from-blue-600 to-cyan-500' : 'text-gray-400'}`}
                    >
                        {currentPool.tabs[1]}
                    </button>
                </div>

                <div className="space-y-1 text-xs sm:text-sm pt-1">
                    <div className="flex justify-between items-center text-gray-400">
                        <p>Total staked:</p>
                        <p className="text-white font-medium">12.22 {currentPool.infoPair}</p>
                    </div>
                    <div className="flex justify-between items-center text-gray-400">
                        <p>Remaining rewards:</p>
                        <p className="text-white font-medium text-right">2.9M of 50M {currentPool.tokenName}</p>
                    </div>
                    <div className="flex justify-between items-center text-gray-400">
                        <p>APY:</p>
                        <p className="text-white font-medium">36%</p>
                    </div>
                </div>

                <div>
                    <label className="text-sm text-gray-400 mb-2 block">Amount</label>
                    <div className="bg-[#0D0D11] flex flex-col sm:flex-row items-stretch sm:items-center p-2 rounded-lg border border-gray-700 space-y-2 sm:space-y-0">
                        <input type="text" defaultValue="0.00" className="w-full bg-transparent text-white text-2xl font-semibold focus:outline-none px-2 text-center sm:text-left" />
                        <div className="flex items-center w-full sm:w-auto">
                            <button className="flex-1 sm:flex-none bg-[#363429] text-[#D6A300] font-bold px-4 py-1.5 rounded-md text-sm mx-2">MAX</button>
                            <button className="flex-1 sm:flex-none flex items-center justify-between space-x-2 bg-[#1A1C29] border border-gray-700 p-2 rounded-md">
                                {currentPool.icon}
                                <span className="font-semibold text-sm">{currentPool.tokenName}</span>
                                <FaChevronDown size={12} className="text-gray-400" />
                            </button>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Balance: {currentPool.balance}</p>
                    <p className="text-xs text-gray-400">We will automatically provide the liquidity and stake LP</p>
                </div>

                <div className="relative">
                    <label className="text-sm text-gray-400 mb-2 flex items-center">
                        Days <IoInformationCircleOutline className="ml-1" />
                    </label>
                    <div className="bg-[#1A1C29] py-2 px-3 rounded-lg border border-gray-700 font-semibold text-xl sm:text-2xl text-center">
                        {days}
                    </div>
                    <input 
                        type="range" min="1" max="365" value={days} onChange={(e) => setDays(e.target.value)}
                        className="w-full h-1.5 rounded-lg appearance-none cursor-pointer mt-3 range-slider" 
                        style={sliderStyle}
                    />
                    {poolType === 'LITHO' && (
                        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-md shadow-lg">
                            Boost your allocation by staking longer
                            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-gray-800"></div>
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-center text-gray-400 text-sm">
                    <p>Your Multiplier:</p>
                    <p className="bg-[#1A1C29] px-3 py-1 rounded-md text-white font-medium">x1.5</p>
                </div>
                
                <div className="bg-[#1A1C29] text-center py-2 rounded-lg text-xs sm:text-sm text-gray-300">
                    2% fee is charged when you stake or unstake.
                </div>

                <button 
                    onClick={onStake}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-2.5 rounded-lg hover:opacity-90 transition-opacity">
                    Stake
                </button>
            </div>
        </div>
    );
};

export default StakeModal;