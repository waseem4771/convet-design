
// import React from 'react';
// import { IoIosInformationCircle } from "react-icons/io";
// import { IoWarning } from "react-icons/io5";
// import { MdError } from "react-icons/md";
// import { FaCircleCheck } from "react-icons/fa6";

// // Reusable Notification Component
// const Notification = ({ icon, textColor, text }) => (
//   <div className="flex items-center bg-gray-100 rounded-2xl p-4 w-full max-w-md">
//     <div className={`text-2xl ${textColor} flex items-center justify-center mr-3`}>
//       {icon}
//     </div>
//     {/* Text size reduced from text-base to text-sm */}
//     <p className="text-black text-sm">{text}</p>
//   </div>
// );

// // Main Page Component
// const NotificationsPage = () => {
//   return (
//     // Vertical padding reduced from p-8 to p-6
//     <div className="bg-black min-h-screen p-6 flex justify-center md:justify-start">
//       <div className="text-white w-full max-w-lg">
//         {/* Heading size reduced and margin bottom reduced */}
//         <h1 className="text-3xl font-bold mb-6">Notifications</h1>

//         {/* Spacing between notifications reduced */}
//         <div className="space-y-5">
//           {/* Info Notification */}
//           <div>
//             <h2 className="text-gray-400 mb-2 text-xs">Notifications / info</h2>
//             <Notification
//               icon={<IoIosInformationCircle />}
//               textColor="text-blue-500"
//               text="Please change network to Alfajores testnet in your wallet"
//             />
//           </div>

//           {/* Warning Notification */}
//           <div>
//             <h2 className="text-gray-400 mb-2 text-xs">Notifications / Waring</h2>
//             <Notification
//               icon={<IoWarning />}
//               textColor="text-red-500"
//               text="Entry unpublished"
//             />
//           </div>

//           {/* Error Notification */}
//           <div>
//             <h2 className="text-gray-400 mb-2 text-xs">Notifications / error</h2>
//             <Notification
//               icon={<MdError />}
//               textColor="text-yellow-500"
//               text="Could not apply changes"
//             />
//           </div>

//           {/* Success Notification */}
//           <div>
//             <h2 className="text-gray-400 mb-2 text-xs">Notifications / successfully</h2>
//             <Notification
//               icon={<FaCircleCheck />}
//               textColor="text-green-500"
//               text="Changes applies successfully"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NotificationsPage;










// -------------------------- ResPonSive -------------------------------



import React from 'react';
import { IoIosInformationCircle } from "react-icons/io";
import { IoWarning } from "react-icons/io5";
import { MdError } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";

// Reusable Notification Component
// Added responsive padding for better mobile view
const Notification = ({ icon, textColor, text }) => (
  <div className="flex items-center bg-gray-100 rounded-2xl p-3 sm:p-4 w-full max-w-md">
    {/* Adjusted icon margin for smaller screens */}
    <div className={`text-2xl ${textColor} flex-shrink-0 flex items-center justify-center mr-2 sm:mr-3`}>
      {icon}
    </div>
    {/* The text size is already good for mobile */}
    <p className="text-black text-sm">{text}</p>
  </div>
);

// Main Page Component
const NotificationsPage = () => {
  return (
    // Adjusted padding for mobile screens
    <div className="bg-black min-h-screen p-4 sm:p-6 flex justify-center md:justify-start">
      <div className="text-white w-full max-w-lg">
        {/* Made heading size responsive */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-6">Notifications</h1>

        {/* The vertical spacing is fine for mobile */}
        <div className="space-y-5">
          {/* Info Notification */}
          <div>
            <h2 className="text-gray-400 mb-2 text-xs">Notifications / info</h2>
            <Notification
              icon={<IoIosInformationCircle />}
              textColor="text-blue-500"
              text="Please change network to Alfajores testnet in your wallet"
            />
          </div>

          {/* Warning Notification */}
          <div>
            <h2 className="text-gray-400 mb-2 text-xs">Notifications / Waring</h2>
            <Notification
              icon={<IoWarning />}
              textColor="text-red-500"
              text="Entry unpublished"
            />
          </div>

          {/* Error Notification */}
          <div>
            <h2 className="text-gray-400 mb-2 text-xs">Notifications / error</h2>
            <Notification
              icon={<MdError />}
              textColor="text-yellow-500"
              text="Could not apply changes"
            />
          </div>

          {/* Success Notification */}
          <div>
            <h2 className="text-gray-400 mb-2 text-xs">Notifications / successfully</h2>
            <Notification
              icon={<FaCircleCheck />}
              textColor="text-green-500"
              text="Changes applies successfully"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;