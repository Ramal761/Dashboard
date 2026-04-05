import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, db, provider } from "../firebase";// import { auth, db, provider } from "./firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      const user = auth.currentUser;
      if (user) {
        await setDoc(doc(db, "Users", user.uid), {
          email: user.email,
        });
      }
      navigate("/dashboard");
    } catch (err) {
      console.log(err.message);
      setError("Invalid credentials. Try again.");
    }
  };

  const handleGoogleLogin = async () => {
    try{
      const result=await signInWithPopup(auth,provider);
      const user = result.user;

      await setDoc(doc(db,"Users",user.uid),{
        email : user.email,
        name:user.displayName,
      })
   
      alert("Login successful!");
      navigate("/messages"); 
    } catch (error) {
      console.error("Google Login Error:", error);
      alert("Google sign-in failed. Try again.");
    }
  };

  return (
    <div className="h-screen flex">
      <div className="w-[50%] h-full">
        <img
          className="w-44 h-20 pl-8"
          src="src/assets/mark-space-academy-logos-removebg-preview.png"
          alt="Logo"
        />

        <div className="flex flex-col p-20">
          <h1 className="text-[16px] text-blue-950 mb-2">
            Welcome to Ofspace Academy
          </h1>
          <p className="text-blue-950 font-semibold text-4xl mb-8">Login with</p>

          <form onSubmit={handleLogin} className="flex flex-col space-y-5 w-3/4">
            <div>
              <label className="block text-blue-950 font-semibold mb-1 text-sm">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full border border-gray-300  rounded-lg px-4 py-2 mt-2 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-blue-950 mt-2 font-semibold mb-1 text-sm">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-green-500"
              />
              <div className="text-right mt-1">
                <Link
                  to="/forgot-password"
                  className="text-sm text-green-600 hover:underline" >
                  Forgot password?
                </Link>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              className="w-28 h-10 bg-green-300 text-white font-semibold py-2 rounded-lg hover:bg-green-500 transition"
            >
              Login
            </button>
          </form>

          <button
            onClick={handleGoogleLogin}
            className="mt-6 flex items-center gap-3 bg-white border border-gray-300 px-5 py-3 rounded-lg shadow-md hover:bg-gray-100 transition-all w-3/4 justify-center"
          >
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google"
              className="w-6 h-6"
            />
            <span className="text-gray-700 font-medium">Sign in with Google</span>
          </button>
        </div>
      </div>

      <div className="w-[50%] h-full bg-[#F4FAF9]">
        <img
          className="mt-28"
          src="src/assets/blogssSsSs-1024x576-removebg-preview.png"
          alt=""
        />
      </div>
    </div>
  );
};

export default LoginPage;







