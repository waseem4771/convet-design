

// import React, { useState } from 'react';

// // --- Reusable Components & SVGs for this file ---

// const SectionTitle = ({ children }) => (
//     <h1 className="text-4xl font-normal text-white mb-10">{children}</h1>
// );

// const JOTIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="12" cy="12" r="12" fill="url(#grad_jot_right)" />
//         <defs>
//             <linearGradient id="grad_jot_right" x1="0" y1="0" x2="24" y2="24">
//                 <stop stopColor="#6B9EF0" /><stop offset="1" stopColor="#3C6CB4" />
//             </linearGradient>
//         </defs>
//     </svg>
// );

// const USDTIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="12" cy="12" r="12" fill="#26A17B" />
//         <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">T</text>
//     </svg>
// );

// const JOTLPIcon = () => (
//     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <circle cx="12" cy="12" r="12" fill="url(#grad_jot_lp_right)" />
//         <defs>
//             <linearGradient id="grad_jot_lp_right" x1="0" y1="0" x2="24" y2="24">
//                 <stop stopColor="#A855F7" /><stop offset="1" stopColor="#6366F1" />
//             </linearGradient>
//         </defs>
//     </svg>
// );

// const MetamaskLogo = () => (
//      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
//        {/* SVG Path Data */}
//        <path d="M22.5 5.5C21.3 4.3 19.8 3.4 18.1 2.9C16.4 2.4 14.6 2.1 12.8 2.1C11.1 2.1 9.3 2.4 7.6 2.9C5.9 3.4 4.4 4.3 3.2 5.5C2 6.7 1.1 8.2 0.6 9.9C0.1 11.6 -0.1 13.4 0 15.2C0.1 17 0.4 18.8 1 20.5C2 22.8 3.7 24.8 5.9 26.2L6.8 26.8L7.6 27.3C7.6 27.3 7.7 27.4 7.8 27.4C8 27.5 8.2 27.6 8.4 27.6C8.6 27.6 8.8 27.5 9 27.4L10.3 26.6L10.9 26.2L11.1 26.1L11.1 26.1C11.1 26.1 11.1 26.1 11.1 26.1L11.1 26.1L11.2 26C11.3 25.9 11.3 25.9 11.4 25.8C11.4 25.8 11.5 25.7 11.5 25.6L12.3 24.3L13.2 25.6C13.2 25.7 13.3 25.8 13.3 25.8C13.4 25.9 13.5 25.9 13.5 26L13.6 26.1L13.6 26.1L13.6 26.1C13.6 26.1 13.6 26.1 13.6 26.1L13.8 26.2L14.4 26.6L15.7 27.4C15.9 27.5 16.1 27.6 16.3 27.6C16.5 27.6 16.7 27.5 16.9 27.4C17 27.4 17.1 27.3 17.1 27.3L17.9 26.8L18.8 26.2C21 24.8 22.7 22.8 23.7 20.5C24.3 18.8 24.6 17 24.7 15.2C24.8 13.4 24.6 11.6 24.1 9.9C23.6 8.2 22.7 6.7 21.5 5.5L22.5 5.5Z" fill="#E2761B"></path>
//        <path d="M6.3 10.3L11.4 13.3L13.3 12.1L17.4 9.8L17.2 9.6L12.3 6.7L10.5 7.8L6.5 10.1L6.3 10.3Z" fill="#E2761B"></path>
//        <path d="M17.4 9.8L13.3 12.1L13.6 12.6L15.1 15.2L15.2 15.5L15.4 15.5L18.6 13.7L21.4 12.1L17.4 9.8Z" fill="#D7C1B3"></path>
//        <path d="M11.4 13.3L6.3 10.3L3.3 12.1L8.1 15.5L8.2 15.5L9.8 12.6L11.4 13.3Z" fill="#D7C1B3"></path>
//        <path d="M15.1 15.2L13.6 12.6L13.3 12.1L11.4 13.3L9.8 12.6L8.2 15.5L8.1 15.5L8.1 15.5C8.8 16 9.6 16.4 10.4 16.6C10.7 16.7 11 16.8 11.3 16.9L12.3 17.4L13.4 16.9C13.7 16.8 14 16.7 14.3 16.6C15.1 16.4 15.9 16 16.6 15.5L16.6 15.5L15.1 15.2Z" fill="#233447"></path>
//        <path d="M16.6 15.5L12.3 22.1L11.4 20.6L12.3 17.4L13.4 16.9L14.3 16.6C15.1 16.4 15.9 16 16.6 15.5Z" fill="#F6851B"></path>
//        <path d="M8.1 15.5C8.8 16 9.6 16.4 10.4 16.6C11 16.8 11.7 16.9 12.3 16.9C12.3 16.9 12.3 17.4 12.3 17.4L11.4 20.6L10.5 22.1L8.1 15.5Z" fill="#E4761B"></path>
//     </svg>
// );

// const RightColumn = () => {
//     const [activeTab, setActiveTab] = useState('JOT/TRX LP');
//     const [isDropdownOpen, setDropdownOpen] = useState(false);

//     return (
//         <section>
//             <SectionTitle>Buttons</SectionTitle>
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
//                 {/* Col 1: Filled Buttons */}
//                 <div className="space-y-4">
//                     <p className="text-sm text-gray-400">Default</p>
//                     <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 hover:opacity-90">Default</button>
//                     <p className="text-sm text-gray-400">Default</p>
//                     <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Hover</button>
//                     <p className="text-sm text-gray-400">Default</p>
//                     <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 ring-4 ring-blue-500/30">Focuse</button>
//                     <p className="text-sm text-gray-400">Default</p>
//                     <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-gray-700 to-gray-800 opacity-60 cursor-not-allowed">Disable</button>
//                 </div>

//                 {/* Col 2: Outlined Buttons */}
//                 <div className="space-y-4">
//                     <p className="text-sm text-gray-400">Frame 292</p>
//                     <button className="w-full text-gray-300 font-semibold py-3 px-4 rounded-lg border border-gray-600 hover:bg-gray-800">Default</button>
//                     <p className="text-sm text-gray-400">Frame 293</p>
//                     <button className="w-full text-cyan-400 font-semibold py-3 px-4 rounded-lg border border-cyan-400 bg-cyan-400/10">Hover</button>
//                     <p className="text-sm text-gray-400">Frame 294</p>
//                     <button className="w-full text-white font-semibold py-3 px-4 rounded-lg border border-gray-500 ring-4 ring-gray-500/30">Focuse</button>
//                     <p className="text-sm text-gray-400">Frame 295</p>
//                     <button className="w-full text-gray-500 font-semibold py-3 px-4 rounded-lg border border-gray-700 cursor-not-allowed">Disable</button>
//                 </div>

//                 {/* Col 3: Special Buttons */}
//                 <div className="space-y-4">
//                     <p className="text-sm text-gray-400">JOT/USDT LP</p>
//                     <div className="relative">
//                         <button onClick={() => setDropdownOpen(!isDropdownOpen)} className="w-full flex items-center justify-between text-left text-white p-3 rounded-lg bg-[#272727] border border-gray-700">
//                             <div className="flex items-center gap-2"><JOTIcon /> <span className="font-semibold">JOT</span></div>
//                             <span className="text-gray-400">la...</span>
//                         </button>
//                         {isDropdownOpen && (
//                             <div className="absolute top-full mt-2 w-full bg-[#272727] border border-gray-700 rounded-lg z-10 p-2 space-y-1">
//                                 <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-700/50 cursor-pointer"><JOTIcon /><span>JOT</span></div>
//                                 <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-700/50 cursor-pointer"><USDTIcon /><span>USDT</span></div>
//                                 <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-700/50 cursor-pointer"><JOTLPIcon /><span>JOT/USDT LP</span></div>
//                             </div>
//                         )}
//                     </div>
                    
//                     <p className="text-sm text-gray-400 pt-4">Default</p>
//                     <button className="w-full flex items-center justify-center gap-2 text-white font-semibold py-3 px-4 rounded-lg bg-[#272727]">
//                         <MetamaskLogo />
//                         <span className="font-sans text-lg font-bold tracking-widest">METAMASK</span>
//                     </button>
//                     <p className="text-sm text-gray-400">Hover</p>
//                     <button className="w-full flex items-center justify-center gap-2 text-white font-semibold py-3 px-4 rounded-lg bg-transparent border border-gray-600 hover:border-gray-400">
//                         <MetamaskLogo />
//                         <span className="font-sans text-lg font-bold tracking-widest">METAMASK</span>
//                     </button>
//                 </div>
//             </div>

//             {/* --- تبدیلی یہاں کی گئی ہے: فاصلہ بڑھا دیا گیا ہے --- */}
//             <div className="mt-32 max-w-sm">
//                  <div className="bg-[#1F1F1F] p-1 rounded-full flex items-center">
//                     <button 
//                         onClick={() => setActiveTab('JOT/TRX LP')}
//                         className={`w-1/2 py-2 text-sm font-semibold rounded-full transition-all ${activeTab === 'JOT/TRX LP' ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white' : 'text-gray-400'}`}
//                     >
//                         JOT/TRX LP
//                     </button>
//                     <button 
//                         onClick={() => setActiveTab('JOT/USDT LP')}
//                         className={`w-1/2 py-2 text-sm font-semibold rounded-full transition-all ${activeTab === 'JOT/USDT LP' ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white' : 'text-gray-400'}`}
//                     >
//                         JOT/USDT LP
//                     </button>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default RightColumn;














//  -----------------  Responsive   ------------------------



import React, { useState } from 'react';

// --- Reusable Components & SVGs for this file ---

const SectionTitle = ({ children }) => (
    // Smaller font size on mobile, larger on medium screens and up
    <h1 className="text-3xl md:text-4xl font-normal text-white mb-10">{children}</h1>
);

const JOTIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="url(#grad_jot_right)" />
        <defs>
            <linearGradient id="grad_jot_right" x1="0" y1="0" x2="24" y2="24">
                <stop stopColor="#6B9EF0" /><stop offset="1" stopColor="#3C6CB4" />
            </linearGradient>
        </defs>
    </svg>
);

const USDTIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="#26A17B" />
        <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">T</text>
    </svg>
);

const JOTLPIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="12" fill="url(#grad_jot_lp_right)" />
        <defs>
            <linearGradient id="grad_jot_lp_right" x1="0" y1="0" x2="24" y2="24">
                <stop stopColor="#A855F7" /><stop offset="1" stopColor="#6366F1" />
            </linearGradient>
        </defs>
    </svg>
);

const MetamaskLogo = () => (
     <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
       {/* SVG Path Data */}
       <path d="M22.5 5.5C21.3 4.3 19.8 3.4 18.1 2.9C16.4 2.4 14.6 2.1 12.8 2.1C11.1 2.1 9.3 2.4 7.6 2.9C5.9 3.4 4.4 4.3 3.2 5.5C2 6.7 1.1 8.2 0.6 9.9C0.1 11.6 -0.1 13.4 0 15.2C0.1 17 0.4 18.8 1 20.5C2 22.8 3.7 24.8 5.9 26.2L6.8 26.8L7.6 27.3C7.6 27.3 7.7 27.4 7.8 27.4C8 27.5 8.2 27.6 8.4 27.6C8.6 27.6 8.8 27.5 9 27.4L10.3 26.6L10.9 26.2L11.1 26.1L11.1 26.1C11.1 26.1 11.1 26.1 11.1 26.1L11.1 26.1L11.2 26C11.3 25.9 11.3 25.9 11.4 25.8C11.4 25.8 11.5 25.7 11.5 25.6L12.3 24.3L13.2 25.6C13.2 25.7 13.3 25.8 13.3 25.8C13.4 25.9 13.5 25.9 13.5 26L13.6 26.1L13.6 26.1L13.6 26.1C13.6 26.1 13.6 26.1 13.6 26.1L13.8 26.2L14.4 26.6L15.7 27.4C15.9 27.5 16.1 27.6 16.3 27.6C16.5 27.6 16.7 27.5 16.9 27.4C17 27.4 17.1 27.3 17.1 27.3L17.9 26.8L18.8 26.2C21 24.8 22.7 22.8 23.7 20.5C24.3 18.8 24.6 17 24.7 15.2C24.8 13.4 24.6 11.6 24.1 9.9C23.6 8.2 22.7 6.7 21.5 5.5L22.5 5.5Z" fill="#E2761B"></path>
       <path d="M6.3 10.3L11.4 13.3L13.3 12.1L17.4 9.8L17.2 9.6L12.3 6.7L10.5 7.8L6.5 10.1L6.3 10.3Z" fill="#E2761B"></path>
       <path d="M17.4 9.8L13.3 12.1L13.6 12.6L15.1 15.2L15.2 15.5L15.4 15.5L18.6 13.7L21.4 12.1L17.4 9.8Z" fill="#D7C1B3"></path>
       <path d="M11.4 13.3L6.3 10.3L3.3 12.1L8.1 15.5L8.2 15.5L9.8 12.6L11.4 13.3Z" fill="#D7C1B3"></path>
       <path d="M15.1 15.2L13.6 12.6L13.3 12.1L11.4 13.3L9.8 12.6L8.2 15.5L8.1 15.5L8.1 15.5C8.8 16 9.6 16.4 10.4 16.6C10.7 16.7 11 16.8 11.3 16.9L12.3 17.4L13.4 16.9C13.7 16.8 14 16.7 14.3 16.6C15.1 16.4 15.9 16 16.6 15.5L16.6 15.5L15.1 15.2Z" fill="#233447"></path>
       <path d="M16.6 15.5L12.3 22.1L11.4 20.6L12.3 17.4L13.4 16.9L14.3 16.6C15.1 16.4 15.9 16 16.6 15.5Z" fill="#F6851B"></path>
       <path d="M8.1 15.5C8.8 16 9.6 16.4 10.4 16.6C11 16.8 11.7 16.9 12.3 16.9C12.3 16.9 12.3 17.4 12.3 17.4L11.4 20.6L10.5 22.1L8.1 15.5Z" fill="#E4761B"></path>
    </svg>
);

const RightColumn = () => {
    const [activeTab, setActiveTab] = useState('JOT/TRX LP');
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    return (
        // Add padding on mobile view, remove it on medium screens and up
        <section className="p-4 md:p-0">
            <SectionTitle>Buttons</SectionTitle>
            {/* Grid defaults to 1 column on mobile and becomes 3 columns on small screens and up */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                {/* Col 1: Filled Buttons */}
                <div className="space-y-4">
                    <p className="text-sm text-gray-400">Default</p>
                    <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 hover:opacity-90">Default</button>
                    <p className="text-sm text-gray-400">Default</p>
                    <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Hover</button>
                    <p className="text-sm text-gray-400">Default</p>
                    <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 ring-4 ring-blue-500/30">Focuse</button>
                    <p className="text-sm text-gray-400">Default</p>
                    <button className="w-full text-white font-semibold py-3 px-4 rounded-lg bg-gradient-to-r from-gray-700 to-gray-800 opacity-60 cursor-not-allowed">Disable</button>
                </div>

                {/* Col 2: Outlined Buttons */}
                <div className="space-y-4">
                    <p className="text-sm text-gray-400">Frame 292</p>
                    <button className="w-full text-gray-300 font-semibold py-3 px-4 rounded-lg border border-gray-600 hover:bg-gray-800">Default</button>
                    <p className="text-sm text-gray-400">Frame 293</p>
                    <button className="w-full text-cyan-400 font-semibold py-3 px-4 rounded-lg border border-cyan-400 bg-cyan-400/10">Hover</button>
                    <p className="text-sm text-gray-400">Frame 294</p>
                    <button className="w-full text-white font-semibold py-3 px-4 rounded-lg border border-gray-500 ring-4 ring-gray-500/30">Focuse</button>
                    <p className="text-sm text-gray-400">Frame 295</p>
                    <button className="w-full text-gray-500 font-semibold py-3 px-4 rounded-lg border border-gray-700 cursor-not-allowed">Disable</button>
                </div>

                {/* Col 3: Special Buttons */}
                <div className="space-y-4">
                    <p className="text-sm text-gray-400">JOT/USDT LP</p>
                    <div className="relative">
                        <button onClick={() => setDropdownOpen(!isDropdownOpen)} className="w-full flex items-center justify-between text-left text-white p-3 rounded-lg bg-[#272727] border border-gray-700">
                            <div className="flex items-center gap-2"><JOTIcon /> <span className="font-semibold">JOT</span></div>
                            <span className="text-gray-400">la...</span>
                        </button>
                        {isDropdownOpen && (
                            <div className="absolute top-full mt-2 w-full bg-[#272727] border border-gray-700 rounded-lg z-10 p-2 space-y-1">
                                <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-700/50 cursor-pointer"><JOTIcon /><span>JOT</span></div>
                                <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-700/50 cursor-pointer"><USDTIcon /><span>USDT</span></div>
                                <div className="flex items-center gap-2 p-2 rounded-md hover:bg-gray-700/50 cursor-pointer"><JOTLPIcon /><span>JOT/USDT LP</span></div>
                            </div>
                        )}
                    </div>
                    
                    <p className="text-sm text-gray-400 pt-4">Default</p>
                    <button className="w-full flex items-center justify-center gap-2 text-white font-semibold py-3 px-4 rounded-lg bg-[#272727]">
                        <MetamaskLogo />
                        <span className="font-sans text-lg font-bold tracking-widest">METAMASK</span>
                    </button>
                    <p className="text-sm text-gray-400">Hover</p>
                    <button className="w-full flex items-center justify-center gap-2 text-white font-semibold py-3 px-4 rounded-lg bg-transparent border border-gray-600 hover:border-gray-400">
                        <MetamaskLogo />
                        <span className="font-sans text-lg font-bold tracking-widest">METAMASK</span>
                    </button>
                </div>
            </div>

            {/* --- Reduce top margin significantly on mobile screens --- */}
            <div className="mt-16 md:mt-32 max-w-sm">
                 <div className="bg-[#1F1F1F] p-1 rounded-full flex items-center">
                    <button 
                        onClick={() => setActiveTab('JOT/TRX LP')}
                        className={`w-1/2 py-2 text-sm font-semibold rounded-full transition-all ${activeTab === 'JOT/TRX LP' ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white' : 'text-gray-400'}`}
                    >
                        JOT/TRX LP
                    </button>
                    <button 
                        onClick={() => setActiveTab('JOT/USDT LP')}
                        className={`w-1/2 py-2 text-sm font-semibold rounded-full transition-all ${activeTab === 'JOT/USDT LP' ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white' : 'text-gray-400'}`}
                    >
                        JOT/USDT LP
                    </button>
                </div>
            </div>
        </section>
    );
};

export default RightColumn;