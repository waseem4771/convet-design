
// import React from 'react';
// import LeftColumn from './LeftColumn';   // LeftColumn.js کا پاتھ
// import RightColumn from './RightColumn'; // RightColumn.js کا پاتھ

// function DesignSystem() {
//   return (
//     <div className="bg-black text-white font-sans min-h-screen p-10 md:p-16">
//       <main className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16">
//         <LeftColumn />
//         <RightColumn />
//       </main>
//     </div>
//   );
// }

// export default DesignSystem;







// ------------------ RESPONSIVE -------------------------


import React from 'react';
import LeftColumn from './LeftColumn';   // LeftColumn.js کا پاتھ
import RightColumn from './RightColumn'; // RightColumn.js کا پاتھ

function DesignSystem() {
  return (
    // Mobile padding reduced for better use of space on small screens
    <div className="bg-black text-white font-sans min-h-screen p-6 sm:p-10 md:p-16">
      <main className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-16">
        <LeftColumn />
        <RightColumn />
      </main>
    </div>
  );
}

export default DesignSystem;