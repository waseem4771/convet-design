
// import React from 'react';
// // Icons library
// import { 
//     FaDiscord, FaGithub, FaRedditAlien, FaTwitter, FaYoutube, FaLinkedin 
// } from 'react-icons/fa';
// import { SiMedium } from 'react-icons/si';
// import { 
//     IoSettingsOutline, IoExitOutline, IoGridOutline, IoPaperPlaneOutline, 
//     IoInformationCircleOutline, IoClose, IoChevronDown 
// } from 'react-icons/io5';
// import { GrStackOverflow } from "react-icons/gr";

// // --- Icons.js سے تمام آئیکنز اور لوگوز امپورٹ کریں ---
// import { 
//     Coin1, Coin2, Coin3, Coin4, Coin5, Coin6, 
//     LithosphereIcon, LoadingSpinner, HandIcon,
//     TronLinkLogo, 
//     MetamaskWalletLogo, WalletConnectLogo, JOTIcon 
// } from './Icons'; // پاتھ کو اپنے پروجیکٹ کے مطابق ایڈجسٹ کریں

// // --- Reusable Components ---
// const SectionTitle = ({ children }) => (
//     <h1 className="text-4xl font-normal text-white mb-10">{children}</h1>
// );

// const SubHeading = ({ children }) => (
//     <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold mb-3">
//         <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
//             <path d="M6 0L12 6L6 12L0 6L6 0Z" fill="currentColor"/>
//         </svg>
//         <span>{children}</span>
//     </div>
// );

// const LeftColumn = () => {
//     return (
//         <section>
//             {/* ICONS SECTION */}
//             <div className="mb-16">
//                 <SectionTitle>Icons</SectionTitle>
//                 <div className="space-y-8">
//                     {/* Coin & Lithosphere Section */}
//                     <div className="flex items-start gap-12">
//                         <div>
//                             <SubHeading>COIN</SubHeading>
//                             <div className="flex items-center gap-4 p-4 border border-dashed border-purple-500 rounded-lg">
//                                 <Coin1 /><Coin2 /><Coin3 /><Coin4 /><Coin5 /><Coin6 />
//                             </div>
//                         </div>
//                         <div className="pt-1">
//                              <SubHeading>...</SubHeading>
//                              <div className="flex items-center gap-3">
//                                 <LithosphereIcon />
//                                 <img src="/Logo/Lithosphere.png" alt="Lithosphere" className="h-4" />
//                              </div>
//                         </div>
//                     </div>
//                     {/* Social Icons */}
//                     <div>
//                         <SubHeading>...</SubHeading>
//                         <div className="flex items-center gap-5 text-xl text-gray-400">
//                             <FaDiscord className="cursor-pointer hover:text-white"/>
//                             <FaGithub className="cursor-pointer hover:text-white"/>
//                             <FaRedditAlien className="cursor-pointer hover:text-white"/>
//                             <FaTwitter className="cursor-pointer hover:text-white"/>
//                             <FaYoutube className="cursor-pointer hover:text-white"/>
//                             <FaLinkedin className="cursor-pointer hover:text-white"/>
//                             <SiMedium className="cursor-pointer hover:text-white"/>
//                             <HandIcon className="cursor-pointer hover:text-white w-5 h-5"/>
//                             <GrStackOverflow className="cursor-pointer hover:text-white"/>
//                         </div>
//                     </div>
//                      {/* Other Icons */}
//                     <div>
//                         <SubHeading>r...</SubHeading>
//                         <div className="flex items-center gap-5 text-xl text-blue-400">
//                             <LoadingSpinner />
//                             <IoSettingsOutline className="cursor-pointer hover:text-white"/>
//                             <IoExitOutline className="cursor-pointer hover:text-white"/>
//                             <IoGridOutline className="cursor-pointer hover:text-white"/>
//                             <GrStackOverflow className="cursor-pointer hover:text-white"/>
//                             <IoPaperPlaneOutline className="cursor-pointer hover:text-white"/>
//                             <IoInformationCircleOutline className="cursor-pointer hover:text-white"/>
//                             <IoClose className="cursor-pointer hover:text-white"/>
//                             <IoChevronDown className="cursor-pointer hover:text-white"/>
//                         </div>
//                     </div>
//                     {/* Wallet Logos */}
//                     <div>
//                         <SubHeading>logos:metamask</SubHeading>
//                         <div className="flex items-center gap-10">
//                            <TronLinkLogo />
//                            <MetamaskWalletLogo />
//                            <WalletConnectLogo />
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* INPUT SECTION */}
//             <div>
//                 <SectionTitle>Input</SectionTitle>
//                  <SubHeading>Input</SubHeading>
//                 <div className="p-4 border border-dashed border-purple-500 rounded-lg space-y-4 max-w-md">
//                     {/* Input Field 1 */}
//                     <div className="flex items-center bg-black border border-zinc-800 rounded-2xl p-3 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
//                         <input type="text" defaultValue="0.00" className="w-full bg-transparent text-2xl text-white placeholder-gray-500 focus:outline-none px-2" />
//                         <button className="bg-yellow-600/50 text-yellow-400 text-sm font-bold px-4 py-2 rounded-lg mx-3">MAX</button>
//                         <div className="flex items-center gap-2 bg-[#1C1C1C] p-2 rounded-lg cursor-pointer">
//                             <IoChevronDown className="text-gray-400 text-xs" />
//                             <span className="font-semibold text-white">JOT</span>
//                             <IoChevronDown className="text-gray-400 text-xs" />
//                         </div>
//                     </div>
//                     {/* Input Field 2 */}
//                     <div className="flex items-center bg-black border border-zinc-800 rounded-2xl p-3 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
//                         <input type="text" defaultValue="0.00" className="w-full bg-transparent text-2xl text-white placeholder-gray-500 focus:outline-none px-2" />
//                         <button className="bg-yellow-600/50 text-yellow-400 text-sm font-bold px-4 py-2 rounded-lg mx-3">MAX</button>
//                         <div className="flex items-center gap-2 bg-[#1C1C1C] p-2 rounded-lg cursor-pointer">
//                            <JOTIcon />
//                            <span className="font-semibold text-white">JOT</span>
//                            <IoChevronDown className="text-gray-400 text-xs" />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default LeftColumn;











// -------------------- Resposive -----------------------------



import React from 'react';
// Icons library
import { 
    FaDiscord, FaGithub, FaRedditAlien, FaTwitter, FaYoutube, FaLinkedin 
} from 'react-icons/fa';
import { SiMedium } from 'react-icons/si';
import { 
    IoSettingsOutline, IoExitOutline, IoGridOutline, IoPaperPlaneOutline, 
    IoInformationCircleOutline, IoClose, IoChevronDown 
} from 'react-icons/io5';
import { GrStackOverflow } from "react-icons/gr";

// --- Import all icons and logos from Icons.js ---
import { 
    Coin1, Coin2, Coin3, Coin4, Coin5, Coin6, 
    LithosphereIcon, LoadingSpinner, HandIcon,
    TronLinkLogo, 
    MetamaskWalletLogo, WalletConnectLogo, JOTIcon 
} from './Icons'; // Adjust the path according to your project structure

// --- Reusable Components ---
const SectionTitle = ({ children }) => (
    // Smaller font size on mobile, larger on medium screens and up
    <h1 className="text-3xl md:text-4xl font-normal text-white mb-10">{children}</h1>
);

const SubHeading = ({ children }) => (
    <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold mb-3">
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 0L12 6L6 12L0 6L6 0Z" fill="currentColor"/>
        </svg>
        <span>{children}</span>
    </div>
);

const LeftColumn = () => {
    return (
        // Add padding on mobile view, remove it on medium screens and up
        <section className="p-4 md:p-0">
            {/* ICONS SECTION */}
            <div className="mb-16">
                <SectionTitle>Icons</SectionTitle>
                <div className="space-y-8">
                    {/* Coin & Lithosphere Section */}
                    {/* Stack vertically on mobile, horizontally on medium screens and up */}
                    <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
                        <div>
                            <SubHeading>COIN</SubHeading>
                            {/* Allow icons to wrap on smaller screens */}
                            <div className="flex flex-wrap items-center gap-4 p-4 border border-dashed border-purple-500 rounded-lg">
                                <Coin1 /><Coin2 /><Coin3 /><Coin4 /><Coin5 /><Coin6 />
                            </div>
                        </div>
                        <div className="pt-1">
                             <SubHeading>...</SubHeading>
                             <div className="flex items-center gap-3">
                                <LithosphereIcon />
                                <img src="/Logo/Lithosphere.png" alt="Lithosphere" className="h-4" />
                             </div>
                        </div>
                    </div>
                    {/* Social Icons */}
                    <div>
                        <SubHeading>...</SubHeading>
                        {/* Allow icons to wrap on smaller screens */}
                        <div className="flex flex-wrap items-center gap-5 text-xl text-gray-400">
                            <FaDiscord className="cursor-pointer hover:text-white"/>
                            <FaGithub className="cursor-pointer hover:text-white"/>
                            <FaRedditAlien className="cursor-pointer hover:text-white"/>
                            <FaTwitter className="cursor-pointer hover:text-white"/>
                            <FaYoutube className="cursor-pointer hover:text-white"/>
                            <FaLinkedin className="cursor-pointer hover:text-white"/>
                            <SiMedium className="cursor-pointer hover:text-white"/>
                            <HandIcon className="cursor-pointer hover:text-white w-5 h-5"/>
                            <GrStackOverflow className="cursor-pointer hover:text-white"/>
                        </div>
                    </div>
                     {/* Other Icons */}
                    <div>
                        <SubHeading>r...</SubHeading>
                         {/* Allow icons to wrap on smaller screens */}
                        <div className="flex flex-wrap items-center gap-5 text-xl text-blue-400">
                            <LoadingSpinner />
                            <IoSettingsOutline className="cursor-pointer hover:text-white"/>
                            <IoExitOutline className="cursor-pointer hover:text-white"/>
                            <IoGridOutline className="cursor-pointer hover:text-white"/>
                            <GrStackOverflow className="cursor-pointer hover:text-white"/>
                            <IoPaperPlaneOutline className="cursor-pointer hover:text-white"/>
                            <IoInformationCircleOutline className="cursor-pointer hover:text-white"/>
                            <IoClose className="cursor-pointer hover:text-white"/>
                            <IoChevronDown className="cursor-pointer hover:text-white"/>
                        </div>
                    </div>
                    {/* Wallet Logos */}
                    <div>
                        <SubHeading>logos:metamask</SubHeading>
                        {/* Allow logos to wrap and adjust gap for smaller screens */}
                        <div className="flex flex-wrap items-center gap-8 md:gap-10">
                           <TronLinkLogo />
                           <MetamaskWalletLogo />
                           <WalletConnectLogo />
                        </div>
                    </div>
                </div>
            </div>

            {/* INPUT SECTION */}
            <div>
                <SectionTitle>Input</SectionTitle>
                 <SubHeading>Input</SubHeading>
                <div className="p-4 border border-dashed border-purple-500 rounded-lg space-y-4 max-w-md">
                    
                    {/* --- FIX START --- */}
                    {/* Input Field 1 */}
                    {/* Reduced padding on the container for mobile */}
                    <div className="flex items-center bg-black border border-zinc-800 rounded-2xl p-2 md:p-3 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
                        {/* Replaced 'w-full' with 'flex-grow' and 'min-w-0' to allow proper shrinking. */}
                        <input type="text" defaultValue="0.00" className="flex-grow min-w-0 bg-transparent text-lg md:text-2xl text-white placeholder-gray-500 focus:outline-none px-2" />
                        
                        {/* Made button more compact on mobile */}
                        <button className="bg-yellow-600/50 text-yellow-400 text-xs font-bold px-3 py-1.5 md:px-4 md:py-2 rounded-lg mx-2 shrink-0">MAX</button>
                        
                        {/* Made selector more compact on mobile */}
                        <div className="flex items-center gap-1 md:gap-2 bg-[#1C1C1C] p-2 rounded-lg cursor-pointer shrink-0">
                            <IoChevronDown className="text-gray-400 text-xs" />
                            <span className="font-semibold text-sm md:text-base text-white">JOT</span>
                            <IoChevronDown className="text-gray-400 text-xs" />
                        </div>
                    </div>

                    {/* Input Field 2 */}
                    {/* Reduced padding on the container for mobile */}
                    <div className="flex items-center bg-black border border-zinc-800 rounded-2xl p-2 md:p-3 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
                         {/* Replaced 'w-full' with 'flex-grow' and 'min-w-0' to allow proper shrinking. */}
                        <input type="text" defaultValue="0.00" className="w-full min-w-0 bg-transparent text-lg md:text-2xl text-white placeholder-gray-500 focus:outline-none px-2" />
                        
                        {/* Made button more compact on mobile */}
                        <button className="bg-yellow-600/50 text-yellow-400 text-xs font-bold px-3 py-1.5 md:px-4 md:py-2 rounded-lg mx-2 shrink-0">MAX</button>
                        
                        {/* Made selector more compact on mobile */}
                        <div className="flex items-center gap-1 md:gap-2 bg-[#1C1C1C] p-2 rounded-lg cursor-pointer shrink-0">
                           <JOTIcon />
                           <span className="font-semibold text-sm md:text-base text-white">JOT</span>
                           <IoChevronDown className="text-gray-400 text-xs" />
                        </div>
                    </div>
                    {/* --- FIX END --- */}

                </div>
            </div>
        </section>
    );
};

export default LeftColumn;