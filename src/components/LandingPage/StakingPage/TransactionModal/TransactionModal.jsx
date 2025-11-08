// // src/components/Desktop/StakingPage/TransactionModal.jsx

// import React from 'react';
// import { IoClose } from 'react-icons/io5';
// import { FaExternalLinkAlt } from 'react-icons/fa';

// // --- ICONS ---
// const SpinnerIcon = () => (
//     <div className="w-20 h-20 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
// );
// const ExclamationIcon = () => (
//     <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center">
//         <span className="text-blue-400 text-5xl font-bold">!</span>
//     </div>
// );
// const CheckmarkIcon = () => (
//     <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center">
//         <svg className="w-12 h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//         </svg>
//     </div>
// );


// const TransactionModal = ({ isOpen, onClose, onRetry, step, status }) => {
//     if (!isOpen) return null;

//     const titles = {
//         approve: { step: 'STEP 1/2', action: 'APPROVE' },
//         send: { step: 'STEP 2/2', action: 'SEND' },
//     };

//     const currentTitle = titles[step];

//     const renderContent = () => {
//         switch (status) {
//             case 'pending':
//                 return (
//                     <>
//                         <SpinnerIcon />
//                         <h3 className="text-xl font-semibold text-white mt-4">
//                             Please press "{step === 'approve' ? 'Approve' : 'Send'}" button in Metamask extension
//                         </h3>
//                         <p className="text-gray-400 text-sm text-center mt-4">
//                             {step === 'approve'
//                                 ? 'BEP-20 tokens are deployed with functionality that allows other smart contracts to move tokens. By approving the smart contracts, it now has permission to execute the peer to peer swapping behavior on your behalf.'
//                                 : 'Your USDT will be transferred from your wallet to the contract address'}
//                         </p>
//                     </>
//                 );
//             case 'rejected':
//                 return (
//                     <>
//                         <ExclamationIcon />
//                         <h3 className="text-xl font-semibold text-white mt-4 text-center">
//                             You rejected {step} transaction in Metamask. Press {step === 'approve' ? 'Approve' : 'Send'} again to start over or close this window.
//                         </h3>
//                         <p className="text-gray-400 text-sm text-center mt-4">
//                             BEP-20 tokens are deployed with functionality... (baqi text yahan aayega)
//                         </p>
//                         <button onClick={onRetry} className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 rounded-lg">
//                             {step === 'approve' ? 'Approve again' : 'Send again'}
//                         </button>
//                     </>
//                 );
//             case 'success':
//                 return (
//                     <>
//                         <CheckmarkIcon />
//                         <h3 className="text-2xl font-semibold text-white mt-4">Sent</h3>
//                         <p className="text-gray-400 text-sm mt-2">It takes some time for transaction to get confirmed.</p>
//                         <div className="w-full bg-[#0D0D11] border border-gray-700 p-3 mt-6 rounded-lg flex justify-between items-center">
//                             <a href="#" className="text-blue-400 text-sm truncate hover:underline">
//                                 https://bscscan.com/tx/0xde...e596
//                             </a>
//                             <FaExternalLinkAlt className="text-gray-400 ml-2" />
//                         </div>
//                     </>
//                 );
//             default:
//                 return null;
//         }
//     };

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
//             <div className="bg-[#1A1C29] text-white p-8 rounded-2xl shadow-lg w-full max-w-md flex flex-col items-center">
//                 <div className="w-full flex justify-between items-start">
//                     <div className="text-left">
//                         <p className="text-gray-400 text-sm">{currentTitle.step}</p>
//                         <p className="text-blue-400 font-bold text-lg">{currentTitle.action}</p>
//                     </div>
//                     {status !== 'pending' && (
//                         <button onClick={onClose} className="text-gray-400 hover:text-white">
//                             <IoClose size={28} />
//                         </button>
//                     )}
//                 </div>
//                 <div className="w-full flex flex-col items-center mt-8">
//                     {renderContent()}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default TransactionModal;












//------------- responsive  -------------------------------




// src/components/Desktop/StakingPage/TransactionModal/TransactionModal.jsx

import React from 'react';
import { IoClose } from 'react-icons/io5';
import { FaExternalLinkAlt } from 'react-icons/fa';

// --- ICONS (Mobile ke liye size adjust kiya gaya hai) ---
const SpinnerIcon = () => (
    <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
);
const ExclamationIcon = () => (
    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-500/20 flex items-center justify-center">
        <span className="text-blue-400 text-4xl sm:text-5xl font-bold">!</span>
    </div>
);
const CheckmarkIcon = () => (
    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-500/20 flex items-center justify-center">
        <svg className="w-10 h-10 sm:w-12 sm:h-12 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
    </div>
);


const TransactionModal = ({ isOpen, onClose, onRetry, step, status }) => {
    if (!isOpen) return null;

    const titles = {
        approve: { step: 'STEP 1/2', action: 'APPROVE' },
        send: { step: 'STEP 2/2', action: 'SEND' },
    };

    const currentTitle = titles[step];

    const renderContent = () => {
        switch (status) {
            case 'pending':
                return (
                    <>
                        <SpinnerIcon />
                        {/* Font size mobile ke liye adjust kiya gaya hai */}
                        <h3 className="text-lg sm:text-xl font-semibold text-white mt-4 text-center">
                            Please press "{step === 'approve' ? 'Approve' : 'Send'}" button in Metamask extension
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm text-center mt-4">
                            {step === 'approve'
                                ? 'BEP-20 tokens are deployed with functionality that allows other smart contracts to move tokens. By approving the smart contracts, it now has permission to execute the peer to peer swapping behavior on your behalf.'
                                : 'Your USDT will be transferred from your wallet to the contract address'}
                        </p>
                    </>
                );
            case 'rejected':
                return (
                    <>
                        <ExclamationIcon />
                        <h3 className="text-lg sm:text-xl font-semibold text-white mt-4 text-center">
                            You rejected {step} transaction in Metamask. Press {step === 'approve' ? 'Approve' : 'Send'} again to start over or close this window.
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm text-center mt-4">
                            BEP-20 tokens are deployed with functionality... (baqi text yahan aayega)
                        </p>
                        <button onClick={onRetry} className="w-full mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3 rounded-lg">
                            {step === 'approve' ? 'Approve again' : 'Send again'}
                        </button>
                    </>
                );
            case 'success':
                return (
                    <>
                        <CheckmarkIcon />
                        <h3 className="text-xl sm:text-2xl font-semibold text-white mt-4">Sent</h3>
                        <p className="text-gray-400 text-sm mt-2">It takes some time for transaction to get confirmed.</p>
                        <div className="w-full bg-[#0D0D11] border border-gray-700 p-3 mt-6 rounded-lg flex justify-between items-center">
                            <a href="#" className="text-blue-400 text-sm truncate hover:underline">
                                https://bscscan.com/tx/0xde...e596
                            </a>
                            <FaExternalLinkAlt className="text-gray-400 ml-2" />
                        </div>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            {/* Modal ki padding mobile ke liye adjust ki gayi hai (p-6) */}
            <div className="bg-[#1A1C29] text-white p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-md flex flex-col items-center">
                <div className="w-full flex justify-between items-start">
                    <div className="text-left">
                        <p className="text-gray-400 text-sm">{currentTitle.step}</p>
                        <p className="text-blue-400 font-bold text-lg">{currentTitle.action}</p>
                    </div>
                    {status !== 'pending' && (
                        <button onClick={onClose} className="text-gray-400 hover:text-white -mt-2 -mr-2">
                            <IoClose size={28} />
                        </button>
                    )}
                </div>
                {/* Oopar se margin mobile ke liye kam kiya gaya hai (mt-6) */}
                <div className="w-full flex flex-col items-center mt-6 sm:mt-8">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default TransactionModal;