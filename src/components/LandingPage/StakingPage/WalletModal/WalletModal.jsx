// // src/components/Desktop/StakingPage/WalletModal.jsx

// import React from 'react';
// import { IoClose } from 'react-icons/io5';
// import { BsDiamondFill } from 'react-icons/bs';

// // --- ICONS (Sab icons ka poora code yahan shamil hai) ---

// const TronLinkIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M20.25 12L12 20.25L3.75 12L12 3.75L20.25 12Z" stroke="#E5E7EB" strokeWidth="2" strokeLinejoin="round"/>
//         <path d="M12 12L16.5 7.5" stroke="#E5E7EB" strokeWidth="2"/>
//     </svg>
// );

// const MetaMaskIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
//         <g fill="#E5E7EB">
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

// const DisconnectIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h12m0 0-4-4m4 4-4 4" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//     </svg>
// );

// const BscIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M12 2L17.5 7.5L12 13L6.5 7.5L12 2Z" fill="#F3BA2F"/>
//         <path d="M12 13L6.5 7.5L2 12L7.5 17.5L12 13Z" fill="#F3BA2F"/>
//         <path d="M12 13L17.5 7.5L22 12L16.5 17.5L12 13Z" fill="#F3BA2F"/>
//         <path d="M12 22L17.5 16.5L12 11L6.5 16.5L12 22Z" fill="#F3BA2F"/>
//         <path d="M7.5 12L12 16.5L16.5 12L12 7.5L7.5 12Z" fill="#F3BA2F"/>
//     </svg>
// );

// const TronBlockchainIcon = () => (
//     <div className="bg-red-600/20 text-red-500 rounded-full p-1 flex items-center justify-center w-6 h-6">
//         <BsDiamondFill size={12} />
//     </div>
// );


// // --- MAIN COMPONENT ---
// const WalletModal = ({ isOpen, onClose, onConnect, onDisconnect, isConnected }) => {
//     if (!isOpen) return null;

//     // Is view ko dikhayein agar wallet pehle se connect hai
//     if (isConnected) {
//         return (
//             <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={onClose}>
//                 <div className="bg-[#1A1C29] text-white p-6 rounded-2xl shadow-lg w-full max-w-xs space-y-4" onClick={e => e.stopPropagation()}>
//                     <div className="flex justify-between items-center">
//                         <h2 className="text-xl font-semibold">Wallet Disconnect</h2>
//                         <button onClick={onClose} className="text-gray-400 hover:text-white"><IoClose size={24} /></button>
//                     </div>
//                     <div className="flex items-center space-x-2">
//                         <TronBlockchainIcon />
//                         <span className="text-gray-300 font-medium">TRON blockchain</span>
//                     </div>
//                     <button onClick={onDisconnect} className="w-full flex items-center justify-center space-x-3 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
//                         <DisconnectIcon />
//                         <span className="font-semibold text-lg text-gray-200">Disconnect</span>
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     // Is view ko dikhayein agar wallet connect karna hai
//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={onClose}>
//             <div className="bg-[#1A1C29] text-white p-6 rounded-2xl shadow-lg w-full max-w-xs space-y-4" onClick={e => e.stopPropagation()}>
//                 <div className="flex justify-between items-center mb-2">
//                     <h2 className="text-xl font-semibold">Connect</h2>
//                     <button onClick={onClose} className="text-gray-400 hover:text-white"><IoClose size={24} /></button>
//                 </div>

//                 {/* TRON Section */}
//                 <div className="space-y-3">
//                     <div className="flex items-center space-x-2">
//                         <TronBlockchainIcon />
//                         <span className="text-gray-300 font-medium">TRON blockchain</span>
//                     </div>
//                     <button onClick={onConnect} className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
//                         <TronLinkIcon />
//                         <span className="font-semibold text-lg text-gray-200">TronLink</span>
//                     </button>
//                 </div>

//                 {/* Line separator */}
//                 <div className="pt-2"></div> 

//                 {/* BSC Section */}
//                 <div className="space-y-3">
//                     <div className="flex items-center space-x-2">
//                         <BscIcon />
//                         <span className="text-gray-300 font-medium">BSC blockchain</span>
//                     </div>
//                     <button onClick={onConnect} className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
//                         <MetaMaskIcon />
//                         <span className="font-semibold text-lg text-gray-200">METAMASK</span>
//                     </button>
//                     <button onClick={onConnect} className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
//                         <WalletConnectIcon />
//                         <span className="font-semibold text-lg text-gray-200">WalletConnect</span>
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default WalletModal;











// ----------------------------Responsive --------------------------





// src/components/Desktop/StakingPage/WalletModal/WalletModal.jsx

import React from 'react';
import { IoClose } from 'react-icons/io5';
import { BsDiamondFill } from 'react-icons/bs';

// --- ICONS (Sab icons ka poora code yahan shamil hai) ---

const TronLinkIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.25 12L12 20.25L3.75 12L12 3.75L20.25 12Z" stroke="#E5E7EB" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M12 12L16.5 7.5" stroke="#E5E7EB" strokeWidth="2"/>
    </svg>
);

const MetaMaskIcon = () => (
    <svg width="24" height="24" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
        <g fill="#E5E7EB">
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

const DisconnectIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h12m0 0-4-4m4 4-4 4" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const BscIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L17.5 7.5L12 13L6.5 7.5L12 2Z" fill="#F3BA2F"/>
        <path d="M12 13L6.5 7.5L2 12L7.5 17.5L12 13Z" fill="#F3BA2F"/>
        <path d="M12 13L17.5 7.5L22 12L16.5 17.5L12 13Z" fill="#F3BA2F"/>
        <path d="M12 22L17.5 16.5L12 11L6.5 16.5L12 22Z" fill="#F3BA2F"/>
        <path d="M7.5 12L12 16.5L16.5 12L12 7.5L7.5 12Z" fill="#F3BA2F"/>
    </svg>
);

const TronBlockchainIcon = () => (
    <div className="bg-red-600/20 text-red-500 rounded-full p-1 flex items-center justify-center w-6 h-6">
        <BsDiamondFill size={12} />
    </div>
);


// --- MAIN COMPONENT ---
const WalletModal = ({ isOpen, onClose, onConnect, onDisconnect, isConnected }) => {
    if (!isOpen) return null;

    // --- Disconnect View ---
    if (isConnected) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-end sm:items-center z-50" onClick={onClose}>
                <div 
                    className="bg-[#1A1C29] text-white p-6 rounded-t-2xl sm:rounded-2xl shadow-lg w-full max-w-xs space-y-4" 
                    onClick={e => e.stopPropagation()}
                >
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold">Wallet Disconnect</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-white"><IoClose size={24} /></button>
                    </div>
                    <div className="flex items-center space-x-2">
                        <TronBlockchainIcon />
                        <span className="text-gray-300 font-medium">TRON blockchain</span>
                    </div>
                    <button onClick={onDisconnect} className="w-full flex items-center justify-center space-x-3 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
                        <DisconnectIcon />
                        <span className="font-semibold text-lg text-gray-200">Disconnect</span>
                    </button>
                </div>
            </div>
        );
    }

    // --- Connect View ---
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-end sm:items-center z-50" onClick={onClose}>
            <div 
                className="bg-[#1A1C29] text-white p-6 rounded-t-2xl sm:rounded-2xl shadow-lg w-full max-w-sm space-y-4" 
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-xl font-semibold">Connect</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><IoClose size={24} /></button>
                </div>

                {/* TRON Section */}
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <TronBlockchainIcon />
                        <span className="text-gray-300 font-medium">TRON blockchain</span>
                    </div>
                    <button onClick={onConnect} className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
                        <TronLinkIcon />
                        <span className="font-semibold text-lg text-gray-200">TronLink</span>
                    </button>
                </div>

                {/* Line separator */}
                <div className="pt-2"></div> 

                {/* BSC Section */}
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <BscIcon />
                        <span className="text-gray-300 font-medium">BSC blockchain</span>
                    </div>
                    <button onClick={onConnect} className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
                        <MetaMaskIcon />
                        <span className="font-semibold text-lg text-gray-200">METAMASK</span>
                    </button>
                    <button onClick={onConnect} className="w-full flex items-center space-x-4 bg-[#0D0D11] border border-gray-700 p-3 rounded-lg hover:bg-gray-800 transition-colors">
                        <WalletConnectIcon />
                        <span className="font-semibold text-lg text-gray-200">WalletConnect</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WalletModal;