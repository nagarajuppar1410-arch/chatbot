

// "use client";
// import { useState } from "react";
// import "./form.css";

// export default function Form() {
//   const [username, setUsername] = useState("balogun_temic");
//   const [email, setEmail] = useState("topebalogun14@gmail.com");
//   const [password, setPassword] = useState("password12345");
//   const [rememberMe, setRememberMe] = useState(true);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Submitted:", { username, email, password, rememberMe });
//   };

//   return (
//     <div className="outer-bg">
//       <div className="card-container">
//         <div className="form-section">
//           <div className="brand-header">
//             <h1>AFRIK-MUSIK</h1>
//             <p>Explore African songs at it's best</p>
//           </div>

//           <div className="toggle-container">
//             <button type="button" className="toggle-btn active">Sign Up</button>
//             <button type="button" className="toggle-btn">Login</button>
//           </div>

//           <form onSubmit={handleSubmit} className="auth-form">
//             <p className="social-txt">Sign up with open account</p>

//             <div className="social-grid">
//               <button type="button" className="social-item"></button>
//               <button type="button" className="social-item">G</button>
//               <button type="button" className="social-item">f</button>
//             </div>

//             <div className="divider-line">
//               <span>Or</span>
//             </div>

//             <div className="custom-input-group">
//               <label>Username</label>
//               <input
//                 type="text"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="custom-input-group">
//               <label>Email</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="custom-input-group">
//               <label>Password</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="checkbox-row">
//               <input
//                 type="checkbox"
//                 id="rememberMe"
//                 checked={rememberMe}
//                 onChange={(e) => setRememberMe(e.target.checked)}
//               />
//               <label htmlFor="rememberMe">Remember me</label>
//             </div>
//           </form>
//         </div>

//         <div className="picture-section">
//           <img
//             src="/wallpaper.jpg"
//             alt="Woman with headphones listening to African music"
//             className="split-img"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }
