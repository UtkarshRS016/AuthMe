import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login({ setToken }) {
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");

 const navigate = useNavigate();

 const login = async () => {
  try {
   const res = await axios.post("http://localhost:5000/api/login", { email, password });

   localStorage.setItem("token", res.data.token);
   localStorage.setItem("username", res.data.username);

   setToken(res.data.token);
   alert("Login successful!");
   navigate("/dashboard");
  } catch (err) {
   console.log(err);
   alert("Invalid credentials");
  }
 };

 return (
  <div className="flex items-center justify-center min-h-[600px] bg-gray-100">
   <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
    <h3 className="text-2xl font-semibold text-red-500 text-center mb-6">Login</h3>

    <input
     type="email"
     placeholder="Email"
     value={email}
     onChange={(e) => setEmail(e.target.value)}
     className="w-full px-4 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
    />

    <input
     type="password"
     placeholder="Password"
     value={password}
     onChange={(e) => setPassword(e.target.value)}
     className="w-full px-4 py-2 mb-6 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
    />

    <button
     onClick={login}
     className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition"
    >
     Login
    </button>
   </div>
  </div>
 );
}

export default Login;
