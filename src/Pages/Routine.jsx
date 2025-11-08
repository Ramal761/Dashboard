import { ChevronLeft, ChevronRight,ChevronDown } from "lucide-react";
import Sidebar from "./Sidebar";

const Routine=()=>{
  
    return(
    
      <div className="h-screen flex ">
          <Sidebar/>
       

       <div className="w-[85%] flex flex-col">
        <div className="flex flex-row relative ">
       <h1 className="text-green-800 text-3xl p-3 font-bold">March 13-19,2021</h1>
       <ChevronLeft className="mt-5 text-gray-400" />
       <ChevronRight className="mt-5 text-gray-400" />
        <div className="w-28 h-9 m-4 flex  rounded-sm bg-white shadow-sm relative">
          <h1 className="text-sm text-gray-400 m-2">Week</h1>
          <ChevronDown className="text-gray-400 absolute right-1 top-2"/>
            </div>
         <div className="w-80 flex flex-row absolute right-12  top-4 h-10 rounded-sm shadow-sm bg-white">
              <img className="p-2" src="src/assets/search_24dp_999999_FILL0_wght500_GRAD0_opsz24.png" alt="" />
              <span className="text-gray-500 mt-2">Search here..</span>
            </div>
        </div>
         {/* Next */}
         
       <div class="relative w-[90%]  max-w-6xl bg-[#F4FAF9] rounded-lg shadow-lg p-4">

    <div class="absolute left-0 top-[70px] flex flex-col text-xs text-gray-500 gap-[28px] pl-2">
      <span>09:00 am</span>
      <span>10:00 am</span>
      <span>11:00 am</span>
      <span>12:00 pm</span>
      <span>01:00 pm</span>
      <span>02:00 pm</span>
      <span>03:00 pm</span>
      <span>04:00 pm</span>
      <span>05:00 pm</span>
      <span>05:00 pm</span>



    </div>

    <div class="ml-20 bg-white">
      <table class="w-full border-collapse">
        <thead>
          <tr>
            <th class="border border-gray-200 py-2">
              <p class="text-gray-500 text-sm font-semibold">13</p>
              <p class="text-gray-400 text-sm">Sunday</p>
            </th>
            <th class="border border-gray-200 py-2">
              <p class="text-gray-500 text-sm font-semibold">14</p>
              <p class="text-gray-400 text-sm">Monday</p>
            </th>
            <th class="border border-gray-200 py-2">
              <p class="text-gray-500 text-sm font-semibold">15</p>
              <p class="text-gray-400 text-sm">Tuesday</p>
            </th>
            <th class="border border-gray-200 py-2">
              <p class="text-green-600 text-sm font-semibold">16</p>
              <p class="text-green-600 text-sm font-medium">Wednesday</p>
            </th>
            <th class="border border-gray-200 py-2">
              <p class="text-gray-500 text-sm font-semibold">17</p>
              <p class="text-gray-400 text-sm">Thursday</p>
            </th>
            <th class="border border-gray-200 py-2">
              <p class="text-gray-500 text-sm font-semibold">18</p>
              <p class="text-gray-400 text-sm">Friday</p>
            </th>
            <th class="border border-gray-200 py-2">
              <p class="text-gray-500 text-sm font-semibold">19</p>
              <p class="text-gray-400 text-sm">Saturday</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
          <tr class="h-13"><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td><td class="border border-gray-200"></td></tr>
        </tbody>
      </table>
    </div>
    <div class="absolute top-[125px] left-[225px] w-[145px] h-[103px] bg-blue-100 rounded-lg text-centert p-4 text-xs text-blue-900 shadow-md">
      <p class="font-semibold">The Business of Illustration and lattering</p>
      <p>10am - 12pm</p>
    </div>


     <div class="absolute top-[280px] left-[227px] w-[143px] h-[103px] bg-purple-100 rounded-lg text-centert p-4 text-xs text-purple-900 shadow-md">
      <p class="font-semibold">The Business of Illustration and lattering</p>
      <p>1am - 2pm</p>
    </div>

    <div class="absolute top-[125px] left-[514px] w-[193px] h-[52px] bg-green-100 rounded-lg text-center p-2 text-xs text-green-900 shadow-md">
      <p class="font-semibold">OfSpace Standup Meeting</p>
      <p>10pm - 11pm</p>
    </div>
     <div class="absolute top-[230px] left-[512px] w-[195px] h-[103px] bg-blue-400 rounded-lg text-centert p-6 text-xs text-blue-900 shadow-md">
      <p class="font-semibold">The Business of Illustration and lattering</p>
      <p>1am - 2pm</p>
    </div>

    
    <div class="absolute top-[177px] left-[870px] w-[110px] h-[50px] bg-pink-100 rounded-lg text-center p-2 text-xs text-pink-900 shadow-md">
      <p class="font-semibold">Pink Illustrate</p>
      <p>11pm - 12pm</p>
    </div>

    <div class="absolute top-[334px] left-[870px] w-[110px] h-[100px]  bg-green-100 rounded-lg text-center p-2 text-xs text-green-900 shadow-md">
      <p class="font-semibold mt-3">Offspace Standup Meeting</p>
      <p>3pm - 5pm</p>
    </div>
  </div>

      <h1 className="text-xl font-bold mt-3 text-green-800">UpComing Classes</h1>
      <div className="flex flex-row gap-4 mt-4">
        <h1 className="text-lg mt-3 font-semibold h-16 text-green-800">16 March,2021</h1>
        <div className="w-[1010px] flex gap-2 rounded-md shadow-sm bg-white">
       <h1 className="text-lg mt-3 font-semibold h-16 p-3 text-gray-400">09 am</h1>
       <div className="w-1 h-14 rounded-full bg-yellow-500 mt-3"></div>
       <div className="flex mt-5 flex-col">
        <p className="text-sm text-gray-500">GDM 2nd Samester</p>
        <p className="text-green-800 font-semibold text-sm">One-line Drawing Method</p>
       </div>
        <div className="w-[1px] ml-6 h-14 rounded-full bg-gray-300 mt-3"></div>
        
        <h1 className="text-lg mt-3 font-semibold h-16 p-3 text-gray-400">12 pm</h1>
       <div className="w-1 h-14 rounded-full bg-green-700 mt-3"></div>
       <div className="flex mt-5 flex-col">
        <p className="text-sm text-gray-500">GDM 4th Samester</p>
        <p className="text-green-800 font-semibold text-sm">Ofspace Standup Meeting</p>
       </div>
        <div className="w-[1px] ml-6 h-14 rounded-full bg-gray-300 mt-3"></div>
          
        <h1 className="text-lg mt-3 font-semibold h-16 p-3 text-gray-400">03 am</h1>
       <div className="w-1 h-14 rounded-full bg-orange-500 mt-3"></div>
       <div className="flex mt-5 flex-col">
        <p className="text-sm text-gray-500">GDM 2nd Samester</p>
        <p className="text-green-800 font-semibold text-sm">Continous line Drawing </p>
       </div>


          
        </div>

      </div>
      














       </div>
       </div>

    )
}

export default Routine;