// import { useState } from 'react';
// import { useAuthStore } from '../store/authStore';
// import { useNavigate } from 'react-router-dom';
// import firebase from 'firebase/compat/app';
// import 'firebase/compat/auth';
// import Header from '../components/Header';

// const Login = () => {
//   const { login } = useAuthStore();
//   const navigate = useNavigate();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [isSignUp, setIsSignUp] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     try {
//       if (isSignUp) {
//         await firebase.auth().createUserWithEmailAndPassword(email, password);
//         await login(email, password);
//       } else {
//         await login(email, password);
//       }
//       navigate('/');
//     } catch (err: any) {
//       setError(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-primary">
//       <Header />
//       <div className="container mx-auto p-4 flex justify-center">
//         <div className="bg-secondary p-6 rounded-lg shadow-lg w-full max-w-md">
//           <h2 className="text-2xl font-bold text-white mb-4">{isSignUp ? 'Sign Up' : 'Login'}</h2>
//           <form onSubmit={handleSubmit}>
//             <div className="mb-4">
//               <label className="block text-gray-400 mb-1">Email</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full p-2 rounded bg-primary text-white focus:outline-none focus:ring-2 focus:ring-accent"
//                 required
//               />
//             </div>
//             <div className="mb-4">
//               <label className="block text-gray-400 mb-1">Password</label>
//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full p-2 rounded bg-primary text-white focus:outline-none focus:ring-2 focus:ring-accent"
//                 required
//               />
//             </div>
//             {error && <p className="text-red-500 mb-4">{error}</p>}
//             <button
//               type="submit"
//               className="w-full bg-accent text-white p-2 rounded hover:bg-opacity-80"
//             >
//               {isSignUp ? 'Sign Up' : 'Login'}
//             </button>
//           </form>
//           <p className="text-gray-400 mt-4 text-center">
//             {isSignUp ? 'Already have an account?' : 'No account?'}{' '}
//             <button
//               onClick={() => setIsSignUp(!isSignUp)}
//               className="text-accent hover:underline"
//             >
//               {isSignUp ? 'Login' : 'Sign Up'}
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import { auth } from "../services/firebase";
import Header from "../components/Header";

const Login = () => {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Added loading state

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true); // Set loading to true
    try {
      if (isSignUp) {
        await auth.createUserWithEmailAndPassword(email, password);
        await login(email, password);
      } else {
        await login(email, password);
      }
      navigate("/");
    } catch (err: any) {
      const errorMessages: { [key: string]: string } = {
        "auth/email-already-in-use": "Email is already registered.",
        "auth/invalid-email": "Invalid email address.",
        "auth/weak-password": "Password must be at least 6 characters.",
      };
      setError(errorMessages[err.code] || err.message);
    } finally {
      setIsLoading(false); // Reset loading state
    }
  };

  return (
    <div className="min-h-screen bg-primary">
      <Header />
      <div className="container mx-auto p-4 flex justify-center">
        <div className="bg-secondary p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-2xl font-bold text-white mb-4">
            {isSignUp ? "Sign Up" : "Login"}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-400 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 rounded bg-primary text-white focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-400 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 rounded bg-primary text-white focus:outline-none focus:ring-2 focus:ring-accent"
                required
              />
            </div>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            {isLoading && <p className="text-white mb-4">Loading...</p>}{" "}
            {/* Added loading message */}
            <button
              type="submit"
              className="w-full bg-accent text-white p-2 rounded hover:bg-opacity-80"
              disabled={isLoading} // Disable button during loading
            >
              {isSignUp ? "Sign Up" : "Login"}
            </button>
          </form>
          <p className="text-gray-400 mt-4 text-center">
            {isSignUp ? "Already have an account?" : "No account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-accent hover:underline"
              disabled={isLoading} // Disable toggle during loading
            >
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
