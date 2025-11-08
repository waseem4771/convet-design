

// import React from 'react';
// import './ColorPalette.css'; // Import the CSS file to hide the scrollbar

// // Data for all the color swatches
// const colorsData = [
//     // Removed the purple border from the Stroke card by making it transparent
//     { name: 'Stroke', hex: '#272727', rgb: 'R39 G39 B39', className: 'bg-[#272727]', border: 'border-2 border-transparent' },
//     { name: 'Accent', hex: '#-', rgb: 'R- G- B-', className: 'bg-gradient-to-br from-blue-500 to-cyan-400', border: 'border-2 border-transparent' },
//     { name: 'Grey 2', hex: '#6F6F6F', rgb: 'R111 G111 B111', className: 'bg-[#6F6F6F]', border: 'border-2 border-transparent' },
//     { name: 'Grey 1', hex: '#7E7E7E', rgb: 'R126 G126 B126', className: 'bg-[#7E7E7E]', border: 'border-2 border-transparent' },
//     { name: 'Bg Card', hex: '#1F1F1F', rgb: 'R31 G31 B31', className: 'bg-[#1F1F1F]', border: 'border-2 border-transparent' },
//     { name: 'Wh', hex: '#F5F5F5', rgb: 'R245 G245 B245', className: 'bg-[#F5F5F5]', border: 'border-2 border-transparent' },
//     { name: 'Blue', hex: '#6B9EF0', rgb: 'R107 G158 B240', className: 'bg-[#6B9EF0]', border: 'border-2 border-transparent' },
//     { name: 'Black/bg', hex: '#121212', rgb: 'R18 G18 B18', className: 'bg-[#121212]', border: 'border-2 border-transparent' }
// ];

// // Reusable component for a single color card
// const ColorCard = ({ name, hex, rgb, className, border }) => {
//     return (
//         // flex-shrink-0 prevents the card from shrinking
//         <div className="flex-shrink-0 w-40 rounded-xl overflow-hidden bg-white">
//              {/* Color box */}
//             <div className={`h-36 ${className} ${border}`}></div>
            
//             {/* Information section */}
//             <div className="p-3">
//                 {/* Card title */}
//                 <h3 className="font-semibold text-black text-xs">{name}</h3>
//                 <div className="w-5 h-0.5 bg-gray-300 my-1"></div>
//                 {/* Detail text */}
//                 <p className="text-gray-500 text-[11px] leading-tight">{hex}</p>
//                 <p className="text-gray-500 text-[11px] leading-tight">{rgb}</p>
//             </div>
//         </div>
//     );
// };


// // Main component to display the color palette
// const ColorPalette = () => {
//   return (
//     // میں نے 'min-h-screen' اور 'p-10' کو تبدیل کر دیا ہے
//     <div className="bg-black px-10 pt-10 pb-24 font-sans">
//       {/* Main heading - Margin-bottom increased from mb-12 to mb-16 */}
//       <h1 className="text-4xl font-normal text-white mb-16">Colors</h1>
      
//       {/* Row of color cards */}
//       <div className="flex flex-row gap-x-6 overflow-x-auto no-scrollbar pb-4">
//         {colorsData.map((color) => (
//           <ColorCard 
//             key={color.name}
//             name={color.name}
//             hex={color.hex}
//             rgb={color.rgb}
//             className={color.className}
//             border={color.border}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ColorPalette;













// ------------------------------- Responsive --------------------------------




import React from 'react';
import './ColorPalette.css'; // Import the CSS file to hide the scrollbar

// Data for all the color swatches
const colorsData = [
    { name: 'Stroke', hex: '#272727', rgb: 'R39 G39 B39', className: 'bg-[#272727]', border: 'border-2 border-transparent' },
    { name: 'Accent', hex: '#-', rgb: 'R- G- B-', className: 'bg-gradient-to-br from-blue-500 to-cyan-400', border: 'border-2 border-transparent' },
    { name: 'Grey 2', hex: '#6F6F6F', rgb: 'R111 G111 B111', className: 'bg-[#6F6F6F]', border: 'border-2 border-transparent' },
    { name: 'Grey 1', hex: '#7E7E7E', rgb: 'R126 G126 B126', className: 'bg-[#7E7E7E]', border: 'border-2 border-transparent' },
    { name: 'Bg Card', hex: '#1F1F1F', rgb: 'R31 G31 B31', className: 'bg-[#1F1F1F]', border: 'border-2 border-transparent' },
    { name: 'Wh', hex: '#F5F5F5', rgb: 'R245 G245 B245', className: 'bg-[#F5F5F5]', border: 'border-2 border-transparent' },
    { name: 'Blue', hex: '#6B9EF0', rgb: 'R107 G158 B240', className: 'bg-[#6B9EF0]', border: 'border-2 border-transparent' },
    { name: 'Black/bg', hex: '#121212', rgb: 'R18 G18 B18', className: 'bg-[#121212]', border: 'border-2 border-transparent' }
];

// Reusable component for a single color card (Updated with responsive classes)
const ColorCard = ({ name, hex, rgb, className, border }) => {
    return (
        // Mobile par card ka size chota kiya gaya hai (w-32), desktop par w-40
        <div className="flex-shrink-0 w-32 sm:w-40 rounded-xl overflow-hidden bg-white">
             {/* Mobile par color box ki height kam ki gayi hai (h-28), desktop par h-36 */}
            <div className={`h-28 sm:h-36 ${className} ${border}`}></div>
            
            <div className="p-3">
                <h3 className="font-semibold text-black text-xs">{name}</h3>
                <div className="w-5 h-0.5 bg-gray-300 my-1"></div>
                <p className="text-gray-500 text-[11px] leading-tight">{hex}</p>
                <p className="text-gray-500 text-[11px] leading-tight">{rgb}</p>
            </div>
        </div>
    );
};


// Main component to display the color palette (Updated with responsive classes)
const ColorPalette = () => {
  return (
    // Padding ko mobile ke liye adjust kiya gaya hai (px-4), desktop par px-10
    <div className="bg-black px-4 sm:px-10 pt-10 pb-24 font-sans">
      {/* Heading ka size aur margin mobile ke liye adjust kiya gaya hai */}
      <h1 className="text-3xl sm:text-4xl font-normal text-white mb-10 sm:mb-16">Colors</h1>
      
      {/* Row of color cards */}
      <div className="flex flex-row gap-x-4 sm:gap-x-6 overflow-x-auto no-scrollbar pb-4">
        {colorsData.map((color) => (
          <ColorCard 
            key={color.name}
            name={color.name}
            hex={color.hex}
            rgb={color.rgb}
            className={color.className}
            border={color.border}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPalette;