import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const OtpVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || ""; 

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (otp === "123456") {
      setSuccess("OTP Verified Successfully!");
      setError("");

      setTimeout(() => {
        navigate("/dashboard"); 
      }, 1500);
    } else {
      setError(" Invalid OTP. Please try again.");
      setSuccess("");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#F4FAF9]">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-[400px]">
        <h1 className="text-2xl font-semibold text-center mb-4 text-gray-800">
          OTP Verification
        </h1>
        <p className="text-gray-500 text-center mb-6">
          Enter the OTP sent to <span className="font-medium">{email}</span>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter 6-digit OTP"
            className="border border-gray-300 rounded-lg px-4 py-2 text-center tracking-widest text-lg outline-none focus:ring-2 "
          />
          <button
            type="submit"
            className="bg-green-300 text-white py-2 rounded-lg hover:bg-green-500 transition"
          >
            Verify OTP
          </button>
        </form>

        {error && <p className="text-red-500 text-center mt-4">{error}</p>}
        {success && <p className="text-green-600 text-center mt-4">{success}</p>}
      </div>
    </div>
  );
};

export default OtpVerification;
