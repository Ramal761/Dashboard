import { Mail } from "lucide-react";
import { Link } from "react-router-dom";

import logo from "../assets/mark-space-academy-logos-removebg-preview.png";
import dashboardIcon from "../assets/dashboard_24dp_666666_FILL0_wght200_GRAD0_opsz24.png";


const Sidebar=()=>{
    return(
        <>
      <div className="w-[15%] h-full">
         <img
          className="w-44 h-20 pl-8"
           src={logo} alt="Logo" />

    

        <div className="flex flex-col ml-4 ">
          <Link to="/dashboard"
           className="flex flex-row p-4 mt-2 gap-2">
          <img src={dashboardIcon} alt="" />

            <h1 className="text-gray-500 text-[17px]  hover:text-green-600">Dashboard</h1>
          </Link>
           <Link 
            to="/courses"
            className="flex flex-row p-4  gap-2">
          <img src="src/assets/book_ribbon_24dp_434343_FILL0_wght200_GRAD0_opsz24.png" alt="" />
            <h1 className="text-gray-500 text-[17px]  hover:text-green-600">Courses</h1>
          </Link>
           <Link
            to="/routine"
           className="flex flex-row p-4   gap-2">
          <img src="src/assets/event_note_24dp_434343_FILL0_wght200_GRAD0_opsz24.png" alt="" />
            <h1 className="text-gray-500 text-[17px]  hover:text-green-600">Routine</h1>
          </Link>
           <Link
            to="/results"
            className="flex flex-row p-4  gap-2">
          <img src="src/assets/description_24dp_434343_FILL0_wght200_GRAD0_opsz24.png" alt="" />
            <h1 className="text-gray-500 text-[17px]  hover:text-green-600">Results</h1>
          </Link>
           < Link      
           to="/noticeboard"
           className="flex flex-row p-4 gap-2">
          <img src="src/assets/filter_frames_24dp_434343_FILL0_wght200_GRAD0_opsz24.png" alt="" />
            <h1 className="text-gray-500 text-[17px] hover:text-green-600">Notice Board</h1>
          </Link>
           <Link
          to="/liveclass"
           className="flex flex-row p-4 gap-2">
          <img src="src/assets/camera_indoor_24dp_434343_FILL0_wght200_GRAD0_opsz24.png" alt="" />
            <h1 className="text-gray-500 text-[17px]  hover:text-green-060">Live Classes</h1>
          </Link>

        </div>
           <div className="w-44 flex flex-col h-48 rounded-xl shadow-lg border border-gray-100 m-auto mt-16">
            <img className="w-12 h-12 m-3 rounded-full" src="src/assets/profile.jpg" alt="" />
            <h1 className="text-green-700 ml-3  font-semibold">Ramal Murtaza</h1>
              <h1 className="text-gray-400 ml-3 text-[12px]">Assistant Professor</h1>
               <h1 className="text-green-700 ml-3 font-semibold text-[12px]">Web Developer</h1>
               <button className="w-32 h-7 rounded-md text-white bg-green-700 m-3 hover:bg-green-800">View Profile</button>
           </div>
      </div>



        </>
    )
}

export default Sidebar;