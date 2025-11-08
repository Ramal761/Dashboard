import { Routes, Route } from "react-router-dom";
import ForgotPassword from "./Components/Forget password";
import LoginPage from "./Components/LoginPage";
import OtpVerification from "./Components/OtpVerification";
import Dashboard from "./Pages/Dashboard";
import Course from "./Pages/Courses";
import Routine from "./Pages/Routine";
import Results from "./Pages/Results";
import NoticeBoard from "./Pages/Noticeboard";
import LiveClass from "./Pages/Liveclass";
import WhatsAppButton from "./Components/Whatsapp button";
import MessagesPage from "./Pages/Messages";
import { MessageProvider } from "./Context/MessageContext";

function App() {
  return (
    <MessageProvider>
      <div className="relative">
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp-verification" element={<OtpVerification />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses" element={<Course />} />
          <Route path="/routine" element={<Routine />} />
          <Route path="/results" element={<Results />} />
          <Route path="/noticeboard" element={<NoticeBoard />} />
          <Route path="/liveclass" element={<LiveClass />} />
          <Route path="/messages" element={<MessagesPage />} />
        </Routes>

        <WhatsAppButton />
      </div>
    </MessageProvider>
  );
}

export default App;