
// // src/components/Desktop/StakingPage/ActiveStakes.jsx

// import React, { useState } from 'react';
// import StakeItem from './StakeItem'; // Naya component import karein

// // Loading spinner icon
// const SpinnerIcon = () => (
//     <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//     </svg>
// );

// // Random dummy data
// const initialStakesData = [
//   { id: 1, token1: 'JOT', token2: 'TRON', staked: '1,232.42', multiplier: '1.2x', poolPercentage: '36%', daysLeft: 0, rewards: '0' },
//   { id: 2, token1: 'JOT', token2: 'USDT', staked: '1,232.42', multiplier: '2.5x', poolPercentage: '36%', daysLeft: 50, rewards: '24.00' },
//   { id: 3, token1: 'JOT', token2: 'USDT', staked: '1,232.42', multiplier: '1x', poolPercentage: '36%', daysLeft: 0, rewards: '2,934.00' },
//   { id: 4, token1: 'JOT', token2: 'TRON', staked: '1,232.42', multiplier: '1.2x', poolPercentage: '36%', daysLeft: 0, rewards: '2,934.00' },
// ];

// const ActiveStakes = () => {
//   const [stakes, setStakes] = useState(initialStakesData);
//   const [isLoading, setIsLoading] = useState(false);

//   const handleLoadMore = () => {
//     setIsLoading(true);
//     setTimeout(() => {
//       // --- YAHAN TABDEELI KI GAYI HAI ---
//       // setStakes ko istemal kiya ja raha hai taake error na aaye.
//       // Yeh ek naya random stake list mein add kar dega.
//       const newStake = {
//         id: stakes.length + 1,
//         token1: 'JOT', token2: 'TRON',
//         staked: '500.00', multiplier: '1x', poolPercentage: '36%', daysLeft: 10, rewards: '150.00',
//       };
//       setStakes(prevStakes => [...prevStakes, newStake]);
//       setIsLoading(false);
//     }, 2000);
//   };
  
//   return (
//     <div className="mt-20">
//       <h2 className="text-xl font-semibold text-white mb-6">
//         My active stakes
//       </h2>
      
//       {stakes.length === 0 ? (
//         <div className="bg-[#1a1c29] border border-gray-800 rounded-xl p-6 flex justify-center items-center">
//           <p className="text-white font-medium">No active stakes</p>
//         </div>
//       ) : (
//         <>
//           <div className="space-y-4">
//             {stakes.map(stake => (
//               <StakeItem key={stake.id} stake={stake} />
//             ))}
//           </div>

//           <div className="flex justify-center mt-8">
//             <button 
//               onClick={handleLoadMore}
//               disabled={isLoading}
//               className="bg-[#1A1C29] border border-gray-700 text-white font-semibold py-2.5 px-6 rounded-lg flex items-center justify-center hover:bg-gray-700/50 disabled:opacity-50"
//             >
//               {isLoading ? <SpinnerIcon /> : 'Load more'}
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default ActiveStakes;








// --------------- responsive ---------------





// src/components/Desktop/StakingPage/ActiveStakes.jsx

import React, { useState } from 'react';
import StakeItem from './StakeItem'; // Naya component import karein

// Loading spinner icon
const SpinnerIcon = () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

// Random dummy data
const initialStakesData = [
  { id: 1, token1: 'JOT', token2: 'TRON', staked: '1,232.42', multiplier: '1.2x', poolPercentage: '36%', daysLeft: 0, rewards: '0' },
  { id: 2, token1: 'JOT', token2: 'USDT', staked: '1,232.42', multiplier: '2.5x', poolPercentage: '36%', daysLeft: 50, rewards: '24.00' },
  { id: 3, token1: 'JOT', token2: 'USDT', staked: '1,232.42', multiplier: '1x', poolPercentage: '36%', daysLeft: 0, rewards: '2,934.00' },
  { id: 4, token1: 'JOT', token2: 'TRON', staked: '1,232.42', multiplier: '1.2x', poolPercentage: '36%', daysLeft: 0, rewards: '2,934.00' },
];

const ActiveStakes = () => {
  const [stakes, setStakes] = useState(initialStakesData);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newStake = {
        id: stakes.length + 1,
        token1: 'JOT', token2: 'TRON',
        staked: '500.00', multiplier: '1x', poolPercentage: '36%', daysLeft: 10, rewards: '150.00',
      };
      setStakes(prevStakes => [...prevStakes, newStake]);
      setIsLoading(false);
    }, 2000);
  };
  
  return (
    // Mobile screen par oopar se margin thora kam kiya gaya hai (mt-16)
    // Desktop screen (lg and above) par margin waisa hi (mt-20) rakha gaya hai
    <div className="mt-16 lg:mt-20">
      <h2 className="text-xl font-semibold text-white mb-6">
        My active stakes
      </h2>
      
      {stakes.length === 0 ? (
        <div className="bg-[#1a1c29] border border-gray-800 rounded-xl p-6 flex justify-center items-center">
          <p className="text-white font-medium">No active stakes</p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {stakes.map(stake => (
              <StakeItem key={stake.id} stake={stake} />
            ))}
          </div>

          <div className="flex justify-center mt-8">
            <button 
              onClick={handleLoadMore}
              disabled={isLoading}
              className="bg-[#1A1C29] border border-gray-700 text-white font-semibold py-2.5 px-6 rounded-lg flex items-center justify-center hover:bg-gray-700/50 disabled:opacity-50"
            >
              {isLoading ? <SpinnerIcon /> : 'Load more'}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ActiveStakes;