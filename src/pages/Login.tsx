import { useState } from "react";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../firebase";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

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
      await signInWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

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
    <div className="bg-black min-h-screen text-white flex items-center justify-center px-6">
      <div className="bg-[#171717] border border-gray-800 p-8 rounded-3xl w-full max-w-md">
        <h1 className="text-4xl font-bold mb-6">Login</h1>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-black border border-gray-700 p-4 rounded-xl"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-black border border-gray-700 p-4 rounded-xl"
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button
            onClick={handleLogin}
            className="w-full bg-white text-black py-4 rounded-xl font-bold"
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

        <p className="text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-white underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;