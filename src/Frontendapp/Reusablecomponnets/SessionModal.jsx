// import { useEffect, useRef, useState } from "react";
// import Header from "./Header";

// const SessionModal = () => {

//   const [showModal, setShowModal] = useState(false);

//   const inactivityTimer = useRef(null);
//   const logoutTimer = useRef(null);

//   const logout=()=>{
//     localStorage.removeItem("accessToken");
//     window.location.href = "/";
//   }

//   const handleContinue = () => {
//     setShowModal(false);
//   };

//   const resetTimer = () => {
//     clearTimeout(inactivityTimer.current);
//     clearTimeout(logoutTimer.current);

//     setShowModal(false);

//     inactivityTimer.current = setTimeout(() => {
//       setShowModal(true);

//       logoutTimer.current = setTimeout(() => {
//         logout();
//       }, 10000); // 10 seconds after modal opens
//     }, 5000); // 30 seconds inactivity
//   }

//   useEffect(() => {
//     window.addEventListener("mousemove", resetTimer);
//     window.addEventListener("keydown", resetTimer);
//     window.addEventListener("click", resetTimer);

//     resetTimer();

//     return () => {
//       clearTimeout(inactivityTimer.current);
//       clearTimeout(logoutTimer.current);

//       window.removeEventListener("mousemove", resetTimer);
//       window.removeEventListener("keydown", resetTimer);
//       window.removeEventListener("click", resetTimer);
//     };
//   }, []);
  
//   return (
//     <>
//       {showModal && (
//         <div style={overlayStyle}>
//           <div style={modalStyle}>
//             <h2>Session Timeout</h2>

//             <p>
//               You have been inactive for some time.
//               Do you want to continue?
//             </p>

//             <div style={buttonContainer}>
//               <button
//                 style={continueButton}
//                 onClick={handleContinue}
//               >
//                 Continue
//               </button>

//           <button onClick={logout}>
//                 Yes logout
//           </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// const overlayStyle = {
//   position: "fixed",
//   top: 0,
//   left: 0,
//   width: "100%",
//   height: "100%",
//   backgroundColor: "rgba(0,0,0,0.5)",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   zIndex: 999,
// };

// const modalStyle = {
//   width: "350px",
//   backgroundColor: "white",
//   padding: "30px",
//   borderRadius: "12px",
//   textAlign: "center",
//   boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
// };

// const buttonContainer = {
//   display: "flex",
//   justifyContent: "center",
//   gap: "15px",
//   marginTop: "20px",
// };

// const continueButton = {
//   padding: "10px 20px",
//   border: "none",
//   borderRadius: "8px",
//   backgroundColor: "#1677ff",
//   color: "white",
//   cursor: "pointer",
// };

// const cancelButton = {
//   padding: "10px 20px",
//   border: "none",
//   borderRadius: "8px",
//   backgroundColor: "#ff4d4f",
//   color: "white",
//   cursor: "pointer",
// };

// export default SessionModal;