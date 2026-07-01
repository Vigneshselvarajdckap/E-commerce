import { useState } from "react";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff, FiShoppingBag } from "react-icons/fi";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      toast.success("Login successful");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);

      toast.success("Google login successful");
      navigate("/");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -top-40 -left-40" />
      <div className="absolute w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl bottom-0 right-0" />

      <div className="relative w-full max-w-md bg-[#171717]/90 border border-gray-800 rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-white text-black flex items-center justify-center">
            <FiShoppingBag size={30} />
          </div>
        </div>

        <h1 className="text-4xl font-bold text-center">Welcome Back</h1>
        <p className="text-gray-400 text-center mt-2 mb-8">
          Login to continue shopping
        </p>

        <div className="space-y-5">
          <div className="relative">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl outline-none focus:border-white transition"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div className="relative">
            <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full bg-black border border-gray-700 pl-12 pr-12 p-4 rounded-xl outline-none focus:border-white transition"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-gray-200 transition"
          >
            Login
          </button>

          <button
            onClick={handleGoogleLogin}
            className="w-full border border-gray-700 py-4 rounded-xl font-bold hover:bg-white hover:text-black transition"
          >
            Continue with Google
          </button>
        </div>

        <p className="text-gray-400 text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-white font-semibold underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;