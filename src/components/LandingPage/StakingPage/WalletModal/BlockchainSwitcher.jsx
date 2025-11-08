// // src/components/Desktop/StakingPage/BlockchainSwitcher.jsx

// import React from 'react';
// import { BsDiamondFill } from 'react-icons/bs';

// // --- ICONS ---
// const BscIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M12 2L17.5 7.5L12 13L6.5 7.5L12 2Z" fill="#F3BA2F"/>
//         <path d="M12 13L6.5 7.5L2 12L7.5 17.5L12 13Z" fill="#F3BA2F"/>
//         <path d="M12 13L17.5 7.5L22 12L16.5 17.5L12 13Z" fill="#F3BA2F"/>
//         <path d="M12 22L17.5 16.5L12 11L6.5 16.5L12 22Z" fill="#F3BA2F"/>
//         <path d="M7.5 12L12 16.5L16.5 12L12 7.5L7.5 12Z" fill="#F3BA2F"/>
//     </svg>
// );

// const MetaMaskIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
//          <g fill="#F6851B">
//             <path d="M106.496 173.815c.196.221.392.417.613.613l20.448 20.448c2.205 2.205 5.795 2.205 8 0l20.448-20.448c.221-.196.417-.392.613-.613l13.52-13.52c4.161-4.161 6.265-9.673 6.265-15.159V76.8c0-10.604-8.596-19.2-19.2-19.2H99.2c-10.604 0-19.2 8.596-19.2 19.2v68.336c0 5.486 2.104 10.998 6.265 15.159l13.52 13.52z"/>
//             <path d="M228.8 89.6c0-12.723-10.277-24-24-24h-16v16h16c3.52 0 8 4.48 8 8s-4.48 8-8 8h-16v16h16c12.723 0 24-10.277 24-24zM27.2 89.6c0-12.723 10.277-24 24-24h16v16H51.2c-3.52 0-8 4.48-8 8s4.48 8 8 8h16v16H51.2c-12.723 0-24-10.277-24-24z"/>
//         </g>
//     </svg>
// );

// const WalletConnectIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M5.636 18.364a9 9 0 0 1 0-12.728L7.05 7.05a7 7 0 0 0 0 9.9l-1.414 1.414ZM18.364 5.636a9 9 0 0 1 0 12.728l-1.414-1.414a7 7 0 0 0 0-9.9l1.414-1.414ZM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" fill="#3B82F6"/>
//     </svg>
// );

// const BlockchainSwitcher = ({ isOpen }) => {
//     if (!isOpen) return null;

//     return (
//         // Dropdown ka naya design
//         <div className="absolute top-full right-0 mt-2 w-64 bg-[#1A1C29] border border-gray-700 rounded-xl shadow-lg p-4 z-20 space-y-4">
            
//             <h3 className="text-xl font-semibold text-white">Switch to</h3>

//             {/* BSC Section */}
//             <div className="space-y-3">
//                 <div className="flex items-center space-x-2">
//                     <BscIcon />
//                     <span className="text-gray-300 font-medium">BSC blockchain</span>
//                 </div>
//                 <button className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
//                     <MetaMaskIcon />
//                     <span className="font-semibold text-lg text-gray-200">METAMASK</span>
//                 </button>
//                 <button className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
//                     <WalletConnectIcon />
//                     <span className="font-semibold text-lg text-gray-200">WalletConnect</span>
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default BlockchainSwitcher;









// -------------------- Responsive --------------------------------




// src/components/Desktop/StakingPage/WalletModal/BlockchainSwitcher.jsx

import React from 'react';
import { BsDiamondFill } from 'react-icons/bs';

// --- ICONS ---
const BscIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L17.5 7.5L12 13L6.5 7.5L12 2Z" fill="#F3BA2F"/>
        <path d="M12 13L6.5 7.5L2 12L7.5 17.5L12 13Z" fill="#F3BA2F"/>
        <path d="M12 13L17.5 7.5L22 12L16.5 17.5L12 13Z" fill="#F3BA2F"/>
        <path d="M12 22L17.5 16.5L12 11L6.5 16.5L12 22Z" fill="#F3BA2F"/>
        <path d="M7.5 12L12 16.5L16.5 12L12 7.5L7.5 12Z" fill="#F3BA2F"/>
    </svg>
);

const MetaMaskIcon = () => (
    <svg width="24" height="24" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
         <g fill="#F6851B">
            <path d="M106.496 173.815c.196.221.392.417.613.613l20.448 20.448c2.205 2.205 5.795 2.205 8 0l20.448-20.448c.221-.196.417-.392.613-.613l13.52-13.52c4.161-4.161 6.265-9.673 6.265-15.159V76.8c0-10.604-8.596-19.2-19.2-19.2H99.2c-10.604 0-19.2 8.596-19.2 19.2v68.336c0 5.486 2.104 10.998 6.265 15.159l13.52 13.52z"/>
            <path d="M228.8 89.6c0-12.723-10.277-24-24-24h-16v16h16c3.52 0 8 4.48 8 8s-4.48 8-8 8h-16v16h16c12.723 0 24-10.277 24-24zM27.2 89.6c0-12.723 10.277-24 24-24h16v16H51.2c-3.52 0-8 4.48-8 8s4.48 8 8 8h16v16H51.2c-12.723 0-24-10.277-24-24z"/>
        </g>
    </svg>
);

const WalletConnectIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.636 18.364a9 9 0 0 1 0-12.728L7.05 7.05a7 7 0 0 0 0 9.9l-1.414 1.414ZM18.364 5.636a9 9 0 0 1 0 12.728l-1.414-1.414a7 7 0 0 0 0-9.9l1.414-1.414ZM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" fill="#3B82F6"/>
    </svg>
);

const BlockchainSwitcher = ({ isOpen }) => {
    if (!isOpen) return null;

    return (
        // Dropdown ka naya design (Responsive classes add ki gayi hain)
        // Mobile (default): Screen ke center mein, full width
        // Medium screens and up (md): Original position and width
        <div className="fixed inset-x-0 top-24 md:absolute md:top-full md:right-0 md:left-auto md:mt-2 md:w-64 bg-[#1A1C29] border border-gray-700 rounded-xl shadow-lg p-4 z-20 space-y-4 mx-4 md:mx-0">
            
            <h3 className="text-xl font-semibold text-white">Switch to</h3>

            {/* BSC Section */}
            <div className="space-y-3">
                <div className="flex items-center space-x-2">
                    <BscIcon />
                    <span className="text-gray-300 font-medium">BSC blockchain</span>
                </div>
                <button className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
                    <MetaMaskIcon />
                    <span className="font-semibold text-lg text-gray-200">METAMASK</span>
                </button>
                <button className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
                    <WalletConnectIcon />
                    <span className="font-semibold text-lg text-gray-200">WalletConnect</span>
                </button>
            </div>
        </div>
    );
};

export default BlockchainSwitcher;