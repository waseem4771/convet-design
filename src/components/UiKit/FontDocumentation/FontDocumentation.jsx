
// import React from 'react';

// // All font style data from the image is stored here
// const fontStyles = [
//     {
//         previewText: 'H1',
//         name: 'H1',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 36,
//         lhlhUnit: 'Auto',
//         lslsUnit: '4.5%',
//         previewClass: 'text-[36px] font-semibold' 
//     },
//     {
//         previewText: 'label',
//         name: 'label',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 16,
//         lhlhUnit: 'Auto',
//         lslsUnit: '1%',
//         previewClass: 'text-[16px] font-semibold'
//     },
//     {
//         previewText: 'Button',
//         name: 'Button',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 15,
//         lhlhUnit: 'Auto',
//         lslsUnit: '4.5%',
//         previewClass: 'text-[15px] font-semibold'
//     },
//     {
//         previewText: 'Text',
//         name: 'Text',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 16,
//         lhlhUnit: '24px',
//         lslsUnit: '0%',
//         previewClass: 'text-[16px] font-semibold'
//     },
//     {
//         previewText: 'Number H1',
//         name: 'Number H1',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 30,
//         lhlhUnit: 'Auto',
//         lslsUnit: '0%',
//         previewClass: 'text-[30px] font-semibold'
//     },
//     {
//         previewText: 'Number 2',
//         name: 'Number 2',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 24,
//         lhlhUnit: 'Auto',
//         lslsUnit: '0%',
//         previewClass: 'text-[24px] font-semibold'
//     },
//     {
//         previewText: 'Number 3',
//         name: 'Number 3',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 20,
//         lhlhUnit: 'Auto',
//         lslsUnit: '0%',
//         previewClass: 'text-[20px] font-semibold'
//     },
//     {
//         previewText: 'Caption/label',
//         name: 'Caption/label',
//         family: 'Product Sans',
//         weight: 'Regular',
//         size: 14,
//         lhlhUnit: 'Auto',
//         lslsUnit: '0%',
//         previewClass: 'text-[14px] font-semibold'
//     }
// ];


// const FontDocumentation = () => {
//   return (
//     // میں نے یہاں 'min-h-screen' کو ہٹا دیا ہے اور پیڈنگ کو تبدیل کیا ہے
//     <div className="bg-black text-gray-300 py-16 px-16 font-sans">
//       {/* Main heading */}
//       <h1 className="text-4xl font-normal text-white mb-4">Font</h1>
//       <p className="text-purple-400 text-sm mb-12">◆ @FontDocTemplate</p>

//       {/* Container for the entire documentation table */}
//       <div>
//         {/* HEADER ROW */}
//         <div className="grid grid-cols-12 gap-8">
//           {/* Left Header */}
//           <div className="col-span-3">
//             <p className="text-gray-400 text-sm">Preview</p>
//             <p className="text-gray-400 text-sm mt-8">Frame</p>
//           </div>
//           {/* Right Header */}
//           <div className="col-span-9 grid grid-cols-6 gap-4 text-gray-400 text-sm">
//             <div>Name</div>
//             <div>Family</div>
//             <div>Weight</div>
//             <div>Size</div>
//             <div>LHLHUnit</div>
//             <div>LSLSUnit</div>
//           </div>
//         </div>

//         {/* BODY ROWS */}
//         <div className="mt-12 space-y-6">
//           {fontStyles.map(style => (
//             <div key={style.name} className="grid grid-cols-12 gap-8 items-baseline">
//               {/* Left Column: Preview Text */}
//               <div className={`col-span-3 ${style.previewClass}`}>
//                 {style.previewText}
//               </div>
              
//               {/* Right Column: Details */}
//               <div className="col-span-9 grid grid-cols-6 gap-4 items-baseline text-xs font-semibold">
//                   <div>{style.name}</div>
//                   <div>{style.family}</div>
//                   <div>{style.weight}</div>
//                   <div>{style.size}</div>
//                   <div>{style.lhlhUnit}</div>
//                   <div>{style.lslsUnit}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FontDocumentation;










// -------------------------- Responsive -----------------------------------



import React from 'react';

// All font style data from the image is stored here
const fontStyles = [
    {
        previewText: 'H1',
        name: 'H1',
        family: 'Product Sans',
        weight: 'Regular',
        size: 36,
        lhlhUnit: 'Auto',
        lslsUnit: '4.5%',
        // Font size is made responsive for smaller screens
        previewClass: 'text-[28px] sm:text-[36px] font-semibold text-white' 
    },
    {
        previewText: 'label',
        name: 'label',
        family: 'Product Sans',
        weight: 'Regular',
        size: 16,
        lhlhUnit: 'Auto',
        lslsUnit: '1%',
        previewClass: 'text-[16px] font-semibold text-white'
    },
    {
        previewText: 'Button',
        name: 'Button',
        family: 'Product Sans',
        weight: 'Regular',
        size: 15,
        lhlhUnit: 'Auto',
        lslsUnit: '4.5%',
        previewClass: 'text-[15px] font-semibold text-white'
    },
    {
        previewText: 'Text',
        name: 'Text',
        family: 'Product Sans',
        weight: 'Regular',
        size: 16,
        lhlhUnit: '24px',
        lslsUnit: '0%',
        previewClass: 'text-[16px] font-semibold text-white'
    },
    {
        previewText: 'Number H1',
        name: 'Number H1',
        family: 'Product Sans',
        weight: 'Regular',
        size: 30,
        lhlhUnit: 'Auto',
        lslsUnit: '0%',
        // Font size is made responsive for smaller screens
        previewClass: 'text-[24px] sm:text-[30px] font-semibold text-white'
    },
    {
        previewText: 'Number 2',
        name: 'Number 2',
        family: 'Product Sans',
        weight: 'Regular',
        size: 24,
        lhlhUnit: 'Auto',
        lslsUnit: '0%',
        // Font size is made responsive for smaller screens
        previewClass: 'text-[22px] sm:text-[24px] font-semibold text-white'
    },
    {
        previewText: 'Number 3',
        name: 'Number 3',
        family: 'Product Sans',
        weight: 'Regular',
        size: 20,
        lhlhUnit: 'Auto',
        lslsUnit: '0%',
        previewClass: 'text-[20px] font-semibold text-white'
    },
    {
        previewText: 'Caption/label',
        name: 'Caption/label',
        family: 'Product Sans',
        weight: 'Regular',
        size: 14,
        lhlhUnit: 'Auto',
        lslsUnit: '0%',
        previewClass: 'text-[14px] font-semibold text-white'
    }
];


const FontDocumentation = () => {
  return (
    // Adjust padding for different screen sizes
    <div className="bg-black text-gray-300 py-12 px-4 sm:px-8 md:px-16 font-sans">
      {/* Main heading */}
      {/* Responsive font size for the main title */}
      <h1 className="text-3xl md:text-4xl font-normal text-white mb-4">Font</h1>
      <p className="text-purple-400 text-sm mb-12">◆ @FontDocTemplate</p>

      {/* Container for the entire documentation table */}
      <div>
        {/* HEADER ROW - Hidden on mobile, visible on medium screens and up */}
        <div className="hidden md:grid md:grid-cols-12 gap-8">
          {/* Left Header */}
          <div className="col-span-3">
            <p className="text-gray-400 text-sm">Preview</p>
            <p className="text-gray-400 text-sm mt-8">Frame</p>
          </div>
          {/* Right Header */}
          <div className="col-span-9 grid grid-cols-6 gap-4 text-gray-400 text-sm">
            <div>Name</div>
            <div>Family</div>
            <div>Weight</div>
            <div>Size</div>
            <div>LHLHUnit</div>
            <div>LSLSUnit</div>
          </div>
        </div>

        {/* BODY ROWS */}
        {/* On mobile, each item is a card. On desktop, it's a grid row. */}
        <div className="mt-4 md:mt-12 space-y-8 md:space-y-6">
          {fontStyles.map(style => (
            <div key={style.name} className="block md:grid md:grid-cols-12 md:gap-8 md:items-baseline border-b border-gray-800/50 pb-6 md:border-none md:pb-0">
              
              {/* Left Column: Preview Text */}
              {/* On mobile, this acts as the card header. */}
              <div className={`md:col-span-3 mb-4 md:mb-0 ${style.previewClass}`}>
                {style.previewText}
              </div>
              
              {/* Right Column: Details */}
              {/* On mobile, this becomes a 2-column grid. On desktop, a 6-column grid. */}
              <div className="md:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-4 gap-x-2 items-baseline text-xs font-semibold">
                  {/* Each item now has a label that is only visible on mobile */}
                  <div>
                      <p className="text-gray-500 text-[10px] uppercase md:hidden mb-1">Name</p>
                      {style.name}
                  </div>
                  <div>
                      <p className="text-gray-500 text-[10px] uppercase md:hidden mb-1">Family</p>
                      {style.family}
                  </div>
                  <div>
                      <p className="text-gray-500 text-[10px] uppercase md:hidden mb-1">Weight</p>
                      {style.weight}
                  </div>
                  <div>
                      <p className="text-gray-500 text-[10px] uppercase md:hidden mb-1">Size</p>
                      {style.size}
                  </div>
                  <div>
                      <p className="text-gray-500 text-[10px] uppercase md:hidden mb-1">LHLHUnit</p>
                      {style.lhlhUnit}
                  </div>
                  <div>
                      <p className="text-gray-500 text-[10px] uppercase md:hidden mb-1">LSLSUnit</p>
                      {style.lslsUnit}
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FontDocumentation;