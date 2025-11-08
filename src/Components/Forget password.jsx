import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage(" Please enter your email address.");
      return;
    }

    setMessage(` OTP sent to ${email}`);

    setTimeout(() => {
      navigate("/otp-verification", { state: { email } });
    }, 1000);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-[#F4FAF9]">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-[400px]">
        <h1 className="text-2xl font-semibold text-center mb-4 text-gray-800">
          Forgot Password
        </h1>
        <p className="text-gray-500 text-center mb-6">
          Enter your email address to receive an OTP.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg px-4 py-2 outline-none"
          />

          <button
            type="submit"
            className="bg-green-300 text-white py-2 rounded-lg hover:bg-green-500 transition"
          >
            Send OTP
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-sm text-green-600 font-medium">
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
