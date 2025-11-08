import { Mail, User, Calendar } from "lucide-react";
import { useMessages } from "../Context/MessageContext";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { auth } from "../Components/firebase";

const MessagesPage = () => {
  const { messages } = useMessages();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen relative">
      <button
        onClick={handleLogout}
        className="absolute top-6 right-6 flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition" >
        Logout
      </button>

      <h1 className="text-2xl font-semibold text-gray-800 flex items-center gap-2 mb-6">
        <Mail size={26} /> Inbox Messages
      </h1>

      <div className="overflow-x-auto bg-white shadow-md rounded-2xl border border-gray-200">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left font-medium">Name</th>
              <th className="py-3 px-4 text-left font-medium">Email</th>
              <th className="py-3 px-4 text-left font-medium">Message</th>
              <th className="py-3 px-4 text-left font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {messages.length > 0 ? (
              messages.map((msg) => (
                <tr key={msg.id} className="border-t hover:bg-gray-50">
                  <td className="py-3 px-4 flex items-center gap-2 text-gray-800">
                    <User size={18} className="text-blue-500" />
                    {msg.name}
                  </td>
                  <td className="py-3 px-4 text-gray-700">{msg.email}</td>
                  <td className="py-3 px-4 text-gray-600">{msg.message}</td>
                  <td className="py-3 px-4 text-gray-500 flex items-center gap-2">
                    <Calendar size={16} />
                    {msg.createdAt.toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-10 text-center text-gray-500">
                  No messages yet!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MessagesPage;
