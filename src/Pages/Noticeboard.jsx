import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import Sidebar from "./Sidebar";
import { useState } from "react";

const NoticeBoard = () => {
  const notices = [
    {
      id: 1,
      img: "/src/assets/bird-8788491_1280.jpg",
      title: "Virtual stem club for Gr-5 with Destination Exploration",
      desc: "The class of 2021-summer of the department of Graphic Design will be started from 11 July,2021. Class routine: Routine Summer-21.",
      time: "WED, FEB 24, 2021, 12.00pm - 1.00pm",
    },
    {
      id: 2,
      img: "/src/assets/2nd img.png",
      title: "Art Now series present Catherine Burgess",
      desc: "The class of 2021-summer of the department of Graphic Design will be started from 11 July,2021. Class routine: Routine Summer-21.",
      time: "THU, FEB 25, 2021, 11.00am - 12.00pm",
    },
    {
      id: 3,
      img: "/src/assets/288408911.jpg",
      title: "Virtual stem club for Gr-5 with Destination Exploration",
      desc: "The class of 2021-summer of the department of Graphic Design will be started from 11 July,2021. Class routine: Routine Summer-21.",
      time: "FRI, MAR 5, 2021, 2.00pm - 3.00pm",
    },
    {
      id: 4,
      img: "/src/assets/images.jfif",
      title: "Virtual stem club for Gr-5 with Destination Exploration",
      desc: "The class of 2021-summer of the department of Graphic Design will be started from 11 July,2021. Class routine: Routine Summer-21.",
      time: "SAT, MAR 8, 2021, 10.00am - 1.00pm",
    },
   
  ];

  const noticesPerPageMap = {
    1: notices.length, 
    2: 2,             
    3: 3,              
  };

  const [currentPage, setCurrentPage] = useState(1);

  const noticesPerPage = noticesPerPageMap[currentPage] || 4;

  const indexOfLastNotice = notices
    .slice(0, Object.values(noticesPerPageMap)
    .slice(0, currentPage - 1)
    .reduce((a, b) => a + b, 0) + noticesPerPage)
    .length;

  const indexOfFirstNotice = indexOfLastNotice - noticesPerPage;
  const currentNotices = notices.slice(indexOfFirstNotice, indexOfLastNotice);

  const totalPages = Math.ceil(
    notices.length /
      (Math.min(...Object.values(noticesPerPageMap)) || 4)
  );

  return (
    <div className="h-screen flex">
      <Sidebar />

      <div className="w-[60%] h-full bg-[#F4FAF9]">
        <div className="flex relative">
          <h1 className="text-2xl font-bold p-5 text-green-800">
            Notice Board
          </h1>
          <div className="w-32 h-9 m-4 flex rounded-sm bg-green-800 shadow-sm absolute right-7 cursor-pointer hover:bg-green-700">
            <Plus className="text-white p-1 m-1.5" />
            <h1 className="text-sm text-white mt-2">Add Notice</h1>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {currentNotices.map((notice) => (
            <div
              key={notice.id}
              className="w-[95%] m-auto h-36 flex flex-row gap-2 bg-white rounded-md shadow-sm"
            >
              <img
                className="w-36 m-4 h-28 rounded-xl"
                src={notice.img}
                alt={notice.title}
              />
              <div className="flex flex-col">
                <p className="text-2xl w-[500px] mt-4 font-bold text-green-800">
                  {notice.title}
                </p>
                <p className="text-[13px] w-[600px] text-gray-400">
                  {notice.desc}
                </p>
                <p className="text-[12px] text-gray-500">{notice.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-3 mt-4 mb-10">
          <ChevronLeft
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="cursor-pointer bg-green-200 rounded-sm text-green-700 hover:bg-green-100 hover:text-green-800"
          />

          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              onClick={() => setCurrentPage(num)}
              className={`px-2 text-sm rounded ${
                currentPage === num
                  ? "bg-green-700 text-white"
                  : "text-green-700 hover:bg-green-200"
              }`}
            >
              {num}
            </button>
          ))}

          <ChevronRight
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, 4))
            }
            className="cursor-pointer bg-green-200 rounded-sm text-green-700 hover:bg-green-100 hover:text-green-800"
          />
        </div>
      </div>
      
           {/* ******* */}
            <div className="w-[25%] h-full">
          <div className="flex flex-col">
            <div className="w-80 flex flex-row ml-2 mt-4 h-10 rounded-sm shadow-sm bg-white">
              <img className="p-2" src="src/assets/search_24dp_999999_FILL0_wght500_GRAD0_opsz24.png" alt="" />
              <span className="text-gray-500 mt-2">Search here..</span>
            </div>
            <h1 className="text-lg  font-semibold p-5 text-green-800">Admission Going On</h1>
             <h1 className="text-sm font-semibold ml-5 text-gray-400">Graphic Design</h1>
            <div className="bg-white rounded-2xl shadow-md p-4 ml-4 w-[350px]">
               <div className="flex items-start justify-between mb-4">
        <h2 className="text-green-800 font-semibold text-lg">09:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-yellow-500 mr-5 rounded-full "></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 2nd semester</p>
             <p className="text-green-800 font-medium ">
            One-line Drawing Method
          </p></div>
          </div>
         
        </div>
      </div>
      <div className="flex items-start justify-between">
        <h2 className="text-green-800 font-semibold text-lg">12:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-green-500 rounded-full mr-7"></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 4th semester</p>
             <p className="text-green-800 font-medium ">
            Continuous Line Drawing
          </p></div>
          </div>
          
        </div>
      </div>
       </div>
       

         <h1 className="text-sm font-semibold ml-5 mt-3 text-gray-400">Advance UI/UX</h1>
            <div className="bg-white rounded-2xl shadow-md p-4 ml-4 w-[350px]">
               <div className="flex items-start justify-between mb-4">
        <h2 className="text-green-800 font-semibold text-lg">02:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-yellow-500 mr-10 rounded-full "></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 2nd semester</p>
             <p className="text-green-800 font-medium ">
            UX Methodology Terms
          </p></div>
          </div>
        </div>
      </div>
      <div className="flex items-start justify-between">
        <h2 className="text-green-800 font-semibold text-lg">3:00</h2>
        <div className="ml-3">
          <div className="flex items-center">
            <div className="w-1 h-12 bg-green-500 rounded-full mr-7"></div>
            <div className="flex-flex-col">
            <p className="text-gray-400 text-sm">GDM 4th semester</p>
             <p className="text-green-800 font-medium ">
            Continuous Line Drawing
          </p></div>
          </div>
        </div>
      </div>
       </div>
          {/* noticeboard */}
        <h1 className="text-lg font-semibold  ml-5 mt-3 text-green-800">Notice Board</h1>
        <div className="flex flex-col ml-2 gap-3 p-3">
          <div className="w-[340px] h-15 flex flex-row gap-2 rounded-sm shadow-sm bg-white">
            <img className="w-12 h-11 rounded-sm m-2 " src="/src/assets/bird-8788491_1280.jpg" alt="" />
            <div className="flex flex-col">
            <p className="text-sm w-[200px] font-semibold text-green-800 ">
              Virtual stem club for Gr-5 with Destination Exploration</p>
               <p className="text-[12px] text-gray-400 ">
                WED,FEB 24,2021,   12.00pm-1.00pm
              </p>
            </div>
          </div>

           <div className="w-[340px] flex flex-row gap-2 h-15 rounded-sm shadow-sm bg-white">
             <img className="w-12 h-11 rounded-sm m-2 " src="/src/assets/288408911.jpg" alt="" />
            <div className="flex flex-col">
            <p className="text-sm w-[250px] font-semibold text-green-800 ">
              Art Now series present Catherine Burgess </p>
               <p className="text-[12px] text-gray-400 ">
                WED,FEB 24,2021,   12.00pm-1.00pm
              </p>
            </div>
          </div>

           <div className="w-[340px] h-15 flex flex-row gap-2 rounded-sm shadow-sm bg-white">
            <img className="w-12 h-11 rounded-sm m-2 " src="/src/assets/images.jfif" alt="" />
            <div className="flex flex-col">
            <p className="text-sm w-[200px] font-semibold text-green-800  ">
              Virtual stem club for Gr-5 with Destination Exploration</p>
               <p className="text-[12px] text-gray-400 ">
                WED,FEB 24,2021,   12.00pm-1.00pm
              </p>
            </div>
          </div>
        </div>
          </div>

          </div>


        
       </div>

    
    )
}

export default NoticeBoard;