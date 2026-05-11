import { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Video, VideoOff, Settings, PhoneOff } from "lucide-react";
import Sidebar from "./Sidebar";

const LiveClass = () => {
  const [isClassStarted, setIsClassStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [stream, setStream] = useState(null);
  const videoRef = useRef(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: true,
      });
      setStream(mediaStream);
      setIsClassStarted(true);
    } catch (error) {
      console.error("Camera access error:", error);
      alert("Unable to access camera. Please allow permission.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      if (videoRef.current) videoRef.current.srcObject = null;
    }
    setStream(null);
    setIsClassStarted(false);
    setIsMuted(false);
    setIsVideoOff(false);
  };

  const toggleMic = () => {
    if (!stream) return;
    stream.getAudioTracks().forEach((track) => (track.enabled = !track.enabled));
    setIsMuted((prev) => !prev);
  };

  const toggleVideo = () => {
    if (!stream) return;
    stream.getVideoTracks().forEach((track) => (track.enabled = !track.enabled));
    setIsVideoOff((prev) => !prev);
  };

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return (
    <div className="h-screen flex">
      <Sidebar />

      <div className="w-[60%] bg-[#F4FAF9] relative">
        <button className="absolute right-4 top-3 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700">
          + Add People
        </button>

        <div className="relative flex justify-center items-center mt-14">
          {!isClassStarted ? (
            <>
              <img
                src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Teacher"
                className="rounded-xl w-[700px] h-96 object-cover"
              />
              <button
                onClick={startCamera}
                className="absolute bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition"
              >
                Start Class
              </button>
            </>
          ) : (
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted={isMuted}
                className="rounded-xl w-[700px] h-96 object-cover bg-black"
              />
              {isVideoOff && (
                <div className="absolute inset-0 bg-black bg-opacity-90 flex items-center justify-center rounded-xl">
                  <p className="text-white text-lg font-semibold">Camera Off</p>
                </div>
              )}
            </div>
          )}

          {isClassStarted && (
            <div className="absolute top-4 right-28 bg-red-600 text-white text-xs px-3 py-1 rounded-md shadow">
              LIVE 01:30:12
            </div>
          )}

          {isClassStarted && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-6">
              <button
                onClick={toggleMic}
                className="bg-white p-3 rounded-full shadow hover:bg-gray-100 transition"
              >
                {isMuted ? (
                  <MicOff className="w-5 h-5 text-red-500" />
                ) : (
                  <Mic className="w-5 h-5 text-gray-700" />
                )}
              </button>

              <button
                onClick={toggleVideo}
                className="bg-white p-3 rounded-full shadow hover:bg-gray-100 transition"
              >
                {isVideoOff ? (
                  <VideoOff className="w-5 h-5 text-red-500" />
                ) : (
                  <Video className="w-5 h-5 text-gray-700" />
                )}
              </button>

              <button
                onClick={stopCamera}
                className="bg-red-500 p-3 rounded-full shadow hover:bg-red-600 transition">
                <PhoneOff className="w-5 h-5 text-white" />
              </button>

              <button
                className="bg-white p-3 rounded-full shadow hover:bg-gray-100 transition">
                <Settings className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-5 px-2">
          <h1 className="text-xl font-semibold">
            The Business of Illustration and Lettering
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            Chapter 5·{" "}
            <span className="text-green-600 underline">Basic letter drawing</span>
          </p>

          <div className="flex gap-6 mb-4">
            <button className="text-green-600 border-b-2 border-green-600 pb-2 font-medium">
              Overview
            </button>
            <button className="text-gray-500 pb-2 hover:text-green-600">
              Course material
            </button>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed">
            Nurture yourself while you practice your drawing skills with two distinct and
            meditative techniques. One-line drawing is trendy, but it helps break down shapes
            into clear, mindful forms.
          </p>

          <h2 className="mt-3 font-semibold text-gray-800">Chapter topics:</h2>
          <ul className="mt-2 text-sm text-gray-600 space-y-1">
            <li>01 Moving Beyond Trials and Tribulations</li>
            <li>02 Hone Your Craft</li>
            <li>03 From Practicing to Posting</li>
          </ul>
        </div>
      </div>

      <div className="w-[25%] bg-white border-l border-gray-200 flex flex-col">
        <div className="flex flex-row mt-4 h-10 mx-4 rounded-sm shadow-sm bg-gray-50">
          <img
            className="p-2"
            src="/src/assets/search_24dp_999999_FILL0_wght500_GRAD0_opsz24.png"
            alt=""
          />
          <span className="text-gray-500 mt-1">Search here..</span>
        </div>

        <div className="flex p-4 mt-7">
          <button className="w-36 py-2 text-sm font-semibold text-white bg-green-600 rounded-sm">
            Message
          </button>
          <button className="w-1/2 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-sm">
            Participants
          </button>
        </div>

        <div className="flex-1 mt-4 overflow-y-auto px-4 py-2 space-y-4">
          <div className="flex items-start space-x-3">
            <img
              className="w-10 h-10 rounded-full"
              src="/src/assets/female-2835524_1280.jpg"
              alt=""
            />
            <div>
              <div className="bg-gray-100 px-3 py-2 rounded-2xl text-sm">
                Hello! How are you?
              </div>
              <p className="text-xs text-gray-400 mt-1">10h ago</p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <img
              className="w-10 h-10 rounded-full"
              src="/src/assets/360_F_699466075_DaPTBNlNQTOwwjkOiFEoOvzDV0ByXR9E.jpg"
              alt=""
            />
            <div>
              <div className="bg-gray-100 px-3 py-2 rounded-2xl text-sm">
                We have lake-front vacation rentals. No specific liability.
              </div>
              <p className="text-xs text-gray-400 mt-1">10h ago</p>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center space-x-2 px-4">
          <input
            type="text"
            placeholder="Type a message..."
            className="w-full px-3 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <button className="bg-green-600 p-2 rounded-full text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 12h14M12 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveClass;