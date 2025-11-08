
// // src/components/Desktop/StakingPage/StakeItem.jsx

// import React from 'react';
// import { BsDiamondFill } from 'react-icons/bs';

// // --- ICONS ---
// const JotIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="12" cy="12" r="12" fill="url(#jot-stake-icon-final)"/>
//         <path d="M11.6667 18.2L5 9.2L11.6667 10.4667V18.2Z" fill="white"/>
//         <path d="M12.3333 18.2L19 9.2L12.3333 10.4667V18.2Z" fill="white"/>
//         <defs>
//             <linearGradient id="jot-stake-icon-final" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
//                 <stop stopColor="#4F46E5"/><stop offset="1" stopColor="#0891B2"/>
//             </linearGradient>
//         </defs>
//     </svg>
// );

// const TronIcon = () => (
//     <div className="bg-red-600 rounded-full p-1 flex items-center justify-center w-6 h-6 border-2 border-[#131619]">
//         <BsDiamondFill className="text-white" size={10} />
//     </div>
// );

// const UsdtIcon = () => (
//     <div className="bg-green-500 rounded-full flex items-center justify-center w-6 h-6 border-2 border-[#131619]">
//         <p className="text-white font-bold text-sm">T</p>
//     </div>
// );

// // --- HELPER COMPONENTS ---
// const PairedIcons = ({ token1, token2 }) => {
//     const icons = { JOT: <JotIcon />, TRON: <TronIcon />, USDT: <UsdtIcon /> };
//     return (
//         <div className="flex items-center">
//             {icons[token1]}
//             <div className="-ml-3">{icons[token2]}</div>
//         </div>
//     );
// };

// const InfoCell = ({ label, children }) => (
//     <div className="flex flex-col">
//         <span className="text-gray-400 text-sm">{label}</span>
//         <span className="text-white font-semibold text-base mt-1">{children}</span>
//     </div>
// );

// // --- MAIN STAKE ITEM COMPONENT ---
// const StakeItem = ({ stake }) => {
//     const hasRewards = parseFloat(stake.rewards.replace(/,/g, '')) > 0;
    
//     return (
//         // Background color ko image jaisa dark kar diya gaya hai
//         <div className="bg-[#131619] border border-gray-800/50 rounded-xl p-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-y-4 gap-x-6 items-center">
            
//             <InfoCell label="Total staked:">
//                 <div className="flex items-center space-x-2">
//                     <PairedIcons token1={stake.token1} token2={stake.token2} />
//                     <span>{stake.staked}</span>
//                 </div>
//             </InfoCell>

//             <InfoCell label="Multiplier:">{stake.multiplier}</InfoCell>
//             <InfoCell label="My % of the pool">{stake.poolPercentage}</InfoCell>
//             <InfoCell label="Locked days left">{stake.daysLeft}</InfoCell>
            
//             <InfoCell label="Rewards:">
//                 <div className="flex items-center space-x-2">
//                     <JotIcon />
//                     <span>{stake.rewards}</span>
//                 </div>
//             </InfoCell>

//             <div className="flex items-center space-x-2 col-span-2 lg:col-span-1 justify-end">
//                 <button className="bg-transparent border border-gray-600 text-white font-semibold py-2 px-5 rounded-lg text-sm hover:bg-gray-700/50">
//                     Unstake
//                 </button>
//                 <button 
//                     disabled={!hasRewards}
//                     className={`font-semibold py-2 px-6 rounded-lg text-sm text-white transition-opacity ${
//                         hasRewards 
//                         ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90' 
//                         // Disabled button ka design image jaisa kar diya gaya hai
//                         : 'bg-gradient-to-r from-blue-900/40 to-gray-800/40 cursor-not-allowed text-gray-400'
//                     }`}
//                 >
//                     Claim
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default StakeItem;











// ------- responsive ---------------------------




// src/components/Desktop/StakingPage/StakeItem.jsx

import React from 'react';
import { BsDiamondFill } from 'react-icons/bs';

// --- ICONS ---
const JotIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="url(#jot-stake-icon-final)"/>
        <path d="M11.6667 18.2L5 9.2L11.6667 10.4667V18.2Z" fill="white"/>
        <path d="M12.3333 18.2L19 9.2L12.3333 10.4667V18.2Z" fill="white"/>
        <defs>
            <linearGradient id="jot-stake-icon-final" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4F46E5"/><stop offset="1" stopColor="#0891B2"/>
            </linearGradient>
        </defs>
    </svg>
);

const TronIcon = () => (
    <div className="bg-red-600 rounded-full p-1 flex items-center justify-center w-6 h-6 border-2 border-[#131619]">
        <BsDiamondFill className="text-white" size={10} />
    </div>
);

const UsdtIcon = () => (
    <div className="bg-green-500 rounded-full flex items-center justify-center w-6 h-6 border-2 border-[#131619]">
        <p className="text-white font-bold text-sm">T</p>
    </div>
);

// --- HELPER COMPONENTS ---
const PairedIcons = ({ token1, token2 }) => {
    const icons = { JOT: <JotIcon />, TRON: <TronIcon />, USDT: <UsdtIcon /> };
    return (
        <div className="flex items-center">
            {icons[token1]}
            <div className="-ml-3">{icons[token2]}</div>
        </div>
    );
};

// InfoCell mein ab 'className' prop add kiya gaya hai taake hum isay control kar sakein
const InfoCell = ({ label, children, className = '' }) => (
    <div className={`flex flex-col ${className}`}>
        <span className="text-gray-400 text-sm">{label}</span>
        <div className="text-white font-semibold text-base mt-1">{children}</div>
    </div>
);


// --- MAIN STAKE ITEM COMPONENT (UPDATED FOR RESPONSIVENESS) ---
const StakeItem = ({ stake }) => {
    const hasRewards = parseFloat(stake.rewards.replace(/,/g, '')) > 0;
    
    return (
        <div className="bg-[#131619] border border-gray-800/50 rounded-xl p-4">
            {/* 
              Mobile View (Default): 2 columns ki grid hai.
              Large Screen (lg): 6 columns ki grid ho jayegi.
            */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-4 lg:grid-cols-6 lg:gap-x-6 items-center">
                
                {/* Total Staked (Mobile par poori width le raha hai) */}
                <InfoCell label="Total staked:" className="col-span-2 lg:col-span-1">
                    <div className="flex items-center space-x-2">
                        <PairedIcons token1={stake.token1} token2={stake.token2} />
                        <span>{stake.staked}</span>
                    </div>
                </InfoCell>

                {/* Baqi details mobile par 2 columns mein aayengi */}
                <InfoCell label="Multiplier:">{stake.multiplier}</InfoCell>
                <InfoCell label="My % of the pool">{stake.poolPercentage}</InfoCell>
                <InfoCell label="Locked days left">{stake.daysLeft}</InfoCell>
                
                <InfoCell label="Rewards:">
                    <div className="flex items-center space-x-2">
                        <JotIcon />
                        <span>{stake.rewards}</span>
                    </div>
                </InfoCell>

                {/* Buttons (Mobile par poori width le rahe hain) */}
                <div className="flex items-center space-x-2 col-span-2 lg:col-span-1 justify-start lg:justify-end">
                    <button className="flex-1 lg:flex-none bg-transparent border border-gray-600 text-white font-semibold py-2 px-5 rounded-lg text-sm hover:bg-gray-700/50">
                        Unstake
                    </button>
                    <button 
                        disabled={!hasRewards}
                        className={`flex-1 lg:flex-none font-semibold py-2 px-6 rounded-lg text-sm text-white transition-opacity ${
                            hasRewards 
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90' 
                            : 'bg-gradient-to-r from-blue-900/40 to-gray-800/40 cursor-not-allowed text-gray-400'
                        }`}
                    >
                        Claim
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StakeItem;